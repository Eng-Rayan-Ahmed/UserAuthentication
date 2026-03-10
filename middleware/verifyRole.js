const jwt = require("jsonwebtoken");

const verifyRole = (role) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded.role !== role) {
        return res.status(403).json({ message: "Access denied" });
      }
      req.user = decoded;
      next(); // ✅ Waa muhiim in next() la waco
    } catch (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
  };
};