const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/productsController");
const auth = require("../middleware/auth");

router.get("/all", auth, ctrl.list);
router.post("/add", auth, ctrl.create);
router.put("/update/:id", auth, ctrl.update);
router.delete("/delete/:id", auth, ctrl.remove);

module.exports = router;
