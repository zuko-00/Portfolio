const express = require("express");
const path = require("path");
const router = express.Router();

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

router.get("/cyber", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/cyber.html"));
});

module.exports = router;