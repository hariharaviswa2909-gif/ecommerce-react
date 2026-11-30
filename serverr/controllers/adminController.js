const Product = require("../models/product");
const Order = require("../models/order");
const User = require("../models/user");

const getDashboardStats = async (req,res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();
        const totalUsers = await User.countDocuments();

        const revenueResult = await Order.aggregate([
            {
                $match: {
                    status: "delivered",
                },
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" },
                },
            },
        ]);

        const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;
        res.status(200).json({
            totalProducts,
            totalOrders,
            totalUsers,
            totalRevenue,
        });
    } catch (error) {
        console.error("Dashboard Status Error:", error.message);
        res.status(500).json({
            message: "Failed to fetch dashboard stats",
            error: error.message,
        });
    }
};

module.exports = {
    getDashboardStats,
};