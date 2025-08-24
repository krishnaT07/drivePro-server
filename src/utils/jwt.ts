import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface TokenPayload {
  sub: string;  // The user ID
}

// --- Access Tokens ---
export const signAccess = (userId: string) => {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "15m" });
};

export const verifyAccess = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
  } catch (error) {
    console.error("Invalid or expired access token", error);
    return null;  // Return null in case of error
  }
};

// --- Refresh Tokens ---
export const signRefresh = (userId: string) => {
  return jwt.sign({ sub: userId }, env.REFRESH_SECRET, { expiresIn: "7d" });
};

export const verifyRefresh = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.REFRESH_SECRET) as TokenPayload;
  } catch (error) {
    console.error("Invalid or expired refresh token", error);
    return null;  // Return null in case of error
  }
};
