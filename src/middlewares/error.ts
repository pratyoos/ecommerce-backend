import { Request, Response, NextFunction } from 'express';
import { env } from "../config/env";
import { AppError } from '../types/index';

const ErrorHandler = (err: AppError, req: Request, res: Response, next: NextFunction): void => {
  const errStatus = err.statusCode || 500;
  const errMsg = err.message || 'Something went wrong';
  res.status(errStatus).json({
    success: false,
    status: errStatus,
    message: errMsg,
    stack: env.NODE_ENV === 'development' ? err.stack : {}
  });
};

export default ErrorHandler;
