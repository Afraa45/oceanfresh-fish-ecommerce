import mongoose from "mongoose";
import Product from "../models/Product.js";
import { validateProductInput } from "../utils/validateProduct.js";

export async function getProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) { next(error); }
}

export async function getProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
}

export async function createProduct(req, res, next) {
  try {
    const errors = validateProductInput(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ success: false, message: "Please correct the highlighted fields", errors });
    }
    const product = await Product.create({
      name: req.body.name.trim(), description: req.body.description.trim(),
      category: req.body.category.trim(), price: Number(req.body.price),
      imageUrl: req.body.imageUrl.trim(), stockQuantity: Number(req.body.stockQuantity)
    });
    res.status(201).json({ success: true, message: "Product created successfully", data: product });
  } catch (error) { next(error); }
}

export async function updateProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }
    const errors = validateProductInput(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ success: false, message: "Please correct the highlighted fields", errors });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, {
      name: req.body.name.trim(), description: req.body.description.trim(),
      category: req.body.category.trim(), price: Number(req.body.price),
      imageUrl: req.body.imageUrl.trim(), stockQuantity: Number(req.body.stockQuantity)
    }, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product updated successfully", data: product });
  } catch (error) { next(error); }
}

export async function deleteProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) { next(error); }
}
