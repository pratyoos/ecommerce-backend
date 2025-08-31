import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from 'express';
import User from "../models/users.model";
import { env } from "../config/env";
import { AuthenticatedRequest, JWTPayload } from '../types/index';

// Reusable token extractor
const getTokenFromHeader = (req: Request): string | null => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1] || null;
  }
  return null;
};

export const isAuthenticated = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  const token = getTokenFromHeader(req);

  if (!token) {
    res.status(401).json({ message: "Authentication token is missing." });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JWTPayload;
    const userID = decoded.id.toString();
    const user = await User.findById(userID);

    if (!user) {
      res.status(401).json({ message: "User not found." });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};

export const isAdmin = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  const token = getTokenFromHeader(req);

  if (!token) {
    res.status(401).json({ message: "Authentication token is missing." });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JWTPayload;
    const userID = decoded.id.toString();
    const user = await User.findById(userID);

    if (!user) {
      res.status(401).json({ message: "User not found." });
      return;
    }

    if (!user.isAdmin) {
      res.status(403).json({ message: "Access denied. Admins only." });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};
