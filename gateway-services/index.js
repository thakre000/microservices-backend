
require("dotenv").config();
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const USER_URL = process.env.USER_SERVICE_URL || "http://localhost:5001";
const ADMIN_URL = process.env.ADMIN_SERVICE_URL || "http://localhost:5002";



app.use(
  "/user",
  createProxyMiddleware({
    target: USER_URL,
    changeOrigin: true,
    pathRewrite: { "^/user": "" }, 
    logLevel: "debug",
    onError: (err, req, res) => {
      res.status(502).json({ message: "Gateway proxy error", error: err.message });
    },
  })
);

app.use(
  "/admin",
  createProxyMiddleware({
    target: ADMIN_URL,
    changeOrigin: true,
    pathRewrite: { "^/admin": "" },
    logLevel: "debug",
  })
);

app.get("/", (req, res) => res.json({ message: "Gateway (transparent) up" }));

app.listen(process.env.PORT || 5003, () => console.log("Gateway running (transparent)"));
