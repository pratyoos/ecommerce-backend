import { env } from "../config/env";
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { IUser, JWTPayload } from '../types/index';

export const generateToken = (user: IUser): string => {
  return jwt.sign(
    { id: user._id.toString(), username: user.name } as JWTPayload,
    env.JWT_SECRET,
    { expiresIn: '15d' }
  );
};

export function generateOTP(): number {
  return crypto.randomInt(100000, 1000000);
}
