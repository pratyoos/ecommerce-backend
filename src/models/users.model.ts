import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt";
import { IUser } from '../types/index';

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    // Optional for OTP/email verification
    isVerified: {
      type: Boolean,
      default: false,
    },
    otp: Number,
    otp_expiry: Date,
    isAdmin: {
      type: Boolean,
      default: false,
    },
    phone: {
      type: String,
      default: undefined,
      unique: true,
      sparse: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err as Error);
  }
});

// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPass: string): Promise<boolean> {
  return bcrypt.compare(enteredPass, this.password);
};

userSchema.index(
  { otp_expiry: 1 },
  { expireAfterSeconds: 0 },
);

const User = mongoose.model<IUser>("User", userSchema);
export default User;
