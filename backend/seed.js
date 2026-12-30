import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Product from "./models/Product.js";

dotenv.config();

await connectDB();

const adminEmail = (
  process.env.ADMIN_EMAIL || "eshaadmin@brewandbliss.com"
).toLowerCase();

const adminPassword =
  process.env.ADMIN_PASSWORD || "CoffeeAdmin1234$#!";

const existingAdmin = await User.findOne({
  email: adminEmail
});

if (!existingAdmin) {
  await User.create({
    name: process.env.ADMIN_NAME || "Brew Admin",
    email: adminEmail,
    password: await bcrypt.hash(adminPassword, 12),
    role: "admin"
  });

  console.log(`Admin created: ${adminEmail}`);
} else {
  console.log("Admin already exists.");
}

const products = [
  {
    name: "Velvet Espresso",
    category: "Espresso",
    price: 180,
    featured: true,
    stock: 30,
    description: "A rich, beautifully balanced espresso with notes of dark chocolate and toasted hazelnut.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=900"
  },
  {
    name: "Caramel Cloud Latte",
    category: "Latte",
    price: 240,
    featured: true,
    stock: 25,
    description: "Silky steamed milk, a double espresso and a delicate ribbon of caramel.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900"
  },
  {
    name: "Midnight Cold Brew",
    category: "Cold Brew",
    price: 220,
    featured: true,
    stock: 20,
    description: "Slow-steeped for 18 hours for a smooth, naturally sweet finish.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900"
  },
  {
    name: "Golden Cappuccino",
    category: "Latte",
    price: 210,
    featured: false,
    stock: 25,
    description: "A classic cappuccino finished with a soft, velvety layer of milk foam.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=900"
  },
  {
    name: "House Blend Beans",
    category: "Beans",
    price: 520,
    featured: false,
    stock: 40,
    description: "Our signature medium roast: warm cocoa, caramel and a gentle citrus finish.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=900"
  },
  {
    name: "Iced Vanilla Oat",
    category: "Cold Brew",
    price: 260,
    featured: false,
    stock: 18,
    description: "Chilled espresso with creamy oat milk and a touch of vanilla.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900"
  }
];

if (await Product.countDocuments() === 0) {
  await Product.insertMany(products);
  console.log("Sample coffee products added.");
} else {
  console.log("Products already exist; seed skipped.");
}

await mongoose.disconnect();

console.log("Seed complete.");