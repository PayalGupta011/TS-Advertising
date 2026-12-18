import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Smartphone,
  Megaphone,
  Search,
  Share2,
  PenTool,
  Film,
  Infinity as InfinityIcon,
  ArrowRight,
} from "lucide-react";
import badgeLogo from "../../assets/ts-logo-badge.png";

const LEFT_SERVICES = [
  {
    title: "Website Development",
    subtitle: "Business & portfolio websites",
    slug: "website-development",
    icon: Code2,
  },
  {
    title: "Digital Marketing",
    subtitle: "Grow your brand online",
    slug: "digital-marketing",
    icon: Megaphone,
  },
  {
    title: "Social Media Management",
    subtitle: "Build & engage your audience",
    slug: "social-media-management",
    icon: Share2,
  },
  {
    title: "Video Editing & Content Creation",
    subtitle: "Reels, promos & brand videos",
    slug: "video-editing-content-creation",
    icon: Film,
  },
];

const RIGHT_SERVICES = [
  {
    title: "App Development",
    subtitle: "Android & iOS applications",
    slug: "app-development",
    icon: Smartphone,
  },
  {
    title: "Search Engine Optimization (SEO)",
    subtitle: "Rank higher & get more traffic",
    slug: "seo",
    icon: Search,
  },
  {
    title: "Graphic Designing",
    subtitle: "Branding & marketing creatives",
    slug: "graphic-designing",
    icon: PenTool,
  },
  {
    title: "Meta Ads & Paid Advertising",
    subtitle: "Targeted ads for real results",
    slug: "meta-ads-paid-advertising",
    icon: InfinityIcon,
  },
];

// Exact SVG connector paths inside viewBox="0 0 360 400" (hub center at 180,200; r=124)
const LEFT_PATHS = [
  { d: "M 85 120 C 48 92, 42 44, 0 44", dotX: 85, dotY: 120, endX: 0, endY: 44 },
  { d: "M 60 168 C 36 160, 26 148, 0 148", dotX: 60, dotY: 168, endX: 0, endY: 148 },
  { d: "M 60 232 C 36 240, 26 252, 0 252", dotX: 60, dotY: 232, endX: 0, endY: 252 },
  { d: "M 85 280 C 48 308, 42 356, 0 356", dotX: 85, dotY: 280, endX: 0, endY: 356 },
];

const RIGHT_PATHS = [
  { d: "M 275 120 C 312 92, 318 44, 360 44", dotX: 275, dotY: 120, endX: 360, endY: 44 },
  { d: "M 300 168 C 324 160, 334 148, 360 148", dotX: 300, dotY: 168, endX: 360, endY: 148 },
  { d: "M 300 232 C 324 240, 334 252, 360 252", dotX: 300, dotY: 232, endX: 360, endY: 252 },
  { d: "M 275 280 C 312 308, 318 356, 360 356", dotX: 275, dotY: 280, endX: 360, endY: 356 },
];

function ServiceHubCard({ item, side, index, prefersReducedMotion, resolveSlug }) {
  const IconComp = item.icon;
  const xOffset = side === "left" ? -20 : 20;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.12 * index, ease: "easeOut" }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      style={{ willChange: "transform, opacity" }}
    >
      <Link
        to={`/services/${resolveSlug(item.slug)}`}
        className="group h-[88px] rounded-2xl bg-white border border-[#D9CFFC] px-4 flex items-center justify-between gap-3.5 shadow-[0_6px_20px_-14px_rgba(64,51,185,0.16)] transition-all duration-200 hover:border-[#6254E8] hover:shadow-[0_10px_24px_-12px_rgba(98,84,232,0.22)]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-[#F3EFFF] text-[#6254E8] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
            <IconComp className="w-6 h-6 stroke-[1.9]" />
          </div>
          <span className="w-px h-9 bg-[#E4DDFB] shrink-0" />
          <div className="min-w-0">
            <h3 className="text-[15px] font-extrabold text-[#1A1446] leading-snug truncate">
              {item.title}
            </h3>
            <p className="text-xs text-[#4A4668] mt-0.5 truncate">{item.subtitle}</p>
          </div>
        </div>

        <span className="w-8 h-8 rounded-full border border-[#6254E8] text-[#6254E8] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#6254E8] group-hover:text-white">
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}

