const multer = require("multer");
const { AppError } = require("../utils/apiResponse");

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(new AppError("Only JPG, PNG, WEBP, GIF, and SVG images are allowed", 400));
    }
    return cb(null, true);
  },
});

module.exports = upload;
