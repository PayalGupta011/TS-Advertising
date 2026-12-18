const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: [true, "Client name is required"], trim: true, maxlength: 120 },
    designation: { type: String, trim: true, default: "" },
    companyName: { type: String, trim: true, default: "" },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", default: null },
    avatarOrLogo: { type: String, trim: true, default: "" },
    content: { type: String, required: [true, "Review content is required"], trim: true, maxlength: 1200 },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    videoUrl: { type: String, trim: true, default: "" },
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
