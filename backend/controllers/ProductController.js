import Product from "../models/Product.js";
import mongoose from "mongoose";
import sanitizeHtml from "sanitize-html";
// Remove unwanted HTML from text
const cleanText = (value) =>
  sanitizeHtml(value, {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();

// Allow only approved product fields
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

  if (body.price !== undefined) {
    data.price = Number(body.price);
    if (body.price === "" || !Number.isFinite(data.price) || data.price < 0) {
      throw new Error("Enter a valid price");
    }
  }

  if (body.stock !== undefined) {
    data.stock = Number(body.stock);
    if (body.stock === "" || !Number.isInteger(data.stock) || data.stock < 0) {
      throw new Error("Stock must be a non-negative whole number");
    }
  }

  return data;
};

// CREATE PRODUCT
export const createProduct = async (req, res, next) => {
  try {
    const data = cleanProductData(req.body);

    if (!data.name || !data.category ||
        data.price === undefined || data.stock === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, category, price and stock are required",
      });
    }

    const product = await Product.create(data);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

// READ ALL PRODUCTS
export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.status(200).json({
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

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const data = cleanProductData(req.body);

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    error.status = 400;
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

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};