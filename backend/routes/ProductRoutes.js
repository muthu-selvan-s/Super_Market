
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import auditMiddleware from "../middleware/auditMiddleware.js";
import upload from "../middleware/upload.js";

import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from "../controllers/ProductController.js";

const router = express.Router();

// Admin and User can view all products
router.get(
    "/",
    authMiddleware,
    auditMiddleware,
    roleMiddleware("admin", "user"),
    getProducts
);

// Admin and User can view one product
router.get(
    "/:id",
    authMiddleware,
    auditMiddleware,
    roleMiddleware("admin", "user"),
    getProductById
);

// Only Admin can create products
router.post(
    "/",
    authMiddleware,
    auditMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    createProduct
);

// Only Admin can update products
router.put(
    "/:id",
    authMiddleware,
    auditMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    updateProduct
);

// Only Admin can delete products
router.delete(
    "/:id",
    authMiddleware,
    auditMiddleware,
    roleMiddleware("admin"),
    deleteProduct
);

export default router;
