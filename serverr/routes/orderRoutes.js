const express = require("express");

const {
    createPaymentOrder,
    verifyPayment,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
} = require ("../controllers/orderController");

const { protect,admin } = require ("../middleware/authmiddleware");

const router = express.Router();

router.post("/payment",protect,createPaymentOrder);
router.post("/verify-payment",protect,verifyPayment);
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