const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the API Gateway. Available endpoints: /orders, /items, /payments");
});

app.use("/items", createProxyMiddleware({
  target: "http://item-service:8084",
  changeOrigin: true
}));

app.use("/orders", createProxyMiddleware({
  target: "http://order-service:8082",
  changeOrigin: true
}));

app.use("/payments", createProxyMiddleware({
  target: "http://payment-service:8083",
  changeOrigin: true
}));

app.listen(8080, () => console.log("API Gateway running on 8080"));