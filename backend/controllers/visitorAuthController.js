const jwt = require("jsonwebtoken");
const VisitorAccount = require("../models/VisitorAccount");
const Enquiry = require("../models/Enquiry");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const signVisitorToken = (visitor) =>
  jwt.sign({ id: visitor._id, type: "visitor" }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

const registerVisitor = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;
  const cleanEmail = String(email).toLowerCase().trim();

  const existing = await VisitorAccount.findOne({ email: cleanEmail });
  if (existing) {
    throw new AppError("An account with this email already exists. Please sign in instead.", 409);
  }

  const visitor = await VisitorAccount.create({
    name: name.trim(),
    email: cleanEmail,
    phone: phone.trim(),
    password,
  });

  // Also record visitor signup as a lead in Enquiries for the studio team
  await Enquiry.create({
    type: "contact",
    name: visitor.name,
    email: visitor.email,
    phone: visitor.phone,
    serviceInterested: "New Account Signup",
    projectDescription: "Visitor created an account via the TS Advertising welcome popup.",
    sourcePage: "welcome-signup",
  });

  const token = signVisitorToken(visitor);
  return sendSuccess(res, {
    status: 201,
    message: "Account created successfully! Welcome to TS Advertising.",
    data: {
      token,
      visitor: { id: visitor._id, name: visitor.name, email: visitor.email, phone: visitor.phone },
    },
  });
});

const loginVisitor = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const visitor = await VisitorAccount.findOne({ email: String(email).toLowerCase().trim() }).select(
    "+password"
  );

  if (!visitor || !(await visitor.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401);
  }

  visitor.lastVisitAt = new Date();
  await visitor.save({ validateBeforeSave: false });

  const token = signVisitorToken(visitor);
  return sendSuccess(res, {
    message: `Welcome back, ${visitor.name}!`,
    data: {
      token,
      visitor: { id: visitor._id, name: visitor.name, email: visitor.email, phone: visitor.phone },
    },
  });
});

module.exports = { registerVisitor, loginVisitor };
