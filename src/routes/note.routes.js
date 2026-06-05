const express = require("express");
const router = express.Router();

// Temporary stub route to verify server
router.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "API is healthy", data: null });
});

module.exports = router;
