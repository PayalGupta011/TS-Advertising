const Service = require("../models/Service");
const Client = require("../models/Client");
const Project = require("../models/Project");
const CaseStudy = require("../models/CaseStudy");
const Blog = require("../models/Blog");
const { asyncHandler, sendSuccess } = require("../utils/apiResponse");

const globalSearch = asyncHandler(async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) {
    return sendSuccess(res, {
      message: "Empty query",
      data: { services: [], clients: [], projects: [], caseStudies: [], blogs: [] },
    });
  }

  const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

  const [services, clients, projects, caseStudies, blogs] = await Promise.all([
    Service.find({ isActive: true, $or: [{ title: regex }, { shortDescription: regex }] })
      .select("title slug shortDescription category")
      .limit(5)
      .lean(),
    Client.find({ isActive: true, $or: [{ name: regex }, { category: regex }, { shortDescription: regex }] })
      .select("name slug category logo")
      .limit(5)
      .lean(),
    Project.find({ isPublished: true, $or: [{ title: regex }, { category: regex }, { shortDescription: regex }] })
      .select("title slug category thumbnail clientName")
      .limit(5)
      .lean(),
    CaseStudy.find({ isPublished: true, $or: [{ title: regex }, { overview: regex }, { clientName: regex }] })
      .select("title slug clientName coverImage")
      .limit(5)
      .lean(),
    Blog.find({ status: "published", $or: [{ title: regex }, { excerpt: regex }, { category: regex }] })
      .select("title slug category publishedAt featuredImage")
      .limit(5)
      .lean(),
  ]);

  return sendSuccess(res, {
    message: "Search results",
    data: { services, clients, projects, caseStudies, blogs },
  });
});

module.exports = { globalSearch };
