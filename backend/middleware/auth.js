import { verifyToken, extractToken } from "../utils/auth.js";

/**
 * Authentication middleware
 * Verifies JWT token and attaches userId to request
 */
export function authenticate(req, res, next) {
  try {
    const token = extractToken(req) || req.headers["x-auth-token"] || req.query.token;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: "No token provided. Authentication required.",
      });
    }

    const decoded = verifyToken(token);
    
    if (!decoded) {
      return res.status(401).json({
        success: false,
        error: "Invalid or expired token.",
      });
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Authentication failed.",
    });
  }
}

/**
 * Optional authentication middleware
 * Attaches userId if token is valid, but doesn't require it
 */
export function optionalAuthenticate(req, res, next) {
  try {
    const token = extractToken(req) || req.headers["x-auth-token"] || req.query.token;
    
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        req.userId = decoded.userId;
      }
    }
    
    next();
  } catch (error) {
    next();
  }
}

