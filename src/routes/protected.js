const express = require("express");
const router = express.Router();
const { authMiddleware, roleMiddleware } = require("../../middleware/authMiddleware");

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Your profile data", user: req.user });
});

router.get("/hod-only", authMiddleware, roleMiddleware(["HoD", "Admin"]), (req, res) => {
  res.json({ message: "Welcome HoD/Admin", user: req.user });
});

module.exports = router;
