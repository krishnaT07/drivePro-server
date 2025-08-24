// src/middleware/auth.ts
import { Request, Response, NextFunction } from "express";
import { verifyAccess } from "../utils/jwt";
import { User } from "../models/User"; // Assuming User is your Mongoose model

// Define a custom request type with the full user object
export interface AuthedRequest extends Request {
  user?: { id: string; name: string; email: string; password: string }; // Full user object
}

// Middleware for protecting routes and authenticating users
export const requireAuth = async (req: AuthedRequest, res: Response, next: NextFunction) => {
  // Check for the presence of the Authorization header
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader || typeof authorizationHeader !== 'string') {
    return res.status(401).json({ message: "No token provided" });
  }

  // Split the "Bearer <token>" string to extract the token
  const token = authorizationHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const payload = verifyAccess(token); // Verify the access token

    if (!payload) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    // Fetch the full user details from the database using the user ID (payload.sub)
    const user = await User.findById(payload.sub);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = { id: user.id, name: user.name, email: user.email, password: user.password }; // Assign full user object to the request

    next(); // Proceed to the next middleware or route handler
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

