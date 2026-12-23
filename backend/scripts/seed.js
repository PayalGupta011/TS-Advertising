const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Service = require("../models/Service");
const Blog = require("../models/Blog");
const Setting = require("../models/Setting");
const TeamMember = require("../models/TeamMember");

const SERVICES_DATA = [
  {
    title: "Website Development",
    slug: "website-development",
    tagline: "Fast, conversion-focused websites and custom web applications built for modern brands.",
    shortDescription:
      "Business websites, portfolio websites, landing pages, e-commerce platforms, and custom web applications engineered for speed and growth.",
    description:
      "Your website is the core of your digital presence. TS Advertising designs and develops responsive, SEO-ready websites and custom web applications tailored to your brand identity and business goals.",
    icon: "Globe",
    category: "IT & Web Solutions",
    subServices: [
      "Business websites",
      "Portfolio websites",
      "Landing pages",
      "E-commerce websites",
      "Custom web applications",
    ],
    benefits: [
      "Mobile-first responsive layout across desktop, tablet, and mobile",
      "Clean architecture optimized for Core Web Vitals and SEO",
      "Clear conversion paths with contact, quote, and WhatsApp integrations",
      "Scalable codebase ready for future integrations and admin management",
    ],
    processSteps: [
      { title: "Discovery & Structure", description: "Align on business goals, target audience, sitemap, and user flows." },
      { title: "UI/UX Wireframing", description: "Design clean layouts matching TS Advertising visual standards and brand identity." },
      { title: "Full-Stack Development", description: "Build responsive frontend interfaces and secure backend/database integrations." },
      { title: "Testing & Launch", description: "Cross-device QA, speed optimization, SEO tags setup, and production deployment." },
    ],
    faqs: [
      {
        question: "What types of websites does TS Advertising build?",
        answer: "We build corporate business websites, creative portfolios, high-converting landing pages, e-commerce storefronts, and custom MERN web applications.",
      },
      {
        question: "Will my website be mobile-friendly and SEO-ready?",
        answer: "Yes. Every site is engineered mobile-first with semantic markup, clean URLs, meta tags, and fast asset loading.",
      },
    ],
    order: 1,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Website Development Services | TS Advertising",
      description: "Custom business websites, landing pages, e-commerce, and MERN web applications by TS Advertising.",
    },
  },
  {
    title: "App Development",
    slug: "app-development",
    tagline: "Intuitive Android, iOS, and custom mobile applications built for reliability.",
    shortDescription:
      "Android applications, iOS applications, and custom mobile experiences designed around usability and performance.",
    description:
      "Bring your product or service directly to your customers' pockets. We architect and build reliable mobile applications with clean interfaces, secure APIs, and smooth user journeys.",
    icon: "Smartphone",
    category: "IT & Web Solutions",
    subServices: ["Android applications", "iOS applications", "Custom mobile applications"],
    benefits: [
      "Consistent user experience across Android and iOS devices",
      "Secure backend APIs and scalable cloud data synchronization",
      "Clean, touch-friendly UI crafted for retention",
      "Structured testing and store deployment guidance",
    ],
    processSteps: [
      { title: "Product Scoping", description: "Define core user journeys, technical requirements, and platform targets." },
      { title: "Interactive Prototyping", description: "Create intuitive mobile UI screens and navigation flows." },
      { title: "App & API Engineering", description: "Develop mobile views connected to secure REST APIs." },
      { title: "QA & Release", description: "Device testing, performance checks, and release preparation." },
    ],
    faqs: [
      {
        question: "Do you build both Android and iOS apps?",
        answer: "Yes, we develop Android, iOS, and cross-platform custom mobile applications depending on your product requirements.",
      },
    ],
    order: 2,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Mobile App Development | TS Advertising",
      description: "Android, iOS, and custom mobile application development by TS Advertising.",
    },
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    tagline: "Integrated strategies that connect brand positioning with measurable lead generation.",
    shortDescription:
      "Digital marketing strategy, brand awareness, lead generation, and end-to-end campaign management.",
    description:
      "Growth requires more than isolated posts or ads. TS Advertising builds cohesive digital marketing roadmaps that align creative messaging, channel selection, and conversion funnels.",
    icon: "TrendingUp",
    category: "Growth & Performance",
    subServices: [
      "Digital marketing strategy",
      "Brand awareness",
      "Lead generation",
      "Campaign management",
    ],
    benefits: [
      "Unified strategy across organic content, search, and paid channels",
      "Audience-focused messaging designed to build brand trust",
      "Clear campaign tracking and transparent reporting",
      "Continuous creative and funnel refinement",
    ],
    processSteps: [
      { title: "Audit & Positioning", description: "Review existing digital presence, audience segments, and competitors." },
      { title: "Channel Roadmap", description: "Select the right mix of SEO, social, and paid media for your goals." },
      { title: "Campaign Execution", description: "Launch coordinated creatives, landing pages, and lead capture flows." },
      { title: "Optimization", description: "Review performance data and refine targeting and messaging." },
    ],
    faqs: [
      {
        question: "How do you approach digital marketing for a new brand?",
        answer: "We start by clarifying your positioning and offer, setting up conversion-ready landing experiences, and aligning organic and paid channels around qualified leads.",
      },
    ],
    order: 3,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Digital Marketing Agency Services | TS Advertising",
      description: "Digital marketing strategy, brand awareness, lead generation, and campaign management.",
    },
  },
  {
    title: "Search Engine Optimization (SEO)",
    slug: "seo",
    tagline: "Technical clarity, local discoverability, and structured content for sustainable organic visibility.",
    shortDescription:
      "On-page SEO, off-page SEO, technical SEO, local SEO, and keyword research tailored to your market.",
    description:
      "Help customers find your business when they actively search for your solutions. Our SEO practice combines technical site hygiene, structured content optimization, and local search best practices.",
    icon: "Search",
    category: "Growth & Performance",
    subServices: [
      "On-page SEO",
      "Off-page SEO",
      "Technical SEO",
      "Local SEO",
      "Keyword research",
    ],
    benefits: [
      "Clean site architecture, metadata, schema markup, and crawlability",
      "Search-intent keyword mapping for service and content pages",
      "Local SEO alignment for regional visibility",
      "Transparent progress reporting focused on real site health and visibility",
    ],
    processSteps: [
      { title: "Technical & Content Audit", description: "Identify crawl issues, page speed bottlenecks, and metadata gaps." },
      { title: "Keyword & Topic Mapping", description: "Research high-intent terms aligned with your core services." },
      { title: "On-Page & Technical Fixes", description: "Optimize headings, internal linking, sitemaps, and structured data." },
      { title: "Authority & Iteration", description: "Support ongoing content publishing and local/off-page presence." },
    ],
    faqs: [
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer: "No ethical agency guarantees specific search rankings. We focus on solid technical SEO, relevant content, and best practices that build long-term search visibility.",
      },
    ],
    order: 4,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "SEO Services | TS Advertising",
      description: "On-page, off-page, technical, and local SEO services by TS Advertising.",
    },
  },
  {
    title: "Social Media Management",
    slug: "social-media-management",
    tagline: "Consistent, on-brand storytelling across Instagram, Facebook, and LinkedIn.",
    shortDescription:
      "Instagram management, Facebook management, LinkedIn management, content planning, and social media strategy.",
    description:
      "Build an active, recognizable presence where your audience spends time every day. From monthly content calendars to visual consistency and community engagement, we manage your brand voice professionally.",
    icon: "Share2",
    category: "Creative & Social",
    subServices: [
      "Instagram management",
      "Facebook management",
      "LinkedIn management",
      "Content planning",
      "Social media strategy",
    ],
    benefits: [
      "Cohesive visual identity across every post, carousel, and story",
      "Structured monthly content planning aligned with campaigns",
      "Platform-tailored tone for Instagram, Facebook, and LinkedIn",
      "Consistent publishing rhythm without stressing your internal team",
    ],
    processSteps: [
      { title: "Brand Voice & Audit", description: "Define content pillars, visual style, and audience tone." },
      { title: "Content Calendar", description: "Plan monthly post themes, reels concepts, and campaign tie-ins." },
      { title: "Design & Copywriting", description: "Produce branded graphics, captions, and hashtag structures." },
      { title: "Scheduling & Review", description: "Publish consistently and review engagement patterns." },
    ],
    faqs: [
      {
        question: "Which social platforms do you manage?",
        answer: "We primarily manage Instagram, Facebook, and LinkedIn, with coordinated creative calendars across channels.",
      },
    ],
    order: 5,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Social Media Management | TS Advertising",
      description: "Instagram, Facebook, and LinkedIn management with content planning and strategy.",
    },
  },
  {
    title: "Graphic Designing",
    slug: "graphic-designing",
    tagline: "Distinctive brand identities and marketing visuals that stand out cleanly.",
    shortDescription:
      "Logo design, brand identity systems, social media creatives, posters, brochures, and marketing collateral.",
    description:
      "Visual clarity builds instant credibility. Our creative design team crafts memorable logos, cohesive brand guidelines, social media templates, and print-ready marketing materials.",
    icon: "Palette",
    category: "Creative & Social",
    subServices: [
      "Logo design",
      "Brand identity",
      "Social media creatives",
      "Posters",
      "Brochures",
      "Marketing materials",
    ],
    benefits: [
      "Original brand marks and typography tailored to your positioning",
      "Consistent color and layout systems for digital and print",
      "High-clarity social creatives built to stop the scroll",
      "Print-ready and digital-ready source deliverables",
    ],
    processSteps: [
      { title: "Creative Brief", description: "Understand your industry, audience, preferences, and brand personality." },
      { title: "Concept Exploration", description: "Develop visual directions, typography pairings, and color palettes." },
      { title: "Refinement", description: "Iterate on your chosen concept until every detail feels right." },
      { title: "Asset Delivery", description: "Deliver organized vector, print, and social-ready file formats." },
    ],
    faqs: [
      {
        question: "Can you design both digital creatives and print brochures?",
        answer: "Yes, we deliver brand identities, social creatives, digital ads, posters, brochures, and offline marketing collateral.",
      },
    ],
    order: 6,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Graphic Designing & Brand Identity | TS Advertising",
      description: "Logo design, brand identity, social media creatives, posters, and brochures.",
    },
  },
  {
    title: "Video Editing & Content Creation",
    slug: "video-editing-content-creation",
    tagline: "Dynamic reels, promo videos, and visual stories crafted for modern attention spans.",
    shortDescription:
      "Reels, promotional videos, marketing videos, video advertisements, and creative short-form content.",
    description:
      "Video is the fastest way to communicate emotion, product value, and authority. We edit crisp reels, promotional films, and performance video ads tailored to vertical and widescreen formats.",
    icon: "Film",
    category: "Creative & Social",
    subServices: [
      "Reels",
      "Promotional videos",
      "Marketing videos",
      "Video advertisements",
      "Creative content",
    ],
    benefits: [
      "Hook-driven pacing built for Instagram Reels and video ads",
      "Clean motion graphics, captions, color balance, and sound design",
      "Consistent brand framing across every video asset",
      "Formats ready for organic social and paid ad placements",
    ],
    processSteps: [
      { title: "Concept & Scripting", description: "Shape hooks, narrative pacing, and visual references." },
      { title: "Rough Cut & Pacing", description: "Assemble footage around key brand messages and rhythm." },
      { title: "Motion, Captions & Sound", description: "Add branded titles, transitions, subtitles, and audio polish." },
      { title: "Format Export", description: "Deliver vertical 9:16, square, and 16:9 exports ready to publish." },
    ],
    faqs: [
      {
        question: "Do you edit raw footage we send you for Instagram Reels?",
        answer: "Yes! You can share raw clips and brand assets, and we transform them into polished, captioned, hook-driven reels and promo edits.",
      },
    ],
    order: 7,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Video Editing & Reels Production | TS Advertising",
      description: "Reels, promotional videos, video ads, and creative content production by TS Advertising.",
    },
  },
  {
    title: "Meta Ads & Paid Advertising",
    slug: "meta-ads-paid-advertising",
    tagline: "Targeted Facebook and Instagram ad campaigns engineered for qualified leads.",
    shortDescription:
      "Facebook Ads, Instagram Ads, lead generation campaigns, ad optimization, and transparent campaign reporting.",
    description:
      "Turn ad spend into structured customer acquisition. We plan campaign architecture, design high-clarity ad creatives, configure tracking, and continuously optimize targeting for better lead quality.",
    icon: "Megaphone",
    category: "Growth & Performance",
    subServices: [
      "Facebook Ads",
      "Instagram Ads",
      "Lead generation campaigns",
      "Ad optimization",
      "Campaign reporting",
    ],
    benefits: [
      "Full-funnel campaign setup across awareness, consideration, and leads",
      "Creative testing across static graphics, carousels, and video reels",
      "Audience segmentation and retargeting structure",
      "Clear reporting focused on cost-per-lead and lead quality",
    ],
    processSteps: [
      { title: "Funnel & Offer Review", description: "Align campaign objective, landing page or lead form, and target audience." },
      { title: "Ad Creative Production", description: "Design scroll-stopping ad visuals and clear conversion copy." },
      { title: "Launch & Pixel Setup", description: "Configure Meta campaigns, placements, and tracking events." },
      { title: "Testing & Reporting", description: "Optimize budgets toward top-performing creatives and audiences." },
    ],
    faqs: [
      {
        question: "Do you design the ad creatives as well as manage the Meta Ads account?",
        answer: "Yes, we handle both creative production (graphics, reels, copy) and campaign setup, optimization, and reporting.",
      },
    ],
    order: 8,
    isFeatured: true,
    isActive: true,
    seo: {
      title: "Meta Ads & Paid Advertising | TS Advertising",
      description: "Facebook Ads, Instagram Ads, lead generation campaigns, and optimization by TS Advertising.",
    },
  },
];

