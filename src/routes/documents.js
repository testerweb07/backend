const express = require("express");
const multer = require("multer");
const path = require("path");
const Document = require("../models/Document");
const { authMiddleware, roleMiddleware } = require("../../middleware/authMiddleware");


const router = express.Router();

// ✅ Configure Multer (store files in "uploads/")
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save in uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage });

// ✅ Faculty uploads document
router.post("/upload", authMiddleware, roleMiddleware(["Faculty"]), upload.single("file"), async (req, res) => {
  try {
    const newDoc = new Document({
      title: req.body.title,
      filename: req.file.filename,
      uploadedBy: req.user.id
    });
    await newDoc.save();
    res.json({ message: "Document uploaded successfully", doc: newDoc });
  } catch (err) {
    res.status(500).json({ message: "Error uploading document", error: err.message });
  }
});

// ✅ HoD approves/rejects
router.put("/:id/review", authMiddleware, roleMiddleware(["HoD"]), async (req, res) => {
  try {
    const { status } = req.body; // Approved or Rejected
    const doc = await Document.findByIdAndUpdate(
      req.params.id,
      { status, roleApproved: "HoD" },
      { new: true }
    );
    res.json({ message: "Document reviewed by HoD", doc });
  } catch (err) {
    res.status(500).json({ message: "Error reviewing document", error: err.message });
  }
});

// ✅ Admin/IQAC final approval
router.put("/:id/final", authMiddleware, roleMiddleware(["Admin", "IQAC"]), async (req, res) => {
  try {
    const { status } = req.body;
    const doc = await Document.findByIdAndUpdate(
      req.params.id,
      { status, roleApproved: "Admin/IQAC" },
      { new: true }
    );
    res.json({ message: "Final decision recorded", doc });
  } catch (err) {
    res.status(500).json({ message: "Error finalizing document", error: err.message });
  }
});

module.exports = router;

// In routes/documents.js
router.get("/", authMiddleware, async (req, res) => {
  try {
    const docs = await Document.find().populate("uploadedBy", "name email role");
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching documents", error: err.message });
  }
});
