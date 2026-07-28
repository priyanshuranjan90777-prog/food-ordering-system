const express = require("express");
const cors = require("cors");

require("./config/db");

const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// ================================
// Middleware
// ================================

// Allow requests from the React frontend
app.use(cors());

// Parse incoming JSON data
app.use(express.json());

// ================================
// Routes
// ================================

// Home Route
app.get("/", (req, res) => {
    res.send("🍕 Food Ordering Backend is Running!");
});

// Health Check Route
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend is healthy!"
    });
});

// Menu API
app.use("/menu", menuRoutes);

// Orders API
app.use("/orders", orderRoutes);

// ================================
// Start Server
// ================================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://127.0.0.1:${PORT}`);
});