const BLOGS_DATA = [
  {
    title: "Why Your Website Speed Directly Impacts Paid Ad Conversions",
    slug: "website-speed-impacts-paid-ad-conversions",
    excerpt:
      "Sending Meta Ads or Google traffic to a slow landing page wastes ad spend. Learn how mobile speed, clear messaging, and conversion architecture work together.",
    content: `Running paid advertising without a fast, focused landing experience is one of the most common leaks in digital marketing.\n\nWhen a prospect taps an Instagram or Facebook ad on mobile, every extra second of load time increases drop-off before your headline even renders.\n\n### Key Principles We Follow at TS Advertising\n\n1. **Fast First Paint:** Optimize images, avoid bloated scripts, and keep above-the-fold typography crisp.\n2. **Message Match:** Ensure the landing page headline echoes the exact promise made in the ad creative.\n3. **Frictionless Enquiry Paths:** Pair concise forms with direct WhatsApp and click-to-call options so mobile users can reach out in seconds.\n\nCombining performance marketing with solid web engineering ensures your campaigns turn clicks into real business conversations.`,
    category: "Digital Marketing",
    tags: ["Meta Ads", "Landing Pages", "Conversion Rate", "Web Performance"],
    author: {
      name: "TS Advertising Editorial",
      role: "Digital Strategy Team",
    },
    status: "published",
    publishedAt: new Date("2026-11-15T10:00:00Z"),
    readTime: "4 min read",
    seo: {
      title: "Website Speed & Paid Ad Conversions | TS Advertising Insights",
      description: "Learn why mobile landing page speed and message match matter for Meta Ads conversion rates.",
    },
  },
  {
    title: "Technical SEO vs. On-Page SEO: Building a Strong Foundation",
    slug: "technical-seo-vs-on-page-seo-foundation",
    excerpt:
      "Understanding how clean site structure, metadata, schema markup, and search-intent content work together to improve organic discoverability.",
    content: `Search Engine Optimization is most effective when technical infrastructure and clear content work hand in hand.\n\n### Technical SEO Essentials\n- Clean, human-readable URL slugs\n- XML sitemaps and accurate robots.txt directives\n- Mobile responsiveness and fast Core Web Vitals\n- Structured Schema.org JSON-LD markup\n\n### On-Page SEO Essentials\n- Helpful, original service and article copy written for real buyers\n- Clear H1/H2 hierarchy and descriptive meta titles\n- Meaningful internal links connecting services, portfolio work, and insights\n\nRather than chasing shortcuts, building a technically sound website makes every new page or article easier for search engines to understand.`,
    category: "SEO",
    tags: ["Technical SEO", "On-Page SEO", "Schema Markup"],
    author: {
      name: "TS Advertising Editorial",
      role: "SEO & Content Team",
    },
    status: "published",
    publishedAt: new Date("2026-12-01T10:00:00Z"),
    readTime: "5 min read",
    seo: {
      title: "Technical SEO vs On-Page SEO | TS Advertising Insights",
      description: "A practical guide to combining technical SEO architecture with on-page content structure.",
    },
  },
];

