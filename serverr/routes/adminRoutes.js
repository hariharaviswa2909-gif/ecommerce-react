const express = require("express");

const {
    protect,
    admin,
} = require("../middleware/authmiddleware");

const router = express.Router();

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

module.exports = router;