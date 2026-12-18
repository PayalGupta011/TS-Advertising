const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["contact", "quote", "estimator"],
      default: "contact",
      index: true,
    },
    name: { type: String, required: [true, "Name is required"], trim: true, maxlength: 120 },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Valid email is required"],
    },
    phone: { type: String, trim: true, default: "" },
    company: { type: String, trim: true, default: "" },
    serviceInterested: { type: String, trim: true, default: "" },
    servicesSelected: [{ type: String, trim: true }],
    budgetRange: { type: String, trim: true, default: "" },
    timeline: { type: String, trim: true, default: "" },
    projectDescription: { type: String, required: [true, "Project description is required"], trim: true },
    estimatorSummary: {
      scopeLevel: { type: String, trim: true },
      addons: [{ type: String, trim: true }],
      notes: { type: String, trim: true },
    },
    status: {
      type: String,
      enum: ["new", "contacted", "in_progress", "closed"],
      default: "new",
      index: true,
    },
    adminNotes: { type: String, trim: true, default: "" },
    sourcePage: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });

module.exports = mongoose.model("Enquiry", enquirySchema);
