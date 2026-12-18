const Client = require("../models/Client");
const Project = require("../models/Project");
const Service = require("../models/Service");
const Enquiry = require("../models/Enquiry");
const Blog = require("../models/Blog");
const CaseStudy = require("../models/CaseStudy");
const Testimonial = require("../models/Testimonial");
const NewsletterSubscriber = require("../models/NewsletterSubscriber");
const { asyncHandler, sendSuccess } = require("../utils/apiResponse");

const getDashboardOverview = asyncHandler(async (_req, res) => {
  const [
    totalClients,
    totalProjects,
    totalServices,
    totalEnquiries,
    newEnquiries,
    publishedBlogs,
    totalCaseStudies,
    totalTestimonials,
    totalSubscribers,
    recentEnquiries,
    recentProjects,
    recentBlogs,
  ] = await Promise.all([
    Client.countDocuments(),
    Project.countDocuments(),
    Service.countDocuments(),
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: "new" }),
    Blog.countDocuments({ status: "published" }),
    CaseStudy.countDocuments(),
    Testimonial.countDocuments(),
    NewsletterSubscriber.countDocuments({ status: "subscribed" }),
    Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    Project.find().sort({ createdAt: -1 }).limit(4).lean(),
    Blog.find().sort({ createdAt: -1 }).limit(4).lean(),
  ]);

  return sendSuccess(res, {
    message: "Dashboard overview fetched",
    data: {
      counts: {
        totalClients,
        totalProjects,
        totalServices,
        totalEnquiries,
        newEnquiries,
        publishedBlogs,
        totalCaseStudies,
        totalTestimonials,
        totalSubscribers,
      },
      recentEnquiries,
      recentProjects,
      recentBlogs,
    },
  });
});

module.exports = { getDashboardOverview };
