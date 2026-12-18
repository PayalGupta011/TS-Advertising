const Service = require("../models/Service");
const Client = require("../models/Client");
const Project = require("../models/Project");
const CaseStudy = require("../models/CaseStudy");
const Blog = require("../models/Blog");
const { asyncHandler } = require("../utils/apiResponse");

const getSitemapXml = asyncHandler(async (req, res) => {
  const baseUrl = (process.env.SITE_URL || process.env.CLIENT_URL || "https://tsadvertising.in").replace(/\/$/, "");

  const [services, clients, projects, caseStudies, blogs] = await Promise.all([
    Service.find({ isActive: true }).select("slug updatedAt").lean(),
    Client.find({ isActive: true }).select("slug updatedAt").lean(),
    Project.find({ isPublished: true }).select("slug updatedAt").lean(),
    CaseStudy.find({ isPublished: true }).select("slug updatedAt").lean(),
    Blog.find({ status: "published" }).select("slug updatedAt").lean(),
  ]);

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/clients",
    "/case-studies",
    "/blog",
    "/contact",
    "/get-a-quote",
  ];

  const urls = [
    ...staticPaths.map((p) => ({ loc: `${baseUrl}${p}`, lastmod: new Date().toISOString() })),
    ...services.map((s) => ({ loc: `${baseUrl}/services/${s.slug}`, lastmod: s.updatedAt?.toISOString() })),
    ...clients.map((c) => ({ loc: `${baseUrl}/clients/${c.slug}`, lastmod: c.updatedAt?.toISOString() })),
    ...projects.map((p) => ({ loc: `${baseUrl}/portfolio/${p.slug}`, lastmod: p.updatedAt?.toISOString() })),
    ...caseStudies.map((cs) => ({ loc: `${baseUrl}/case-studies/${cs.slug}`, lastmod: cs.updatedAt?.toISOString() })),
    ...blogs.map((b) => ({ loc: `${baseUrl}/blog/${b.slug}`, lastmod: b.updatedAt?.toISOString() })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.header("Content-Type", "application/xml");
  return res.status(200).send(xml);
});

const getRobotsTxt = (_req, res) => {
  const baseUrl = (process.env.SITE_URL || process.env.CLIENT_URL || "https://tsadvertising.in").replace(/\/$/, "");
  res.header("Content-Type", "text/plain");
  return res.status(200).send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
};

module.exports = { getSitemapXml, getRobotsTxt };
