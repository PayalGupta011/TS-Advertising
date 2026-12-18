const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const caseStudySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Case study title is required"], trim: true, maxlength: 180 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", default: null },
    clientName: { type: String, trim: true, default: "" },
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", default: null },
    coverImage: { type: String, default: "", trim: true },
    overview: { type: String, required: [true, "Overview is required"], trim: true },
    challenge: { type: String, required: [true, "Business challenge is required"], trim: true },
    solution: { type: String, required: [true, "Solution is required"], trim: true },
    servicesDelivered: [{ type: String, trim: true }],
    creativeProcess: [
      {
        step: { type: String, trim: true },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    screenshots: [{ type: String, trim: true }],
    results: [
      {
        metric: { type: String, trim: true },
        value: { type: String, trim: true },
        note: { type: String, trim: true },
      },
    ],
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    isPlaceholder: { type: Boolean, default: false },
    seo: {
      title: { type: String, trim: true },
      description: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

caseStudySchema.pre("validate", function ensureSlug() {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
});

module.exports = mongoose.model("CaseStudy", caseStudySchema);
