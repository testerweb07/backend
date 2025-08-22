const jwt = require("jsonwebtoken");

// ✅ Verify token and attach user to request
const authMiddleware = (req, res, next) => {
  try {
    // Extract token from header
    const authHeader = req.header("Authorization");
    const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    console.log("Token received:", token); // 👈 Debug print

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Role-based Access Control
const roleMiddleware = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied: insufficient role" });
    }
    next();
  };
};

module.exports = { authMiddleware, roleMiddleware };
