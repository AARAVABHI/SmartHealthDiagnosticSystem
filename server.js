const express = require("express");
const path = require("path");
const app = express();

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Fallback route to serve shds.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "shds.html"));
});

// For any other routes, also serve the HTML
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "shds.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
