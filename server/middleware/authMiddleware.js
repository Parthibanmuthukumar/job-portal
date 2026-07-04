import jwt from "jsonwebtoken";
import Company from "../models/Company.js";

/*
  Middleware to protect company routes
  Verifies JWT token and attaches company data to request
*/
export const protectCompany = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.token; // Checks both for flexibility

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not authorized: techRozgaar Security token missing",
      });
    }

    // Handle both "Bearer token" and direct "token" headers
    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const company = await Company.findById(decoded.companyId).select("-password");

    if (!company) {
      return res.status(401).json({
        success: false,
        message: "Enterprise account not found",
      });
    }

    req.company = company;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Session expired: Please re-authenticate with techRozgaar",
    });
  }
};

/*
  NEW: Middleware to protect Admin-only routes
  Must be used AFTER protectCompany
*/
export const protectAdmin = async (req, res, next) => {
  if (req.company && req.company.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Access Denied: techRozgaar Super-Admin privileges required",
    });
  }
};

/*
  NEW: Middleware to require Clerk User Auth
*/
export const requireAuth = (req, res, next) => {
  if (!req.auth || !req.auth.userId) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please sign in.",
    });
  }
  next();
};