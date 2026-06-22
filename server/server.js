console.log("🔥 server.js is running");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
connectDB(); // 👈 connects database

app.use(cors());
app.use(express.json());

const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Norebags API is running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
