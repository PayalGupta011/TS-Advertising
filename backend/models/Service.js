const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Service title is required"], trim: true, maxlength: 140 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    tagline: { type: String, trim: true, maxlength: 220 },
    shortDescription: { type: String, required: [true, "Short description is required"], trim: true, maxlength: 400 },
    description: { type: String, required: [true, "Detailed description is required"], trim: true },
    icon: { type: String, default: "Sparkles", trim: true },
    image: { type: String, default: "", trim: true },
    category: { type: String, default: "Digital Solutions", trim: true, index: true },
    subServices: [{ type: String, trim: true }],
    benefits: [{ type: String, trim: true }],
    processSteps: [
      {
        title: { type: String, trim: true, required: true },
        description: { type: String, trim: true, required: true },
      },
    ],
    faqs: [
      {
        question: { type: String, trim: true, required: true },
        answer: { type: String, trim: true, required: true },
      },
    ],
    order: { type: Number, default: 0, index: true },
    isFeatured: { type: Boolean, default: true, index: true },
    isActive: { type: Boolean, default: true, index: true },
    seo: {
      title: { type: String, trim: true },
      description: { type: String, trim: true },
      keywords: [{ type: String, trim: true }],
    },
  },
  { timestamps: true }
);

serviceSchema.pre("validate", function ensureSlug() {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
});

module.exports = mongoose.model("Service", serviceSchema);