export default function ServicesHubSection({ services = [] }) {
  const prefersReducedMotion = useReducedMotion();

  const resolveSlug = (fallbackSlug) => {
    const match = services.find((s) => s.slug === fallbackSlug);
    return match ? match.slug : fallbackSlug;
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-22 bg-gradient-to-b from-white via-[#FCFAFF] to-[#F5F1FF] border-y border-[#E8E5F8]">
      {/* Subtle decorative soft purple bottom wave */}
      <svg
        viewBox="0 0 1440 90"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-14 text-[#EDE7FE]"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,40 C360,95 1080,-10 1440,48 L1440,90 L0,90 Z"
        />
      </svg>

      <div className="relative max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#B7A9F7]" />
            <span className="px-5 py-1.5 rounded-full bg-[#EFEAFF] text-[#4033B9] text-xs font-extrabold uppercase tracking-wider">
              Our Services
            </span>
            <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#B7A9F7]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1A1446] leading-tight tracking-tight">
            End-to-End{" "}
            <span className="relative inline-block text-[#6254E8]">
              Digital, Creative &amp; IT
              <svg
                viewBox="0 0 320 12"
                className="w-full h-2.5 -mt-0.5 text-[#6254E8]"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 9C96 3 215 2 316 7"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Solutions
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#4A4668]">
            Everything your brand needs to build,{" "}
            <strong className="font-bold text-[#1E1B3A]">grow, and stand out online.</strong>
          </p>
        </motion.div>

        {/* Desktop Hub & Spoke Layout */}
        <div className="hidden lg:grid grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] items-center">
          {/* Left 4 Service Cards */}
          <div className="space-y-4">
            {LEFT_SERVICES.map((item, idx) => (
              <ServiceHubCard
                key={item.slug}
                item={item}
                side="left"
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
                resolveSlug={resolveSlug}
              />
            ))}
          </div>

          {/* Center Animated Hub + Connecting Lines */}
          <div className="relative h-[400px] w-[360px] flex items-center justify-center">
            <svg
              viewBox="0 0 360 400"
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            >
              <defs>
                <filter id="ts-dot-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {[...LEFT_PATHS, ...RIGHT_PATHS].map((p, idx) => (
                <g key={idx}>
                  <motion.path
                    d={p.d}
                    fill="none"
                    stroke="#6254E8"
                    strokeWidth="1.4"
                    strokeOpacity="0.72"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: 0.15 + (idx % 4) * 0.1, ease: "easeInOut" }}
                  />
                  {/* Glowing pulsing dot on ring */}
                  <motion.circle
                    cx={p.dotX}
                    cy={p.dotY}
                    r="4.2"
                    fill="#6254E8"
                    filter="url(#ts-dot-glow)"
                    initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }
                    }
                    transition={{
                      duration: 2.6,
                      delay: idx * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  {/* Subtle anchor dot at card edge */}
                  <motion.circle
                    cx={p.endX}
                    cy={p.endY}
                    r="2.8"
                    fill="#6254E8"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 0.9 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: 0.6 + (idx % 4) * 0.1 }}
                  />
                </g>
              ))}
            </svg>

            {/* Rotating Outer Circular Rings */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 40, ease: "linear", repeat: Infinity }
              }
              style={{ willChange: "transform" }}
              className="absolute w-[256px] h-[256px] rounded-full border border-dashed border-[#8E82F2]/75 pointer-events-none"
            />
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 55, ease: "linear", repeat: Infinity }
              }
              style={{ willChange: "transform" }}
              className="absolute w-[248px] h-[248px] rounded-full border-[1.5px] border-[#6254E8]/80 pointer-events-none"
            />

            {/* Center Official TS Advertising Logo Circle */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              style={{ willChange: "transform, opacity" }}
              className="relative z-10 w-[212px] h-[212px] rounded-full bg-white border-[2px] border-[#6254E8] shadow-[0_14px_38px_-10px_rgba(98,84,232,0.3)] flex items-center justify-center p-2"
            >
              <img
                src={badgeLogo}
                alt="TS Advertising official emblem"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>
          </div>

          {/* Right 4 Service Cards */}
          <div className="space-y-4">
            {RIGHT_SERVICES.map((item, idx) => (
              <ServiceHubCard
                key={item.slug}
                item={item}
                side="right"
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
                resolveSlug={resolveSlug}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Responsive Grid */}
        <div className="lg:hidden space-y-6">
          <div className="flex justify-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="w-36 h-36 rounded-full bg-white border-2 border-[#6254E8] shadow-md p-2 flex items-center justify-center"
            >
              <img
                src={badgeLogo}
                alt="TS Advertising official emblem"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...LEFT_SERVICES, ...RIGHT_SERVICES].map((item, idx) => (
              <ServiceHubCard
                key={item.slug}
                item={item}
                side={idx % 2 === 0 ? "left" : "right"}
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
                resolveSlug={resolveSlug}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
