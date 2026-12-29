import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true,
    enum: ["Espresso", "Cold Brew", "Latte", "Beans"]
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  image: {
    type: String,
    required: true
  },

  featured: {
    type: Boolean,
    default: false
  },

  stock: {
    type: Number,
    default: 30,
    min: 0
  }
}, {
  timestamps: true
});

export default mongoose.model("Product", productSchema);