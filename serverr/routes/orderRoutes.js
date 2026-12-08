const express = require("express");

const {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
} = require ("../controllers/orderController");

const { protect,admin } = require ("../middleware/authmiddleware");

const router = express.Router();

router.post("/",protect,createOrder);
router.get("/my-orders", protect,getMyOrders);
router.get("/admin/all", protect,admin,getAllOrders);
// Update order status (Admin)
router.patch(
    "/:id/status",
    protect,
    admin,
    updateOrderStatus
);
module.exports = router;    