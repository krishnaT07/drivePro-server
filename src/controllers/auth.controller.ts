import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendSuccess, sendError } from "../utils/response";  // Correcting the import
import { User } from "../models/User"; // Named import for User model

import { signAccess, signRefresh, verifyAccess, verifyRefresh } from "../utils/jwt";

// Register user
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendError(res, 400, "User already exists");
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({ name, email, password: hashedPassword });

    return sendSuccess(res, 201, { user: newUser }, "User registered successfully");
  } catch (error) {
    return sendError(res, 500, "Server error during registration", error);
  }
};

// Login user
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return sendError(res, 400, "Invalid credentials");
    }

    if (user.password) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return sendError(res, 400, "Invalid credentials");
      }
    } else {
      return sendError(res, 400, "Invalid credentials");
    }

    const accessToken = signAccess(user._id.toString()); // Ensure the user ID is a string
    const refreshToken = signRefresh(user._id.toString()); // Ensure the user ID is a string

    return sendSuccess(res, 200, { accessToken, refreshToken }, "Login successful");
  } catch (error) {
    return sendError(res, 500, "Server error during login", error);
  }
};

// Me (get user details)
export const me = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;  // user id from middleware

    if (!userId) {
      return sendError(res, 401, "Unauthorized access");
    }

    const user = await User.findById(userId);
    if (!user) {
      return sendError(res, 404, "User not found");
    }

    return sendSuccess(res, 200, { user }, "User details fetched successfully");
  } catch (error) {
    return sendError(res, 500, "Error fetching user details", error);
  }
};

// Refresh token
export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return sendError(res, 400, "Refresh token is required");
    }

    const decoded = verifyRefresh(refreshToken); // Ensure verifyRefresh works correctly

    if (!decoded) {
      return sendError(res, 400, "Invalid refresh token");
    }

    const newAccessToken = signAccess(decoded.sub); // decoded.sub is the user ID
    return sendSuccess(res, 200, { accessToken: newAccessToken }, "Token refreshed successfully");
  } catch (error) {
    return sendError(res, 500, "Error refreshing token", error);
  }
};

// Logout user
export const logout = async (req: Request, res: Response) => {
  try {
    // Invalidate the refresh token by removing it from the frontend
    return sendSuccess(res, 200, null, "User logged out successfully");
  } catch (error) {
    return sendError(res, 500, "Error logging out user", error);
  }
};

