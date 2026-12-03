const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");
const path = require("path");


dotenv.config();

connectDB();

const app = express();
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/users", userRoutes);

//Product
app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Backend is running fine 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});