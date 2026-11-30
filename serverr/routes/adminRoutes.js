const express = require("express");

const {
    protect,
    admin,
} = require("../middleware/authmiddleware");

const router = express.Router();

const {
    getDashboardStats,
} = require("../controllers/adminController");

router.get(
    "/test",
    protect,
    admin,
    (req,res) => {
        res.status(200).json({
            message:"Welcome Admin",
            user: req.user,
        });
    }
);

router.get("/stats", protect, admin, getDashboardStats);

module.exports = router;