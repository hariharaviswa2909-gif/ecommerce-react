const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt= require("jsonwebtoken");

const registerUser = async(req,res) => {
    try {
        const {name, email, password} = req.body;
        console.log("Registration Body:", req.body);

        //validation
        if(!name || !email || !password){
            return res.status(400).json({
                message:"please fill all the fields",
            });
        }
    const existingUser = await User.findOne({ email });

    if(existingUser) {
        return res.status(400).json({
            message:"user already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.status(201).json({
        message:"user registered successfully",
        user: {
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
        }
    });
} catch (error) {
    console.error(error);

    res.status(500).json({
        message:"server Error"
    });
}

};

const loginUser = async(req,res) => {
    try {
        const { email,password } = req.body;

        if(!email || !password){
            return res.status(400).json({
                message:"Enter email & password",
            });
        }

        const user= await User.findOne({ email });

        if(!user){
            return res.status(401).json({
                message:"Invalid email & password",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(401).json({
                message:"Invalid email or password",
            });
        }
        const token = jwt.sign(
            {
                id: user._id,
                role:user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"30d",
            }
        );  

        res.status(200).json({
            message:"Login Succesful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,     
            },
        });
    } catch (error) {
    console.error("========== LOGIN ERROR ==========");
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);
    console.error(error);

    return res.status(500).json({
        message: "Login failed due to server error",
    });
}
}

const getUserProfile = async (req,res) => {
    try {
        const user = await User.findById(
            req.user.id
        ).select("-password");

        if(!user) {
            return res.status(404).json({
                message:"user not found",   
            });
        }

        return res.status(200).json({
            user,
        });
    }catch (error) {
        console.error("Profile Error:", error);

        return res.status(500).json({
            messsage:"Server Error",
        });
    }
};  

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        res.status(200).json({
            message: "Users fetched successfully",
            users,
        });
    } catch (error) {
        console.error("Get All Users Error:", error);  

        return res.status(500).json({
            message: "Failed to fetch users",
            error: error.message,
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        // Find the user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Prevent admin from deleting their own account
        if (req.user._id.toString() === userId) {
            return res.status(400).json({
                message: "You cannot delete your own account",
            });
        }

        // Delete user
        await User.findByIdAndDelete(userId);

        return res.status(200).json({
            message: "User deleted successfully",
        });

    } catch (error) {
        console.error("Delete User Error:", error);

        return res.status(500).json({
            message: "Failed to delete user",
        });
    }
};

const updateAdminProfile = async (req,res) => {
    try {
        const { name, email } = req.body;

        if(!name || !email) {
            return res.status(400).json({
                message: "Name and email are required",
            });
        }

        const existingUser = await User.findOne({ email });

        if(existingUser && existingUser._id.toString() !== req.user._id.toString()) {
            return res.status(400).json({
                message: "Email is already in use by another user",
            });
        }

        const user = await User.findById(req.user._id);

        if(!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Update user profile
        user.name = name;
        user.email = email;

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user,
        });
    } catch (error) {
        console.error("Update Admin Profile Error:", error);

        return res.status(500).json({
            message: "Failed to update profile",
        });
    }
}

const changeAdminPassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Current and new passwords are required",
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Current password is incorrect",
            });
        }

        user.password = newPassword;

        await user.save();

        return res.status(200).json({
            message: "Password updated successfully",
        });
    } catch (error) {
        console.error("Change Admin Password Error:", error);

        return res.status(500).json({
            message: "Failed to update password",
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    getAllUsers,
    deleteUser,
    updateAdminProfile,
    changeAdminPassword,
};
