import { Request } from 'express';
import { Document, Types } from 'mongoose';

// User Types
export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  isVerified: boolean;
  otp?: number | null;
  otp_expiry?: Date | null;
  isAdmin: boolean;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
  matchPassword(enteredPass: string): Promise<boolean>;
}

// File Types
export interface IFile {
  fileId?: string;
  name?: string;
  url: string;
  thumbnailUrl?: string;
}

// Product Types
export interface IProduct extends Document {
  _id: Types.ObjectId;
  name: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
  images: IFile[];
  reviews?: IReview[];
  createdAt: Date;
  updatedAt: Date;
}

// Review Types
export interface IReview extends Document {
  _id: Types.ObjectId;
  product: Types.ObjectId | IProduct;
  user: Types.ObjectId | IUser;
  stars: number;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

// Order Item Types
export interface IOrderItem {
  product: Types.ObjectId | IProduct;
  productName?: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

// Shipping Address Types
export interface IShippingAddress {
  ward: string;
  tole: string;
  street: string;
  city: string;
  district: string;
  state: string;
}

// Order Types
export interface IOrder extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId | IUser;
  products: IOrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: IShippingAddress;
  paymentMethod: 'cod' | 'online';
  payment_screenshot?: IFile;
  createdAt: Date;
  updatedAt: Date;
}

// Gallery Types
export interface IGallery extends Document {
  _id: Types.ObjectId;
  fileId?: string;
  name?: string;
  url: string;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Request Types
export interface AuthenticatedRequest extends Request {
  user?: IUser;
}

// JWT Payload Types
export interface JWTPayload {
  id: string;
  username?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success?: boolean;
  message?: string;
  data?: T;
  error?: string;
  status?: number;
}

// Pagination Types
export interface PaginationQuery {
  page?: string;
  limit?: string;
  category?: string;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

// File Upload Types
export interface UploadedFile {
  fileId: string;
  name: string;
  url: string;
  thumbnailUrl: string;
}

// Email Template Types
export interface EmailTemplateData {
  otp?: number;
  name: string;
  email?: string;
  productNames?: string;
}

// Environment Variables Types
export interface EnvironmentVariables {
  NODE_ENV: string;
  PORT: string;
  MONGO_URI: string;
  JWT_SECRET: string;
  CORS_ORIGIN?: string;
  SMTP_HOST: string;
  SMTP_PORT: string;
  SMTP_USER: string;
  SMTP_PASS: string;
  IMAGE_KIT_ENDPOINT: string;
  IMAGE_KIT_PUBLIC_KEY: string;
  IMAGE_KIT_PRIVATE_KEY: string;
}

// Multer File Types
export interface MulterFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
  buffer: Buffer;
}

// Error Types
export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

// Validation Types
export interface ValidationError {
  field: string;
  message: string;
}

// Auth Request Body Types
export interface RegisterUserBody {
  name: string;
  email: string;
  password: string;
  isVerified?: boolean | string;
  isAdmin?: boolean | string;
  phone?: string;
}

export interface LoginUserBody {
  email: string;
  password: string;
}

export interface VerifyOTPBody {
  email: string;
  otp: number;
}

export interface EditProfileBody {
  name?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  phone?: string;
}

// Product Request Body Types
export interface CreateProductBody {
  name: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
}

export interface UpdateProductBody {
  name?: string;
  description?: string;
  category?: string;
  price?: number;
  quantity?: number;
}

// Order Request Body Types
export interface CreateOrderBody {
  products: Array<{
    product: string;
    quantity: number;
  }>;
  shippingAddress: IShippingAddress;
  paymentMethod: 'cod' | 'online';
}

export interface UpdateOrderStatusBody {
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

// Review Request Body Types
export interface CreateReviewBody {
  productId: string;
  stars: number;
  description: string;
}

// Gallery Request Body Types
export interface DeleteGalleryImageBody {
  fileId: string;
}

// File Request Body Types
export interface DeleteImageBody {
  productId: string;
  fileId: string;
}
