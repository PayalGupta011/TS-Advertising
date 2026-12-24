const mongoose = require("mongoose");

const mediaAssetSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    publicId: { type: String, required: true, trim: true },
    provider: { type: String, enum: ["cloudinary", "mongodb", "local"], default: "mongodb" },
    folder: { type: String, default: "ts-advertising", trim: true },
    mimeType: { type: String, default: "image/png" },
    bytes: { type: Number, default: 0 },
    altText: { type: String, default: "", trim: true },
    data: { type: Buffer, select: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MediaAsset", mediaAssetSchema);
