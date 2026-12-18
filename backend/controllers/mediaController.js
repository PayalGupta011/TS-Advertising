const MediaAsset = require("../models/MediaAsset");
const { uploadImageBuffer, deleteUploadedAsset, isCloudinaryConfigured } = require("../config/cloudinary");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError("Please select an image file to upload", 400);
  }

  const folder = req.body.folder || "ts-advertising";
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
    message: isCloudinaryConfigured
      ? "Image uploaded to Cloudinary"
      : "Image uploaded to local storage (configure Cloudinary env vars for cloud CDN)",
    data: asset,
  });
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

  await deleteUploadedAsset(asset.publicId, asset.provider);
  await asset.deleteOne();

  return sendSuccess(res, { message: "Media asset deleted" });
});

module.exports = { uploadMedia, listMedia, deleteMedia };
