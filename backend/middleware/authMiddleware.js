const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { AppError, asyncHandler } = require("../utils/apiResponse");

const protect = asyncHandler(async (req, _res, next) => {
  let token = null;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies && req.cookies.ts_admin_token) {
    token = req.cookies.ts_admin_token;
  }

  if (!token) {
    throw new AppError("Not authorized. Authentication token required.", 401);
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select("-password");

  if (!user || !user.isActive) {
    throw new AppError("Not authorized. Account not found or inactive.", 401);
  }

  req.user = user;
  next();
});

const authorize = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new AppError("Forbidden. Insufficient permissions.", 403);
  }
  next();
};

module.exports = { protect, authorize };
