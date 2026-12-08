const express = require("express");

const router = express.Router();

const { registerUser,loginUser,getUserProfile,getAllUsers,deleteUser } = require("../controllers/userController");
const { protect,admin } = require("../middleware/authmiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile",protect,getUserProfile);
router.get("/admin/all", protect, admin, getAllUsers);
router.delete("/admin/user/:id", protect, admin, deleteUser);
module.exports = router;
