const NewsletterSubscriber = require("../models/NewsletterSubscriber");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const subscribe = asyncHandler(async (req, res) => {
  const email = String(req.body.email).toLowerCase().trim();
  const existing = await NewsletterSubscriber.findOne({ email });

  if (existing) {
    if (existing.status === "unsubscribed") {
      existing.status = "subscribed";
      await existing.save();
      return sendSuccess(res, { message: "Welcome back! Your newsletter subscription is active." });
    }
    return sendSuccess(res, { message: "You are already subscribed to TS Advertising updates." });
  }

  await NewsletterSubscriber.create({ email, source: req.body.source || "footer" });
  return sendSuccess(res, { status: 201, message: "Subscribed to TS Advertising insights!" });
});

const listSubscribers = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 100);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    NewsletterSubscriber.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    NewsletterSubscriber.countDocuments(),
  ]);

  return sendSuccess(res, {
    message: "Subscribers fetched",
    data: items,
    meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  });
});

const deleteSubscriber = asyncHandler(async (req, res) => {
  const sub = await NewsletterSubscriber.findByIdAndDelete(req.params.id);
  if (!sub) throw new AppError("Subscriber not found", 404);
  return sendSuccess(res, { message: "Subscriber removed" });
});

module.exports = { subscribe, listSubscribers, deleteSubscriber };
