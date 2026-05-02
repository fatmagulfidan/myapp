const express = require("express");
const os = require("os");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || "1.0.0";
const APP_NAME = process.env.APP_NAME || "myapp";

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "public")));

// GET /api/health - Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// GET /api/info - Returns dummy info
app.get("/api/info", (req, res) => {
  res.json({
    name: "John Doe",
    class: "Computer Science",
    hobby: "Programming"
  });
});

// GET /api/status - Returns system info with timestamp
app.get("/api/status", (req, res) => {
  res.json({
    hostname: os.hostname(),
    version: APP_VERSION,
    timestamp: new Date().toISOString()
  });
});

// GET /api/greet?name=<name> - Endpoint with query parameters
app.get("/api/greet", (req, res) => {
  const name = req.query.name || "Guest";
  res.json({ message: `Hello ${name}!` });
});

// GET /api/user/:id - Endpoint with path parameters
app.get("/api/user/:id", (req, res) => {
  const userId = req.params.id;
  res.json({
    id: userId,
    username: `user_${userId}`,
    email: `user${userId}@example.com`
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
});