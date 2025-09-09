require("dotenv").config();
const express = require("express");
const connectDB = require("./db");

const authRoutes = require("./routes/adminAuth");
const productRoutes = require("./routes/products");

const app = express();
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);
app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Admin service running " });
});


const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Admin service running on port ${PORT}`));
