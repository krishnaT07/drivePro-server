import app from "./app";  // Assuming you're using Express
import { env } from "./config/env";  // Assuming env.js holds the environment variables
import { PrismaClient } from "@prisma/client";  // Prisma client for database access

const prisma = new PrismaClient();  // Create a Prisma client instance
const PORT = env.PORT || 5000;  // Port from environment or default to 5000

async function start() {
  try {
    // Connect to the database using Prisma
    await prisma.$connect();
    console.log("✅ Connected to the database with Prisma");

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    // If there’s an error, log it and exit the process
    console.error("❌ Failed to connect to database:", err);
    process.exit(1);
  }
}

start();  // Start the application

