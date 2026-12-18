const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");

const connectDB = require("./config/db");
const apiRoutes = require("./routes");
const seoController = require("./controllers/seoController");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
app.set("trust proxy", 1);

// Security & middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, "");
      if (
        allowedOrigins.includes(cleanOrigin) ||
        /^https:\/\/ts-advertising[a-z0-9-]*\.vercel\.app$/i.test(cleanOrigin)
      ) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy: origin not allowed"));
    },
    credentials: true,
  })
);

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());

// Static uploaded assets fallback
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Health check & SEO routes
app.get("/", (_req, res) => {
  res.json({ success: true, message: "TS Advertising API is Running!" });
});
app.get("/api/health", (_req, res) => {
  const dbStatus = connectDB.getStatus ? connectDB.getStatus() : {};
  res.json({
    success: true,
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1,
    dbConfigured: Boolean(dbStatus.configured),
    dbReason: mongoose.connection.readyState === 1 ? "" : dbStatus.reason || "",
    timestamp: new Date().toISOString(),
  });
});
app.get("/sitemap.xml", seoController.getSitemapXml);
app.get("/robots.txt", seoController.getRobotsTxt);

// Guard DB-backed API routes so server never drops to 502 while Atlas reconnects
app.use("/api", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message:
        "Database is temporarily unreachable. Please add 0.0.0.0/0 (or your current IP) in MongoDB Atlas → Network Access.",
    });
  }
  return next();
});

// API routes
app.use("/api", apiRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`TS Advertising API server running on port ${PORT}`);
  });

  const connected = await connectDB({ exitOnFailure: false });
  if (!connected) {
    const retryTimer = setInterval(async () => {
      if (mongoose.connection.readyState === 1) {
        clearInterval(retryTimer);
        return;
      }
      const ok = await connectDB({ exitOnFailure: false });
      if (ok) clearInterval(retryTimer);
    }, 15000);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
