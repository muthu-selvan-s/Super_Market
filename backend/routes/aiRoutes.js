
import express from "express";
import rateLimit from "express-rate-limit";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import { chatWithAI } from "../controllers/aiController.js";

const router = express.Router();

// Limit AI requests
const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// AI Chat Route
router.post(
    "/chat",
    authMiddleware,
    roleMiddleware("admin", "user"),
    aiLimiter,
    chatWithAI
);

export default router;
