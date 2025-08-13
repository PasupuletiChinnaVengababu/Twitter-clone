import jwt from "jsonwebtoken";
import "dotenv/config.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.headers.token;
  const decoded = jwt.verify(token, process.env.SECRET);
  req.id = decoded.id;
  next();
};
