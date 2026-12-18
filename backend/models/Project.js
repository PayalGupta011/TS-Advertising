const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const PROJECT_CATEGORIES = [
  "Website Development",
  "App Development",
  "Digital Marketing",
  "Social Media Management",
  "Graphic Designing",
  "Video Editing",
  "SEO",
  "Meta Ads & Paid Advertising",
];

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Project title is required"], trim: true, maxlength: 160 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    category: {
      type: String,
      required: [true, "Project category is required"],
      enum: PROJECT_CATEGORIES,
      index: true,
    },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", default: null },
    clientName: { type: String, trim: true, default: "" },
    shortDescription: { type: String, required: [true, "Short description is required"], trim: true, maxlength: 450 },
    description: { type: String, trim: true, default: "" },
    thumbnail: { type: String, default: "", trim: true },
    gallery: [{ type: String, trim: true }],
    servicesProvided: [{ type: String, trim: true }],
    websiteUrl: { type: String, trim: true, default: "" },
    clientSocialLinks: {
      instagram: { type: String, trim: true, default: "" },
      facebook: { type: String, trim: true, default: "" },
      linkedin: { type: String, trim: true, default: "" },
    },
    outcomes: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
      },
    ],
    tags: [{ type: String, trim: true }],
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    isPlaceholder: { type: Boolean, default: false },
    completedAt: { type: Date },
    seo: {
      title: { type: String, trim: true },
      description: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

projectSchema.pre("validate", function ensureSlug() {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
});

module.exports = mongoose.model("Project", projectSchema);
module.exports.PROJECT_CATEGORIES = PROJECT_CATEGORIES;
