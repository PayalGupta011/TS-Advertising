const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "global" },
    brandName: { type: String, default: "TS Advertising" },
    tagline: { type: String, default: "We Build Brands. We Create Digital Experiences." },
    heroBadge: { type: String, default: "Full-Service Digital Growth & IT Partner" },
    heroHeadline: { type: String, default: "We Build Brands. We Create Digital Experiences." },
    heroSubheadline: {
      type: String,
      default:
        "TS Advertising combines creative design, performance marketing, and modern web & mobile engineering to help ambitious businesses scale online.",
    },
    agencyIntroTitle: { type: String, default: "Creative Precision Meets Scalable Technology" },
    agencyIntroBody: {
      type: String,
      default:
        "From brand identity and high-converting websites to Meta Ads, SEO, and reels production, TS Advertising delivers integrated digital growth under one roof.",
    },
    aboutStory: { type: String, default: "" },
    mission: { type: String, default: "" },
    vision: { type: String, default: "" },
    values: [
      {
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    whyChooseUs: [
      {
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    workProcess: [
      {
        step: { type: String, trim: true },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    verifiedStats: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
        suffix: { type: String, trim: true },
        isVerified: { type: Boolean, default: false },
      },
    ],
    faqs: [
      {
        question: { type: String, trim: true },
        answer: { type: String, trim: true },
        page: { type: String, default: "home" },
      },
    ],
    contactEmail: { type: String, default: "hello@tsadvertising.in" },
    contactPhone: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    address: { type: String, default: "" },
    socialLinks: {
      instagram: { type: String, default: "https://www.instagram.com/tsadvertising.in/" },
      facebook: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    pageSeo: [
      {
        pageKey: { type: String, trim: true },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
        canonicalPath: { type: String, trim: true },
        ogImage: { type: String, trim: true },
      },
    ],
    analytics: {
      gaMeasurementId: { type: String, default: "" },
      gscVerificationCode: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Setting", settingSchema);
