const dns = require("dns");
const mongoose = require("mongoose");

const connectWithDnsFallback = async (mongoUri) => {
  try {
    return await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 8000 });
  } catch (error) {
    const isSrvLookupError =
      mongoUri.startsWith("mongodb+srv://") &&
      (error.message.includes("querySrv") || error.code === "ECONNREFUSED");

    if (!isSrvLookupError) {
      throw error;
    }

    // Windows / ISP DNS resolvers often refuse SRV lookups; retry via public DNS.
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    return await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 8000 });
  }
};

let lastDbStatus = { configured: false, reason: "" };

const connectDB = async ({ exitOnFailure = true } = {}) => {
  const mongoUri = (process.env.MONGO_URI || "").trim();
  lastDbStatus.configured = Boolean(mongoUri);

  if (!mongoUri) {
    lastDbStatus.reason = "MONGO_URI environment variable is not set";
    console.error("MongoDB Connection Failed: MONGO_URI is not defined in .env");
    if (exitOnFailure) process.exit(1);
    return false;
  }

  if (mongoUri.includes("<db_username>") || mongoUri.includes("<db_password>")) {
    lastDbStatus.reason = "MONGO_URI still contains placeholder credentials";
    console.error(
      "MongoDB Connection Failed: Please replace <db_username> / <db_password> placeholders in backend/.env with your actual MongoDB Atlas credentials."
    );
    if (exitOnFailure) process.exit(1);
    return false;
  }

  try {
    const conn = await connectWithDnsFallback(mongoUri);
    lastDbStatus.reason = "";
    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    lastDbStatus.reason = String(error.message || "Connection failed").replace(
      /mongodb(\+srv)?:\/\/\S+/gi,
      "[redacted]"
    );
    console.error("MongoDB Connection Failed:", error.message);
    if (exitOnFailure) process.exit(1);
    return false;
  }
};

connectDB.getStatus = () => ({ ...lastDbStatus });

module.exports = connectDB;
