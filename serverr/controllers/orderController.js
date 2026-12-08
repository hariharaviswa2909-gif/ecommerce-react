const Order = require("../models/order");

const createOrder = async (req, res) => {
    try {
        console.log("========== CREATE ORDER ==========");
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
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
};