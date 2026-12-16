const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const connectDB = require("./config/db");


const app = express();

// Middleware
const allowedOrigins = [
    "http://localhost:5173",
    "https://ecommerce-react-hari-e8ab.vercel.app",
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);


app.get("/", (req, res) => {
    res.send("Backend is running fine 🚀");
});


// Health check endpoint
app.get("/health", (req, res) => {
    const dbConnected = require("mongoose").connection.readyState === 1;

    res.status(dbConnected ? 200 : 503).json({
        status: dbConnected ? "healthy" : "unhealthy",
        application: "Esscart API",
        database: dbConnected ? "connected" : "disconnected",
        timestamp: new Date().toISOString(),
    });
});


const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
