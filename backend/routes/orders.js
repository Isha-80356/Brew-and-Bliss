
import { Router } from "express";
import mongoose from "mongoose";

import Order from "../models/Order.js";
import Product from "../models/Product.js";

import {
  protect,
  adminOnly
} from "../middleware/auth.js";

const router = Router();

// =====================================
// CUSTOMER: PLACE NEW ORDER
// =====================================

router.post("/", protect, async (req, res, next) => {
  const updatedProducts = [];

  try {
    const { items, shippingAddress } = req.body;

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty."
      });
    }

    // Validate delivery details
    const requiredFields = [
      "fullName",
      "phone",
      "address",
      "city",
      "postalCode"
    ];

    if (
      !shippingAddress ||
      requiredFields.some(
        (field) =>
          !String(shippingAddress[field] || "").trim()
      )
    ) {
      return res.status(400).json({
        message: "Please complete all delivery details."
      });
    }

    // Combine duplicate products
    const quantities = new Map();

    for (const item of items) {
      const productId = String(item.productId || "");
      const quantity = Number(item.quantity);

      if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        !Number.isSafeInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid cart item."
        });
      }

      quantities.set(
        productId,
        (quantities.get(productId) || 0) + quantity
      );
    }

    const savedItems = [];
    let total = 0;

    // Check and reduce stock
    for (const [productId, quantity] of quantities) {
      const product = await Product.findOneAndUpdate(
        {
          _id: productId,
          stock: { $gte: quantity }
        },
        {
          $inc: { stock: -quantity }
        },
        {
          new: true
        }
      );

      if (!product) {
        const existingProduct = await Product.findById(productId);

        if (!existingProduct) {
          throw new Error("A product in your cart no longer exists.");
        }

        throw new Error(
          `Not enough stock available for ${existingProduct.name}.`
        );
      }

      updatedProducts.push({
        productId: product._id,
        quantity
      });

      savedItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity
      });

      total += product.price * quantity;
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: savedItems,
      shippingAddress: {
        fullName: shippingAddress.fullName.trim(),
        phone: shippingAddress.phone.trim(),
        address: shippingAddress.address.trim(),
        city: shippingAddress.city.trim(),
        postalCode: shippingAddress.postalCode.trim()
      },
      total
    });

    res.status(201).json({
      message: "Order placed successfully.",
      order
    });

  } catch (error) {
    // Restore stock if order creation fails
    for (const item of updatedProducts) {
      try {
        await Product.findByIdAndUpdate(
          item.productId,
          {
            $inc: { stock: item.quantity }
          }
        );
      } catch (restoreError) {
        console.error("Stock restoration failed:", restoreError);
      }
    }

    if (
      error.message.startsWith("Not enough stock") ||
      error.message.includes("no longer exists")
    ) {
      return res.status(400).json({
        message: error.message
      });
    }

    next(error);
  }
});


// =====================================
// CUSTOMER: GET MY ORDERS
// =====================================

router.get("/mine", protect, async (req, res, next) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({
      createdAt: -1
    });

    res.json(orders);

  } catch (error) {
    next(error);
  }
});


// =====================================
// ADMIN: GET ALL ORDERS
// =====================================

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({
        createdAt: -1
      });

    res.json(orders);

  } catch (error) {
    next(error);
  }
});


// =====================================
// ADMIN: UPDATE ORDER STATUS
// =====================================

router.patch(
  "/:id/status",
  protect,
  adminOnly,
  async (req, res, next) => {
    try {
      const allowedStatuses = [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled"
      ];

      const { status } = req.body;

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid order status."
        });
      }

      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: "Invalid order ID."
        });
      }

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        {
          status
        },
        {
          new: true,
          runValidators: true
        }
      );

      if (!order) {
        return res.status(404).json({
          message: "Order not found."
        });
      }

      res.json({
        message: "Order status updated successfully.",
        order
      });

    } catch (error) {
      next(error);
    }
  }
);

export default router;
