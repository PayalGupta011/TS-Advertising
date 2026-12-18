const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Blog title is required"], trim: true, maxlength: 180 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, required: [true, "Excerpt is required"], trim: true, maxlength: 400 },
    content: { type: String, required: [true, "Blog content is required"], trim: true },
    category: { type: String, required: [true, "Category is required"], trim: true, index: true },
    tags: [{ type: String, trim: true }],
    featuredImage: { type: String, default: "", trim: true },
    author: {
      name: { type: String, default: "TS Advertising Editorial", trim: true },
      role: { type: String, default: "Digital Strategy Team", trim: true },
      avatar: { type: String, default: "", trim: true },
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    publishedAt: { type: Date, index: true },
    readTime: { type: String, default: "4 min read", trim: true },
    seo: {
      title: { type: String, trim: true },
      description: { type: String, trim: true },
      keywords: [{ type: String, trim: true }],
      ogImage: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

blogSchema.pre("validate", function ensureSlugAndPublishDate() {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  if (this.status === "published" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

module.exports = mongoose.model("Blog", blogSchema);
