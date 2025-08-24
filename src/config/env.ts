export const env = {
  JWT_SECRET: process.env.JWT_SECRET || "secret",
  REFRESH_SECRET: process.env.REFRESH_SECRET || "refresh_secret",

  MONGO_URI: process.env.MONGO_URI!,
  PORT: process.env.PORT || 5000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",

  AWS_REGION: process.env.AWS_REGION || "ap-south-1",
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID || "your-access-key",
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY || "your-secret-key",
  S3_BUCKET: process.env.S3_BUCKET || "drive-bucket",
};