const DEFAULT_SETTINGS = {
  key: "global",
  brandName: "TS Advertising",
  tagline: "We Build Brands. We Create Digital Experiences.",
  heroBadge: "Digital Marketing • Creative Design • IT Solutions",
  heroHeadline: "We Build Brands. We Create Digital Experiences.",
  heroSubheadline:
    "TS Advertising is your full-service partner for high-converting websites, mobile apps, brand identity, social media growth, and performance advertising.",
  agencyIntroTitle: "A Modern Agency Built for Measurable Digital Growth",
  agencyIntroBody:
    "We unite creative storytelling with clean software engineering—helping businesses establish authoritative digital brands, attract qualified leads, and scale across web, mobile, and social channels.",
  aboutStory:
    "[Editable Placeholder] Share your verified TS Advertising founding story, vision behind launching the agency, and the core industries you serve from the Admin Dashboard.",
  mission:
    "[Editable Placeholder] To empower growing businesses with cohesive creative design, reliable technology, and transparent digital marketing that builds lasting brand equity.",
  vision:
    "[Editable Placeholder] To be a trusted long-term digital growth and technology partner for ambitious brands across India and globally.",
  values: [
    {
      title: "Design With Purpose",
      description: "Every visual, interface, and campaign creative is crafted to communicate clearly and earn audience trust.",
    },
    {
      title: "Engineering Excellence",
      description: "Clean, scalable, mobile-first codebases built for speed, security, and maintainability.",
    },
    {
      title: "Honest Collaboration",
      description: "Transparent communication, realistic milestones, and data-backed decisions with zero fluff.",
    },
    {
      title: "Integrated Execution",
      description: "Brand identity, content, web development, and paid campaigns working seamlessly together.",
    },
  ],
  whyChooseUs: [
    {
      title: "Creative + IT Under One Roof",
      description: "No disconnect between your marketing team and developers—your brand, content, website, and ads move in sync.",
    },
    {
      title: "Conversion-First Architecture",
      description: "We design websites and campaigns focused on real business enquiries, clarity, and user experience.",
    },
    {
      title: "Custom, Not Cookie-Cutter",
      description: "Every brand identity, codebase, and campaign roadmap is tailored to your business model and audience.",
    },
    {
      title: "Transparent Process & Support",
      description: "Structured milestones, direct communication, and ongoing admin control over your digital platform.",
    },
  ],
  workProcess: [
    {
      step: "01",
      title: "Discover & Strategize",
      description: "We understand your brand, audience, goals, and competitive landscape to map a clear roadmap.",
    },
    {
      step: "02",
      title: "Design & Prototype",
      description: "Our designers craft your visual identity, UI/UX layouts, and creative direction with clarity.",
    },
    {
      step: "03",
      title: "Build & Launch",
      description: "We engineer responsive web/mobile experiences and launch structured marketing campaigns.",
    },
    {
      step: "04",
      title: "Optimize & Scale",
      description: "Using real analytics and feedback, we continuously refine performance and expand reach.",
    },
  ],
  verifiedStats: [],
  faqs: [
    {
      question: "What services does TS Advertising provide?",
      answer:
        "We offer Website Development, App Development, Digital Marketing, SEO, Social Media Management, Graphic Designing, Video Editing & Content Creation, and Meta Ads & Paid Advertising.",
      page: "home",
    },
    {
      question: "Can we bundle website development with digital marketing or branding?",
      answer:
        "Yes. Most clients work with us across multiple services—such as pairing brand identity and website development with ongoing social media management and Meta Ads.",
      page: "home",
    },
    {
      question: "How do I request a custom quote for my project?",
      answer:
        "Use our Get a Quote multi-step form or interactive Project Cost Estimator to share your requirements. Our team reviews your scope and sends a tailored proposal.",
      page: "home",
    },
    {
      question: "Will I be able to manage my portfolio, clients, and blog posts easily?",
      answer:
        "Yes! Our platform includes a secure Admin Dashboard where authorized team members can manage services, client profiles, projects, blogs, and enquiries dynamically.",
      page: "home",
    },
  ],
  contactEmail: "hello@tsadvertising.in",
  contactPhone: "+91 8815800927",
  whatsappNumber: "918815800927",
  address: "Balaghat, Front of Excellence Ground, 481001",
  socialLinks: {
    instagram: "https://www.instagram.com/tsadvertising.in/",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
};

const TEAM_DATA = [
  {
    name: "Sanket Rahangdale",
    role: "Founder & Creative Director",
    department: "Leadership & Strategy",
    bio: "Brand vision, strategy & creative leadership.",
    photo: "/team/member-1.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 1,
    isActive: true,
  },
  {
    name: "Chandu Bopche",
    role: "Full-Stack Developer",
    department: "Web & App Tech",
    bio: "Web platforms, APIs & scalable tech.",
    photo: "/team/member-3.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 2,
    isActive: true,
  },
  {
    name: "Payal Gupta",
    role: "Growth & Client Strategy",
    department: "Growth & Strategy",
    bio: "Client success, growth planning & campaigns.",
    photo: "/team/member-4.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 3,
    isActive: true,
  },
  {
    name: "Mohit Awasare",
    role: "UI/UX & Brand Designer",
    department: "Creative & Design",
    bio: "Clean visual identities & modern interfaces.",
    photo: "",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 4,
    isActive: true,
  },
  {
    name: "Mohit Bhandarkar",
    role: "Digital Marketing Lead",
    department: "Growth & Performance",
    bio: "Performance campaigns, SEO & lead funnels.",
    photo: "",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 5,
    isActive: true,
  },
  {
    name: "Aman Virurkar",
    role: "Video Editor & Motion",
    department: "Media & Reels",
    bio: "Scroll-stopping reels, promos & brand films.",
    photo: "",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 6,
    isActive: true,
  },
  {
    name: "Mousam Bamhure",
    role: "Social Media Manager",
    department: "Creative & Social",
    bio: "Content calendars, storytelling & engagement.",
    photo: "",
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "",
    },
    order: 7,
    isActive: true,
  },
];

