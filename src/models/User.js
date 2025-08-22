const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["Faculty", "HoD", "Admin", "IQAC"], default: "Faculty" }
});

module.exports = mongoose.model("User", userSchema);
