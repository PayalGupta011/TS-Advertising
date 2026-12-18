const Testimonial = require("../models/Testimonial");
const { sendSuccess } = require("../utils/apiResponse");

const submitPublicReview = async (req, res, next) => {
  try {
    const { clientName, companyName = "", designation = "", rating = 5, content } = req.body;

    const review = await Testimonial.create({
      clientName: String(clientName).trim(),
      companyName: String(companyName || "").trim(),
      designation: String(designation || "").trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      content: String(content).trim(),
      isPublished: true,
      isFeatured: false,
      isPlaceholder: false,
    });

    return sendSuccess(res, {
      status: 201,
      message: "Thank you! Your review has been published.",
      data: review,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  submitPublicReview,
};
