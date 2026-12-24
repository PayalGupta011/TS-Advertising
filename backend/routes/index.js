const express = require("express");
const rateLimit = require("express-rate-limit");

const Service = require("../models/Service");
const Client = require("../models/Client");
const Project = require("../models/Project");
const CaseStudy = require("../models/CaseStudy");
const Testimonial = require("../models/Testimonial");
const Blog = require("../models/Blog");
const TeamMember = require("../models/TeamMember");

const buildResourceRouter = require("./resourceRouter");
const { protect, authorize } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  loginValidator,
  passwordUpdateValidator,
  enquiryValidator,
  newsletterValidator,
  visitorRegisterValidator,
  testimonialSubmitValidator,
} = require("../validators/requestValidators");

const authController = require("../controllers/authController");
const visitorAuthController = require("../controllers/visitorAuthController");
const testimonialController = require("../controllers/testimonialController");
const enquiryController = require("../controllers/enquiryController");
const newsletterController = require("../controllers/newsletterController");
const settingController = require("../controllers/settingController");
const dashboardController = require("../controllers/dashboardController");
const mediaController = require("../controllers/mediaController");
const searchController = require("../controllers/searchController");

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Please try again after 15 minutes." },
});

const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many submissions. Please wait a few minutes and try again." },
});

// Auth routes (No public admin registration endpoint)
router.post("/auth/login", authLimiter, loginValidator, validateRequest, authController.login);
router.post("/auth/logout", authController.logout);
router.get("/auth/me", protect, authController.getMe);
router.put("/auth/password", protect, passwordUpdateValidator, validateRequest, authController.updatePassword);

// Visitor account sign up & sign in (public visitor accounts only)
router.post(
  "/visitor-auth/register",
  authLimiter,
  visitorRegisterValidator,
  validateRequest,
  visitorAuthController.registerVisitor
);
router.post(
  "/visitor-auth/login",
  authLimiter,
  loginValidator,
  validateRequest,
  visitorAuthController.loginVisitor
);

// Dashboard analytics
router.get("/dashboard/overview", protect, dashboardController.getDashboardOverview);

// Public search
router.get("/search", searchController.globalSearch);

// Enquiries
router.post("/enquiries", publicFormLimiter, enquiryValidator, validateRequest, enquiryController.submitEnquiry);
router.get("/enquiries", protect, enquiryController.listEnquiries);
router.put("/enquiries/:id", protect, enquiryController.updateEnquiry);
router.delete("/enquiries/:id", protect, authorize("admin"), enquiryController.deleteEnquiry);

// Newsletter
router.post("/newsletter/subscribe", publicFormLimiter, newsletterValidator, validateRequest, newsletterController.subscribe);
router.get("/newsletter", protect, newsletterController.listSubscribers);
router.delete("/newsletter/:id", protect, newsletterController.deleteSubscriber);

// Settings & Website Content
router.get("/settings", settingController.getSettings);
router.put("/settings", protect, settingController.updateSettings);

// Media Upload & Management
router.get("/media/file/:id", mediaController.getMediaFile);
router.get("/media", protect, mediaController.listMedia);
router.post("/media/upload", protect, upload.single("image"), mediaController.uploadMedia);
router.delete("/media/:id", protect, mediaController.deleteMedia);

// Resource CRUD routers
router.use(
  "/services",
  buildResourceRouter(Service, {
    resourceName: "Service",
    searchFields: ["title", "shortDescription", "category"],
    publicFilter: { isActive: true },
    defaultSort: { order: 1, createdAt: 1 },
  })
);

router.use(
  "/clients",
  buildResourceRouter(Client, {
    resourceName: "Client",
    searchFields: ["name", "category", "shortDescription"],
    populate: "servicesProvided",
    publicFilter: { isActive: true },
    defaultSort: { order: 1, createdAt: -1 },
  })
);

router.use(
  "/projects",
  buildResourceRouter(Project, {
    resourceName: "Project",
    searchFields: ["title", "category", "clientName", "shortDescription"],
    populate: "client",
    publicFilter: { isPublished: true },
    defaultSort: { isFeatured: -1, createdAt: -1 },
  })
);

router.use(
  "/case-studies",
  buildResourceRouter(CaseStudy, {
    resourceName: "Case Study",
    searchFields: ["title", "clientName", "overview"],
    populate: "client project",
    publicFilter: { isPublished: true },
    defaultSort: { isFeatured: -1, createdAt: -1 },
  })
);

// Public client review submission
router.post(
  "/testimonials/submit",
  publicFormLimiter,
  testimonialSubmitValidator,
  validateRequest,
  testimonialController.submitPublicReview
);

router.use(
  "/testimonials",
  buildResourceRouter(Testimonial, {
    resourceName: "Testimonial",
    searchFields: ["clientName", "companyName", "content"],
    populate: "client",
    publicFilter: { isPublished: true },
    defaultSort: { isFeatured: -1, createdAt: -1 },
  })
);

router.use(
  "/blogs",
  buildResourceRouter(Blog, {
    resourceName: "Blog",
    searchFields: ["title", "excerpt", "category", "tags"],
    publicFilter: { status: "published" },
    defaultSort: { publishedAt: -1, createdAt: -1 },
  })
);

router.use(
  "/team",
  buildResourceRouter(TeamMember, {
    resourceName: "Team Member",
    searchFields: ["name", "role", "department"],
    publicFilter: { isActive: true },
    defaultSort: { order: 1, createdAt: 1 },
  })
);

module.exports = router;
