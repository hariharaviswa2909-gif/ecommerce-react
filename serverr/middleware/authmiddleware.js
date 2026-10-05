const jwt = require("jsonwebtoken");

const user = require("../models/user.js");

const protect = async (req,res,next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            req.user = await user.findById(decoded.id).select("-password");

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

module.exports = {
    protect
};