const runSeed = async () => {
  await connectDB();

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@tsadvertising.in").toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "TSAdmin@2026!";
  const adminName = process.env.ADMIN_NAME || "TS Advertising Admin";

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: "admin",
      isActive: true,
    });
    console.log(`Created initial admin user: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  for (const svc of SERVICES_DATA) {
    await Service.findOneAndUpdate({ slug: svc.slug }, { $setOnInsert: svc }, { upsert: true, new: true });
  }
  console.log(`Ensured ${SERVICES_DATA.length} core services exist`);

  for (const blog of BLOGS_DATA) {
    await Blog.findOneAndUpdate({ slug: blog.slug }, { $setOnInsert: blog }, { upsert: true, new: true });
  }
  console.log(`Ensured ${BLOGS_DATA.length} starter blog insights exist`);

  await Setting.findOneAndUpdate({ key: "global" }, { $setOnInsert: DEFAULT_SETTINGS }, { upsert: true, new: true });
  console.log("Ensured global website settings exist");

  for (const member of TEAM_DATA) {
    await TeamMember.findOneAndUpdate(
      { name: member.name },
      { $setOnInsert: member },
      { upsert: true, new: true }
    );
  }
  console.log(`Ensured ${TEAM_DATA.length} team members exist`);

  await mongoose.disconnect();
  console.log("Seed completed successfully.");
};

runSeed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
