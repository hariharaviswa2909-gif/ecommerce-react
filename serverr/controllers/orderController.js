const Order = require("../models/order");
const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Product = require("../models/product");


const createPaymentOrder = async (req, res) => {
    try {
        const { items, shippingAddress } = req.body;

        // Validate cart and shipping details
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty",
            });
        }

        if (
            !shippingAddress?.address?.trim() ||
            !shippingAddress?.city?.trim() ||
            !shippingAddress?.pincode?.trim()
        ) {
            return res.status(400).json({
                message: "Please provide complete shipping details",
            });
        }

        // Validate product IDs and quantities
        const productIds = items.map((item) => item.product);

        if (
            productIds.some(
                (id) =>
                    typeof id !== "string" ||
                    !/^[a-f\d]{24}$/i.test(id)
            )
        ) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        if (new Set(productIds).size !== productIds.length) {
            return res.status(400).json({
                message: "Duplicate products are not allowed",
            });
        }

        if (
            items.some(
                (item) =>
                    !Number.isInteger(item.quantity) ||
                    item.quantity <= 0
            )
        ) {
            return res.status(400).json({
                message: "Invalid product quantity",
            });
        }

        // Fetch actual products and prices from MongoDB
        const products = await Product.find({
            _id: { $in: productIds },
        });

        if (products.length !== items.length) {
            return res.status(400).json({
                message: "One or more products were not found",
            });
        }

        let totalAmount = 0;

        const orderItems = items.map((item) => {
            const product = products.find(
                (p) => p._id.toString() === item.product
            );

            if (!product) {
                throw new Error("Product not found");
            }

            if (product.stock < item.quantity) {
                throw new Error(
                    `Insufficient stock for ${product.name}`
                );
            }

            const priceInPaise = Math.round(
                product.price * 100
            );

            totalAmount += priceInPaise * item.quantity;

            return {
                product: product._id,
                name: product.name,
                price: String(product.price),
                quantity: item.quantity,
            };
        });

        if (
            !Number.isSafeInteger(totalAmount) ||
            totalAmount <= 0
        ) {
            return res.status(400).json({
                message: "Invalid order amount",
            });
        }

        // Create Razorpay order
        const paymentOrder = await razorpay.orders.create({
            amount: totalAmount,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        });

        // Save pending order in MongoDB
        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            shippingAddress,
            totalAmount: totalAmount / 100,
            razorpayOrderId: paymentOrder.id,
            paymentStatus: "Pending",
        });

        return res.status(201).json({
            message: "Payment order created successfully",
            paymentOrder,
            orderId: order._id,
            key: process.env.RAZORPAY_KEY_ID,
        });

    } catch (error) {
        console.error("Razorpay Order Error:", error);

        return res.status(500).json({
            message: error.message || "Failed to create payment order",
        });
    }
};



