const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");
        console.log("Database State:", mongoose.connection.readyState);

    } catch (error) {
        console.error("========== DATABASE CONNECTION ERROR ==========");
        console.error("Error Name:", error.name);
        console.error("Error Message:", error.message);
        console.error(error);

        process.exit(1);
    }
};

module.exports = connectDB;