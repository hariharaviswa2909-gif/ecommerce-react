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


module.exports = {
    createOrder,
    getMyOrders,
};