const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderId,
        } = req.body;

        // Validate required fields
        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature ||
            !orderId
        ) {
            return res.status(400).json({
                message: "Missing payment verification details",
            });
        }

        // Validate signature format
        if (!/^[a-f0-9]{64}$/i.test(razorpay_signature)) {
            return res.status(400).json({
                message: "Invalid payment signature format",
            });
        }

        // Find order belonging to the logged-in user
        const order = await Order.findOne({
            _id: orderId,
            user: req.user._id,
            razorpayOrderId: razorpay_order_id,
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        // Handle duplicate verification
        if (order.paymentStatus === "Paid") {
            if (order.razorpayPaymentId === razorpay_payment_id) {
                return res.status(200).json({
                    message: "Payment already verified",
                    order,
                });
            }

            return res.status(409).json({
                message: "Order has already been paid",
            });
        }

        // Generate expected signature
        const generatedSignature = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(
                `${razorpay_order_id}|${razorpay_payment_id}`
            )
            .digest("hex");

        const generatedBuffer = Buffer.from(
            generatedSignature,
            "hex"
        );

        const receivedBuffer = Buffer.from(
            razorpay_signature,
            "hex"
        );

        if (
            generatedBuffer.length !== receivedBuffer.length ||
            !crypto.timingSafeEqual(
                generatedBuffer,
                receivedBuffer
            )
        ) {
            return res.status(400).json({
                message: "Invalid payment signature",
            });
        }

        // Fetch payment directly from Razorpay
        const payment = await razorpay.payments.fetch(
            razorpay_payment_id
        );

        // Validate payment details
        if (
            payment.order_id !== razorpay_order_id ||
            payment.amount !== Math.round(order.totalAmount * 100) ||
            payment.currency !== "INR"
        ) {
            return res.status(400).json({
                message: "Payment details do not match the order",
            });
        }

        // Capture payment if authorized
        if (payment.status === "authorized") {
            await razorpay.payments.capture(
                razorpay_payment_id,
                payment.amount,
                "INR"
            );
        } else if (payment.status !== "captured") {
            return res.status(400).json({
                message: "Payment has not been completed",
            });
        }

        // Confirm payment capture
        const confirmedPayment = await razorpay.payments.fetch(
            razorpay_payment_id
        );

        if (
            confirmedPayment.status !== "captured" ||
            confirmedPayment.order_id !== razorpay_order_id ||
            confirmedPayment.amount !== Math.round(order.totalAmount * 100) ||
            confirmedPayment.currency !== "INR"
        ) {
            return res.status(400).json({
                message: "Payment capture was unsuccessful",
            });
        }

        // Atomically mark order as paid
        const updatedOrder = await Order.findOneAndUpdate(
            {
                _id: orderId,
                user: req.user._id,
                razorpayOrderId: razorpay_order_id,
                paymentStatus: "Pending",
            },
            {
                $set: {
                    razorpayPaymentId: razorpay_payment_id,
                    paymentStatus: "Paid",
                },
            },
            {
                new: true,
                runValidators: true,
            }
        );

        // Check whether another request already verified it
        if (!updatedOrder) {
            const latestOrder = await Order.findById(orderId);

            if (
                latestOrder?.paymentStatus === "Paid" &&
                latestOrder.razorpayPaymentId === razorpay_payment_id
            ) {
                return res.status(200).json({
                    message: "Payment already verified",
                    order: latestOrder,
                });
            }

            return res.status(409).json({
                message: "Order payment status has changed",
            });
        }

        return res.status(200).json({
            message: "Payment verified successfully",
            order: updatedOrder,
        });

    } catch (error) {
        console.error("Payment Verification Error:", error);

        return res.status(500).json({
            message: "Payment verification failed",
        });
    }
};



const createOrder = async (req, res) => {
    try {
        console.log("CREATE ORDER ");
        console.log("User:", req.user);
        console.log("Request body:", req.body);

        const {
            items,
            shippingAddress,
            totalAmount,
        } = req.body;

        if (
            !items ||
            items.length === 0 ||
            !shippingAddress ||
            !totalAmount
        ) {
            return res.status(400).json({
                message: "Missing order information",
            });
        }

        const order = await Order.create({
            user: req.user._id,
            items,
            shippingAddress,
            totalAmount,
        });

        console.log("Order created:", order);

        res.status(201).json({
            message: "Order placed successfully",
            order,
        });

    } catch (error) {
        console.error("========== CREATE ORDER ERROR ==========");
        console.error(error);
        console.error("Error message:", error.message);

        res.status(500).json({
            message: "Failed to place order",
            error: error.message,
        });
    }
};

    const getMyOrders = async (req,res) => {
        try {
            const orders = await Order.find({
                user: req.user._id
            }).sort ({ createdAt : -1 });

            res.status(200).json({
                orders,
            });
        } catch (error) {
            console.error("Get Orders Error:", error);

            res.status(500).json({
                message: "Failed to fetch orders",
                error:error.message,
            });
        }
    };

    const getAllOrders = async (req,res) => {
        try {
            const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product", "name image")
            .sort({ createdAt: -1 });

            res.status(200).json({
                message: "Orders fetched successfully",
                orders,
            });
        } catch (error) {
            console.error("Get All Orders Error:", error);

            res.status(500).json({
                message: "Failed to fetch all orders",
                error: error.message,
            });
        }
    };

    const updateOrderStatus = async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            console.log("Received Status:", status);
            console.log("Status Type:", typeof status);

            const allowedStatuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    message: "Invalid order status",
                });
            }

            const order = await Order.findByIdAndUpdate(id, { status }, 
                { 
                    new: true,
                    runValidators: true
                });

            if (!order) {
                return res.status(404).json({
                    message: "Order not found",
                });
            }

            res.status(200).json({
                message: "Order status updated successfully",
                order,
            });
        } catch (error) {
            console.error("Update Order Status Error:", error);

            res.status(500).json({
                message: "Failed to update order status",
                error: error.message,
            });
        };
    }


module.exports = {
    createPaymentOrder,
    verifyPayment,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
};