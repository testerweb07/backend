const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  filename: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  roleApproved: { type: String, default: "Faculty" }, // Faculty uploaded → Next HoD → Admin/IQAC
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Document", documentSchema);
