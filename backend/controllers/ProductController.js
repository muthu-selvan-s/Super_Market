
import Product from "../models/Product.js";
import mongoose from "mongoose";
import sanitizeHtml from "sanitize-html";
import activityLogger from "../utils/activityLogger.js";
import cloudinary from "../config/cloudinary.js";

// Clean text input
const cleanText = (value) =>
    sanitizeHtml(value, {
        allowedTags: [],
        allowedAttributes: {},
    }).trim();

// Upload image to Cloudinary
const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "supermarket/products",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(file.buffer);
    });
};

// Delete image from Cloudinary
const deleteCloudinaryImage = async (publicId) => {
    if (!publicId) return;

    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.error("Cloudinary deletion error:", error);
    }
};

// Clean and validate product data
const cleanProductData = (body) => {
    const data = {};

    if (body.name !== undefined) {
        if (typeof body.name !== "string") {
            throw new Error("Product name must be text");
        }

        data.name = cleanText(body.name);
    }

    if (body.category !== undefined) {
        if (typeof body.category !== "string") {
            throw new Error("Category must be text");
        }

        data.category = cleanText(body.category);
    }

    if (body.description !== undefined) {
        if (typeof body.description !== "string") {
            throw new Error("Description must be text");
        }

        data.description = cleanText(body.description);
    }

    if (body.unit !== undefined) {
        const allowedUnits = ["kg", "litre", "piece"];

        if (!allowedUnits.includes(body.unit)) {
            throw new Error("Invalid product unit");
        }

        data.unit = body.unit;
    }

    if (body.price !== undefined) {
        data.price = Number(body.price);

        if (
            body.price === "" ||
            !Number.isFinite(data.price) ||
            data.price < 0
        ) {
            throw new Error("Enter a valid price");
        }
    }

    if (body.stock !== undefined) {
        data.stock = Number(body.stock);

        if (
            body.stock === "" ||
            !Number.isInteger(data.stock) ||
            data.stock < 0
        ) {
            throw new Error(
                "Stock must be a non-negative whole number"
            );
        }
    }

    return data;
};

// CREATE PRODUCT
export const createProduct = async (req, res, next) => {
    let uploadedPublicId = null;
    let productSaved = false;

    try {
        const data = cleanProductData(req.body);

        if (
            !data.name ||
            !data.category ||
            data.price === undefined ||
            data.stock === undefined ||
            !data.unit
        ) {
            return res.status(400).json({
                success: false,
                message: "All product fields are required",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a product image",
            });
        }

        // Upload image
        const imageResult = await uploadToCloudinary(req.file);

        uploadedPublicId = imageResult.public_id;

        data.image = {
            url: imageResult.secure_url,
            publicId: imageResult.public_id,
        };

        // Save product
        const product = await Product.create(data);

        productSaved = true;

        activityLogger({
            userId: req.user.id,
            role: req.user.role,
            action: "PRODUCT_CREATED",
            message: `Product ${product.name} was created`,
            productId: product._id,
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product,
        });

    } catch (error) {
        if (uploadedPublicId && !productSaved) {
            await deleteCloudinaryImage(uploadedPublicId);
        }

        next(error);
    }
};

// READ ALL PRODUCTS
export const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find();

        return res.status(200).json({
            success: true,
            data: products,
        });

    } catch (error) {
        next(error);
    }
};

// READ ONE PRODUCT
export const getProductById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: product,
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res, next) => {
    let uploadedPublicId = null;
    let productSaved = false;

    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const data = cleanProductData(req.body);

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // Keep old image ID
        const oldPublicId = product.image?.publicId;

        // Upload new image if provided
        if (req.file) {
            const imageResult = await uploadToCloudinary(req.file);

            uploadedPublicId = imageResult.public_id;

            data.image = {
                url: imageResult.secure_url,
                publicId: imageResult.public_id,
            };
        }

        Object.assign(product, data);

        await product.save();

        productSaved = true;

        // Delete old image after successful update
        if (uploadedPublicId && oldPublicId) {
            await deleteCloudinaryImage(oldPublicId);
        }

        activityLogger({
            userId: req.user.id,
            role: req.user.role,
            action: "PRODUCT_UPDATED",
            message: `Product ${product.name} was updated`,
            productId: product._id,
        });

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product,
        });

    } catch (error) {
        if (uploadedPublicId && !productSaved) {
            await deleteCloudinaryImage(uploadedPublicId);
        }

        next(error);
    }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        await deleteCloudinaryImage(product.image?.publicId);

        activityLogger({
            userId: req.user.id,
            role: req.user.role,
            action: "PRODUCT_DELETED",
            message: `Product ${product.name} was deleted`,
            productId: product._id,
        });

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });

    } catch (error) {
        next(error);
    }
};
