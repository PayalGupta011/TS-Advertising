const fs = require("fs");
const path = require("path");
const { v2: cloudinary } = require("cloudinary");

const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const uploadImageBuffer = async (file, folder = "ts-advertising") => {
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: "image" },
        (error, result) => {
          if (error) return reject(error);
          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
            provider: "cloudinary",
            width: result.width,
            height: result.height,
            bytes: result.bytes,
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  // Local fallback storage when Cloudinary credentials are not yet configured
  const uploadsDir = path.join(__dirname, "..", "uploads");
  fs.mkdirSync(uploadsDir, { recursive: true });
  const safeExt = path.extname(file.originalname || ".png").replace(/[^a-zA-Z0-9.]/g, "") || ".png";
  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`;
  const fullPath = path.join(uploadsDir, fileName);
  await fs.promises.writeFile(fullPath, file.buffer);

  return {
    url: `/uploads/${fileName}`,
    publicId: fileName,
    provider: "local",
    bytes: file.size,
  };
};

const deleteUploadedAsset = async (publicId, provider = "local") => {
  if (!publicId) return;
  if (provider === "cloudinary" && isCloudinaryConfigured) {
    await cloudinary.uploader.destroy(publicId);
    return;
  }
  if (provider === "local") {
    const filePath = path.join(__dirname, "..", "uploads", path.basename(publicId));
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  }
};

module.exports = { isCloudinaryConfigured, uploadImageBuffer, deleteUploadedAsset };
