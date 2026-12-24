const mongoose = require("mongoose");
const MediaAsset = require("../models/MediaAsset");
const { uploadImageBuffer, deleteUploadedAsset, isCloudinaryConfigured } = require("../config/cloudinary");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError("Please select an image file to upload", 400);
  }

  const folder = req.body.folder || "ts-advertising";

  if (isCloudinaryConfigured) {
    const result = await uploadImageBuffer(req.file, folder);
    const asset = await MediaAsset.create({
      filename: req.file.originalname,
      url: result.url,
      publicId: result.publicId,
      provider: result.provider,
      folder,
      mimeType: req.file.mimetype,
      bytes: result.bytes || req.file.size,
      altText: req.body.altText || req.file.originalname,
    });

    return sendSuccess(res, {
      status: 201,
      message: "Image uploaded to Cloudinary",
      data: asset,
    });
  }

  // Persistent MongoDB storage fallback (works reliably across localhost, Render & Vercel)
  const asset = new MediaAsset({
    filename: req.file.originalname,
    url: "pending",
    publicId: `mongo-${Date.now()}-${Math.round(Math.random() * 1e6)}`,
    provider: "mongodb",
    folder,
    mimeType: req.file.mimetype,
    bytes: req.file.size,
    altText: req.body.altText || req.file.originalname,
    data: req.file.buffer,
  });
  asset.url = `/api/media/file/${asset._id}`;
  await asset.save();

  const safeAsset = asset.toObject();
  delete safeAsset.data;

  return sendSuccess(res, {
    status: 201,
    message: "Image uploaded and saved permanently",
    data: safeAsset,
  });
});

const getMediaFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid media asset ID", 400);
  }

  const asset = await MediaAsset.findById(id).select("+data mimeType filename provider");
  if (!asset || !asset.data) {
    throw new AppError("Image not found", 404);
  }

  res.setHeader("Content-Type", asset.mimeType || "image/jpeg");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  return res.end(asset.data);
});

const listMedia = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 30, 1), 100);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    MediaAsset.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    MediaAsset.countDocuments(),
  ]);

  return sendSuccess(res, {
    message: "Media assets fetched",
    data: items,
    meta: { total, page, limit, pages: Math.ceil(total / limit) || 1, cloudinaryEnabled: isCloudinaryConfigured },
  });
});

const deleteMedia = asyncHandler(async (req, res) => {
  const asset = await MediaAsset.findById(req.params.id);
  if (!asset) throw new AppError("Media asset not found", 404);

  if (asset.provider !== "mongodb") {
    await deleteUploadedAsset(asset.publicId, asset.provider);
  }
  await asset.deleteOne();

  return sendSuccess(res, { message: "Media asset deleted" });
});

module.exports = { uploadMedia, getMediaFile, listMedia, deleteMedia };
