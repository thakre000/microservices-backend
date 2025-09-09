const express = require("express");
const router = express.Router();
const controller = require("../controllers/ordersController");
const auth = require("../middleware/auth");

router.post("/add", auth, controller.createOrder);
router.get("/all", auth, controller.getMyOrders);

module.exports = router;
