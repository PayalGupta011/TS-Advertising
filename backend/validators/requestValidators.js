const { body } = require("express-validator");

const loginValidator = [
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

const passwordUpdateValidator = [
  body("currentPassword").notEmpty().withMessage("Current password is required"),
  body("newPassword")
    .isLength({ min: 8 })
    .withMessage("New password must be at least 8 characters"),
];

const enquiryValidator = [
  body("name").trim().notEmpty().withMessage("Name is required").isLength({ max: 120 }),
  body("email").isEmail().withMessage("Valid email address is required").normalizeEmail(),
  body("projectDescription")
    .trim()
    .notEmpty()
    .withMessage("Please describe your project requirements")
    .isLength({ min: 10, max: 5000 })
    .withMessage("Project description must be at least 10 characters"),
  body("type").optional().isIn(["contact", "quote", "estimator"]),
  body("phone")
    .if(body("type").equals("quote"))
    .trim()
    .notEmpty()
    .withMessage("Phone / WhatsApp number is required")
    .custom((val) => val.replace(/[^0-9]/g, "").length >= 10)
    .withMessage("Please enter a valid 10-digit phone number"),
  body("company")
    .if(body("type").equals("quote"))
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage("Company / brand name is required"),
];

const newsletterValidator = [
  body("email").isEmail().withMessage("Please enter a valid email address").normalizeEmail(),
];

const visitorRegisterValidator = [
  body("name").trim().isLength({ min: 2, max: 120 }).withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email address is required").normalizeEmail(),
  body("phone").trim().isLength({ min: 7, max: 30 }).withMessage("Valid phone number is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

const testimonialSubmitValidator = [
  body("clientName")
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage("Your name must be between 2 and 120 characters"),
  body("companyName").optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  body("designation").optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  body("rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  body("content")
    .trim()
    .isLength({ min: 10, max: 1200 })
    .withMessage("Review must be at least 10 characters"),
];

module.exports = {
  loginValidator,
  passwordUpdateValidator,
  enquiryValidator,
  newsletterValidator,
  visitorRegisterValidator,
  testimonialSubmitValidator,
};
