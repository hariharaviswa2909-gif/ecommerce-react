const express = require("express");

const router = express.Router();
router.delete("/test", (req, res) => {
    res.json({
        message: "DELETE route is working",
    });
});


const { registerUser,loginUser,getUserProfile,getAllUsers,deleteUser,updateAdminProfile,changeAdminPassword } = require("../controllers/userController");
const { protect,admin } = require("../middleware/authmiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile",protect,getUserProfile);
router.get("/admin/all", protect, admin, getAllUsers);
router.delete("/admin/:id", protect, admin, deleteUser);
router.put("/admin/profile", protect, admin, updateAdminProfile);
router.put("/admin/change-password", protect, admin, changeAdminPassword);


module.exports = router;
