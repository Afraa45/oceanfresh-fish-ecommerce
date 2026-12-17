import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Product name is required"], trim: true, maxlength: 100 },
  description: { type: String, required: [true, "Description is required"], trim: true, maxlength: 1000 },
  category: { type: String, required: [true, "Category is required"], trim: true },
  price: { type: Number, required: [true, "Price is required"], min: [0.01, "Price must be greater than zero"] },
  imageUrl: { type: String, required: [true, "Image URL is required"], trim: true },
  stockQuantity: { type: Number, required: [true, "Stock quantity is required"], min: [0, "Stock cannot be negative"], validate: Number.isInteger }
}, { timestamps: true });

productSchema.virtual("inStock").get(function () { return this.stockQuantity > 0; });
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

export default mongoose.model("Product", productSchema);
