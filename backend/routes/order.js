const express = require("express");
const Order = require("../schema/order");
const { authMiddleware } = require("../middleware");
const products = require("../utils/products")

const router = express.Router();

router.get("/products", (req, res) => {
  res.json(products);
});

//Create order
router.post("/", authMiddleware, async (req, res) => {
  const order = await Order.create({
    userId: req.userId,
    products: req.body.products,
  });

  res.status(201).json(order);
});

//My orders
// /api/order?page=${page}&limit=5
router.get("/", authMiddleware, async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;

  const skip = (page - 1) * limit;

  const orders = await Order.find({ userId: req.userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit + 1); // fetch one extra

  const hasMore = orders.length > limit;

  if (hasMore) {
    orders.pop(); // remove extra record
  }

  res.json({
    orders,
    hasMore,
  });
});

/**
 * Order details
 */
router.get("/:id", authMiddleware, async (req, res) => {
  const order = await Order.findById(req.params.id);
  res.json(order);
});

/**
 * Cancel order
 */
router.put("/:id/cancel", authMiddleware, async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: "CANCELLED" },
    { new: true }
  );

  res.json(order);
});

module.exports = router;
