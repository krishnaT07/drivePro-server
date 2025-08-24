import { User } from "@prisma/client"; // or your User model type

declare global {
  namespace Express {
    interface Request {
      user?: User; // 👈 now TS knows req.user exists
    }
  }
}
// src/types/express.d.ts

declare global {
  namespace Express {
    interface Request {
      userId?: string; // Add userId property to Request
      user?: any; // Add user property to Request (optional)
    }
  }
}

export {};
