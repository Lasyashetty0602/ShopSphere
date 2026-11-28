
const express = require("express");
const mongoose = require("mongoose");

const Order = require("../models/Order");
const Product = require("../models/Product");

const router = express.Router();

// Create a new order
router.post("/", async (req, res) => {
  try {
    // Accept customer details either nested or directly
    const customer = req.body.customer || req.body;

    const {
      name,
      email,
      phone,
      address,
      city,
      pincode,
    } = customer;

    const { items } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !pincode ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message:
          "Please provide all customer details and order items.",
      });
    }

    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const productId = item.productId || item.id;
      const quantity = Number(item.qty || item.quantity);

      if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity.",
        });
      }

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          message:
            "A product in your cart could not be found.",
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock.`,
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      });

      total += product.price * quantity;
    }

    const order = await Order.create({
      customer: {
        name,
        email,
        phone,
        address,
        city,
        pincode,
      },
      items: orderItems,
      total,
    });

    res.status(201).json({
      message: "Order created successfully.",
      order,
    });
  } catch (error) {
    console.error("Order creation failed:", error);

    res.status(500).json({
      message: "Could not create order.",
    });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (error) {
    console.error("Could not fetch orders:", error);

    res.status(500).json({
      message: "Could not fetch orders.",
    });
  }
});


// Update order status
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.json({
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    console.error("Order status update failed:", error);

    res.status(500).json({
      message: "Could not update order status.",
    });
  }
});

// Get one order by ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.json(order);
  } catch (error) {
    console.error("Could not fetch order:", error);

    res.status(500).json({
      message: "Could not fetch order.",
    });
  }
});

module.exports = router;
