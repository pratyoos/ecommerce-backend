import { Request, Response } from 'express';
import sendEmail from "../config/mail";
import {
  emailTemplateForOTP,
  emailVerifiedTemplate,
} from "../constants/emailTemplate";
import User from "../models/users.model";
import { generateOTP, generateToken } from "../utils/index";
import { AuthenticatedRequest, RegisterUserBody, LoginUserBody, VerifyOTPBody, EditProfileBody } from '../types/index.js';

async function deleteUsersWithExpiredOTP(): Promise<void> {
  try {
    const currentTime = Date.now();
    await User.deleteMany({
      otp_expiry: { $lte: currentTime },
      otp: { $ne: null },
    });
  } catch (error) {
    console.error("Error deleting users with expired OTP:", error);
  }
}

setInterval(deleteUsersWithExpiredOTP, 1 * 60 * 1000);

// Register user
const registerUser = async (req: Request<{}, {}, RegisterUserBody>, res: Response): Promise<void> => {
  try {
    const { name, email, password, isVerified, isAdmin, phone } = req.body;

    // Basic required field check
    if (!name || !email || !password) {
      res.status(400).json({ message: "Name, email, and password are required." });
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ message: "Invalid email format." });
      return;
    }

    // Check for duplicate email
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: "User with this email already exists!" });
      return;
    }

    // Generate OTP and send email
    const otp = generateOTP();
    console.log(`Generated OTP for ${name}: ${otp}`);

    const emailHTML = emailTemplateForOTP(otp, name, email);
    await sendEmail(email, "Verify Your Email with This OTP from Bidisha Stores", emailHTML);

    // Normalize boolean fields
    const verified = isVerified === true || isVerified === "true";
    const admin = isAdmin === true || isAdmin === "true";

    // Build user data object
    const userData: any = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      otp,
      otp_expiry: Date.now() + 5 * 60 * 1000, // 5 minutes
      isVerified: verified,
      isAdmin: admin,
    };

    // Add phone only if non-empty string
    if (phone && typeof phone === "string" && phone.trim() !== "") {
      userData.phone = phone.trim();
    }

    // Create user
    const user = await User.create(userData);

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
        isAdmin: user.isAdmin,
        phone: user.phone,
      },
      token: generateToken(user),
    });
  } catch (error: any) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      res.status(400).json({ message: `${field} already exists.` });
      return;
    }

    res.status(500).json({ message: "Server error" });
  }
};

// Login user
const loginUser = async (req: Request<{}, {}, LoginUserBody>, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Please provide email and password." });
      return;
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      res.status(400).json({ message: "Invalid email or password." });
      return;
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid email or password." });
      return;
    }

    const { _id, name } = user;
    res.json({
      user: {
        _id,
        name,
        email,
        isAdmin: user.isAdmin,
        isVerified: user.isVerified,
        phone: user.phone,
      },
      token: generateToken(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Login as admin
const loginAdmin = async (req: Request<{}, {}, LoginUserBody>, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Please provide email and password." });
      return;
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      res.status(400).json({ message: "Invalid email or password." });
      return;
    }

    if (!user.isAdmin) {
      res.status(403).json({ message: "Access denied. Not an admin." });
      return;
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid email or password." });
      return;
    }

    const { _id, name } = user;
    res.json({
      user: {
        _id,
        name,
        email,
        isAdmin: user.isAdmin,
        isVerified: user.isVerified,
        phone: user.phone,
      },
      token: generateToken(user),
      message: "Admin login successful.",
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Verify OTP
const verifyotp = async (req: Request<{}, {}, VerifyOTPBody>, res: Response): Promise<void> => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      res.status(400).json({ message: "Email and OTP are required." });
      return;
    }
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ message: "User not found." });
      return;
    }
    if (parseInt(user.otp?.toString() || '0') !== parseInt(otp.toString())) {
      res.status(400).json({ message: "Invalid OTP." });
      return;
    }
    if (user.otp_expiry && user.otp_expiry < new Date()) {
      res.status(400).json({ message: "OTP has expired." });
      return;
    }
    user.otp = null;
    user.otp_expiry = null;
    user.isVerified = true;
    const emailHTML = emailVerifiedTemplate(user.name);
    await sendEmail(email, `OTP Verification Successful For ${user.name}`, emailHTML);
    await user.save();
    res.status(200).json({ message: "OTP verified successfully." });
  } catch (error) {
    console.error("OTP verification error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get user profile
const userprofile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userID = req.user?._id;
    if (!userID) {
      res.status(401).json({ message: "User not authenticated." });
      return;
    }
    const user = await User.findById(userID).select("-password");
    if (!user) {
      res.status(404).json({ message: "User not found." });
      return;
    }
    res.status(200).json({ user, message: "User Profile Retrieved Successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all users
const allUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ users, message: "All Users Retrieved Successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Edit profile
const editProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userID = req.user?._id;
    if (!userID) {
      res.status(401).json({ message: "User not authenticated." });
      return;
    }
    const { name, email, currentPassword, newPassword, phone } = req.body as EditProfileBody;

    const user = await User.findById(userID).select("+password");
    if (!user) {
      res.status(404).json({ message: "User not found." });
      return;
    }

    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        res.status(400).json({ message: "Invalid email format." });
        return;
      }
      if (email !== user.email) {
        const emailExists = await User.findOne({ email });
        if (emailExists) {
          res.status(400).json({ message: "Email already exists." });
          return;
        }
      }
    }

    if (newPassword) {
      if (!currentPassword) {
        res.status(400).json({ message: "Current password is required to change password." });
        return;
      }
      const isCurrentPasswordMatch = await user.matchPassword(currentPassword);
      if (!isCurrentPasswordMatch) {
        res.status(400).json({ message: "Current password is incorrect." });
        return;
      }
      if (newPassword.length < 6) {
        res.status(400).json({ message: "New password must be at least 6 characters long." });
        return;
      }
      user.password = newPassword;
    }

    // Phone update: set if non-empty, else remove field
    if (phone !== undefined) {
      if (typeof phone === "string" && phone.trim() !== "") {
        user.phone = phone.trim();
      } else {
        user.phone = null; // remove phone if empty or null
      }
    }

    if (name) user.name = name.trim();
    if (email) user.email = email.toLowerCase().trim();

    await user.save();

    const updatedUser = await User.findById(userID).select("-password");

    res.status(200).json({
      user: updatedUser,
      message: "Profile updated successfully!",
    });
  } catch (error: any) {
    console.error("Edit profile error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export {
  registerUser,
  loginUser,
  loginAdmin,
  verifyotp,
  userprofile,
  allUsers,
  editProfile,
};
