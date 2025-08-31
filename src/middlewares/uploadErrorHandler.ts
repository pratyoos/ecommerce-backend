import { Request, Response, NextFunction } from 'express';
import multer from "multer";
import { SIZE_LIMIT } from "../constants/constants";

export function uploadErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (err instanceof multer.MulterError) {
    let message = "";

    switch (err.code) {
      case "LIMIT_FILE_SIZE":
        message = `Each image must be less than ${SIZE_LIMIT / (1024 * 1024)} MB.`;
        break;
      case "LIMIT_FILE_COUNT":
        message = "You can upload up to 4 images only.";
        break;
      case "LIMIT_UNEXPECTED_FILE":
        message = "Unexpected field or too many files. Use 'images' only.";
        break;
      default:
        message = "Upload failed due to a file handling error.";
    }

    res.status(400).json({
      success: false,
      error: {
        code: err.code,
        message,
      },
    });
    return;
  }

  // Pass on to next middleware for unknown errors
  res.status(500).json({
    success: false,
    error: {
      message: "Something went wrong during the upload.",
      details: err?.message || err,
    },
  });
}
