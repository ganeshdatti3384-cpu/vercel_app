const express = require("express");

const app = express();
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Hello from Node.js deployed on Vercel 🚀" });
});

// Sample API route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Ganesh" },
    { id: 2, name: "DevOps Engineer" }
  ]);
});

// IMPORTANT: Do NOT use app.listen()
// Vercel handles the server

module.exports = app;
