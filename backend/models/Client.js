const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Client name is required"], trim: true, maxlength: 140 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    logo: { type: String, default: "", trim: true },
    category: { type: String, required: [true, "Business category is required"], trim: true, index: true },
    shortDescription: { type: String, trim: true, maxlength: 400, default: "" },
    description: { type: String, trim: true, default: "" },
    websiteUrl: { type: String, trim: true, default: "" },
    socialLinks: {
      instagram: { type: String, trim: true, default: "" },
      facebook: { type: String, trim: true, default: "" },
      linkedin: { type: String, trim: true, default: "" },
      youtube: { type: String, trim: true, default: "" },
    },
    servicesProvided: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service" }],
    serviceLabels: [{ type: String, trim: true }],
    isFeatured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isPlaceholder: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

clientSchema.pre("validate", function ensureSlug() {
  if (!this.slug && this.name) {
    this.slug = slugify(this.name);
  }
});

module.exports = mongoose.model("Client", clientSchema);
