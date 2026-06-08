const jwt = require("jsonwebtoken");
const dbService = require("../utils/dbService");

const auth = async (req, res, next) => {
  if (req.headers.authorization) {
    const token = req.headers.authorization.split(" ")[1];
    try {
      const user = jwt.verify(token, process.env.JWT_SECRET);
      if (!user || user.is_deleted) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      if (!user.is_active) {
        return res.status(403).json({ message: "User is not active" });
      }
      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid token" });
    }
  } else {
    return res.badRequest({
      message: "Token is not provided ",
    });
  }
};

module.exports = auth;
