const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const productsRouter = require("./routes/products");
const usersRouter = require("./routes/users");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(logger);
// Request time middleware
app.use((req, res, next) => {
  req.requestTime = new Date();
  next();
});

// Routes
app.use("/products", productsRouter);
app.use("/users", usersRouter);

// Global error handler
app.use(errorHandler);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
