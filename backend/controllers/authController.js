const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401);
  }
  if (!user.isActive) {
    throw new AppError("Your admin account has been deactivated", 403);
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  const token = signToken(user);
  res.cookie("ts_admin_token", token, cookieOptions());

  return sendSuccess(res, {
    message: "Login successful",
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
    },
  });
});

const logout = asyncHandler(async (_req, res) => {
  res.clearCookie("ts_admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  return sendSuccess(res, { message: "Logged out successfully" });
});

const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, { message: "Profile fetched", data: req.user });
});

const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  if (!user || !(await user.comparePassword(currentPassword))) {
    throw new AppError("Current password is incorrect", 400);
  }

  user.password = newPassword;
  await user.save();

  const token = signToken(user);
  res.cookie("ts_admin_token", token, cookieOptions());

  return sendSuccess(res, { message: "Password updated successfully", data: { token } });
});

module.exports = { login, logout, getMe, updatePassword };
