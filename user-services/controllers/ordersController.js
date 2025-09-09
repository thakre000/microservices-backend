const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  const { items, total } = req.body;
  if (!items || !Array.isArray(items)) return res.status(400).json({ message: "items array required" });

  try {
    const order = await Order.create({ userId: req.user.id, items, total: total || 0 });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
