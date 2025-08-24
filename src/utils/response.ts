import { Response } from "express";

// Standardized response format for success
export const sendSuccess = (
  res: Response,
  statusCode: number,
  data: any = null,
  message: string = "Request was successful"
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// Standardized response format for error
export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  error: any = null
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};

// Optional: You can also add a response for validation errors or custom formats
export const sendValidationError = (
  res: Response,
  message: string,
  errors: any
) => {
  return res.status(400).json({
    success: false,
    message,
    errors,
  });
};
