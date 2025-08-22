const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: __dirname + "/.env" });


const app = express();
app.use(cors());
app.use(express.json());



// ✅ Connect MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

// ✅ Import routes
const authRoutes = require("./src/routes/auth");
app.use("/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("HH309 Backend Running 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const protectedRoutes = require("./src/routes/protected");
app.use("/protected", protectedRoutes);

const documentRoutes = require("./src/routes/documents");
app.use("/documents", documentRoutes);

app.use(express.json()); // for JSON body
app.use(express.urlencoded({ extended: true })); // for form-data/url-encoded

app.use("/uploads", express.static("uploads"));
