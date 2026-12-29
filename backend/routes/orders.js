import { Router } from "express";

import Order from "../models/Order.js";
import Product from "../models/Product.js";

import {
  protect,
  adminOnly
} from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty."
      });
    }

    const savedItems = [];
    let total = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Math.floor(Number(item.quantity));

      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "One of the cart items is invalid."
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock.`
        });
      }

      savedItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity
      });

      total += product.price * quantity;
    }

    for (const item of savedItems) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: -item.quantity } }
      );
    }

    const order = await Order.create({
      user: req.user._id,
      items: savedItems,
      shippingAddress,
      total
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

router.get("/mine", protect, async (req, res, next) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid order status."
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
});

export default router;