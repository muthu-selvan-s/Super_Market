
import express from "express";
import helmet from "helmet";
import cors from "cors";
import multer from "multer";
import "dotenv/config";

import connectDB from "./config/db.js";

import userRoutes from "./routes/UserRoutes.js";
import taskRoutes from "./routes/TaskRoutes.js";
import productRoutes from "./routes/ProductRoutes.js";

const app = express();

// SECURITY MIDDLEWARE
app.use(helmet());

// CORS CONFIGURATION
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// BODY PARSER
app.use(express.json({ limit: "1mb" }));

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("SuperMarket API is running!");
});

// API ROUTES
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/products", productRoutes);

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  // MULTER ERRORS
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        success: false,
        message: "Image size must not exceed 5 MB",
      });
    }

    if (err.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Only one image is allowed",
      });
    }

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // INVALID IMAGE TYPE
  if (err.message?.startsWith("Only JPG")) {
    return res.status(400).json({
      success: false,
      message: "Only JPG, PNG and WEBP images are allowed",
    });
  }

  // OTHER ERRORS
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// SERVER START
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection error:", error.message);
    process.exit(1);
  });

