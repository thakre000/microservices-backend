require("dotenv").config();
const express = require("express");
const connectDB = require("./db");
const authRoutes = require("./routes/auth");
const ordersRoutes = require("./routes/orders");

const app = express();
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);
app.use("/orders", ordersRoutes);



const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`User service running on ${PORT}`));
