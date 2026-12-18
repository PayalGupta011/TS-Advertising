const Enquiry = require("../models/Enquiry");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const submitEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.create({
    type: req.body.type || "contact",
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone || "",
    company: req.body.company || "",
    serviceInterested: req.body.serviceInterested || "",
    servicesSelected: Array.isArray(req.body.servicesSelected) ? req.body.servicesSelected : [],
    budgetRange: req.body.budgetRange || "",
    timeline: req.body.timeline || "",
    projectDescription: req.body.projectDescription,
    estimatorSummary: req.body.estimatorSummary || undefined,
    sourcePage: req.body.sourcePage || "",
  });

  return sendSuccess(res, {
    status: 201,
    message: "Thank you! Your enquiry has been received. Our team will contact you shortly.",
    data: { id: enquiry._id, status: enquiry.status },
  });
});

const listEnquiries = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.status && req.query.status !== "all") filter.status = req.query.status;
  if (req.query.type && req.query.type !== "all") filter.type = req.query.type;
  if (req.query.search) {
    const regex = new RegExp(req.query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { name: regex },
      { email: regex },
      { company: regex },
      { serviceInterested: regex },
      { projectDescription: regex },
    ];
  }

  const [items, total] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Enquiry.countDocuments(filter),
  ]);

  return sendSuccess(res, {
    message: "Enquiries fetched",
    data: items,
    meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  });
});

const updateEnquiry = asyncHandler(async (req, res) => {
  const allowedUpdates = {};
  if (req.body.status) allowedUpdates.status = req.body.status;
  if (req.body.adminNotes !== undefined) allowedUpdates.adminNotes = req.body.adminNotes;

  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, allowedUpdates, {
    new: true,
    runValidators: true,
  });

  if (!enquiry) throw new AppError("Enquiry not found", 404);
  return sendSuccess(res, { message: "Enquiry updated", data: enquiry });
});

const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw new AppError("Enquiry not found", 404);
  return sendSuccess(res, { message: "Enquiry deleted", data: { id: enquiry._id } });
});

module.exports = { submitEnquiry, listEnquiries, updateEnquiry, deleteEnquiry };
