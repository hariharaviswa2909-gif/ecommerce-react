const jwt = require("jsonwebtoken");

const User = require("../models/user.js");

const protect = async (req,res,next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            if (!req.user) {
                return res.status(401).json({
                    message: "user not found",
                });
            }
            next();
        } else{
            res.status(401).json({
                message:"Not Authorized , Token Missing"
            });
        }
    } catch (error) {
        res.status(401).json({
            message:"Invalid TOken"
        });
    }
};

const admin = (req,res,next) => {
    if(req.user && req.user.role === "admin") {
        next();
    } else {
        return res.status(403).json({
            message: "Admin access required"
        });
    }
};

module.exports = {
    protect,
    admin,
};