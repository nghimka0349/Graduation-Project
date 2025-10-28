const express = require("express");
const mongooes = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongooes
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    console.log("Database Status: Connected");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err.message);
    console.log("Kiểm tra lại MONGODB_URI trong file .env");
  });

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Graduation Project Backend API!",
    status: "running",
    server: "Express.js",
    database: "MongoDB Atlas",
    endpoints: [
      "GET /api",
      "GET /api/test",
      "POST /api/test",
      "GET /api/health",
    ],
  });
});

app.get("/api", (req, res) => {
  res.json({
    message: "Backend API is running!",
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
