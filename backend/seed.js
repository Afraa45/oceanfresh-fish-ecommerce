import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();
const sampleProducts = [
  { name: "Fresh Seer Fish", description: "Fresh-cut seer fish, carefully cleaned and packed.", category: "Sea Fish", price: 850, imageUrl: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=900", stockQuantity: 12 },
  { name: "Tiger Prawns", description: "Juicy tiger prawns, ideal for curries and grills.", category: "Prawns", price: 620, imageUrl: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=900", stockQuantity: 18 },
  { name: "Fresh Salmon", description: "Premium salmon portions with a rich, delicate flavour.", category: "Premium", price: 990, imageUrl: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=900", stockQuantity: 7 },
  { name: "Blue Crab", description: "Fresh crab, selected and packed for your kitchen.", category: "Shellfish", price: 480, imageUrl: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900", stockQuantity: 0 },
  { name: "White Pomfret", description: "Tender white pomfret with a mild, clean taste.", category: "Sea Fish", price: 540, imageUrl: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=900", stockQuantity: 9 },
  { name: "Squid Rings", description: "Cleaned squid, ready to cook for your favourite dishes.", category: "Shellfish", price: 390, imageUrl: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=900", stockQuantity: 14 }
];

try {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log("Sample products inserted");
} catch (error) {
  console.error(error);
} finally {
  await mongoose.connection.close();
}
