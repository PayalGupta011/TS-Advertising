import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  Globe,
  Smartphone,
  TrendingUp,
  Search,
  Share2,
  Palette,
  Film,
  Megaphone,
  Sparkles,
  Star,
  Calendar,
  Play,
  Quote,
  CheckCircle2,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const SERVICE_ICONS = {
  Globe,
  Smartphone,
  TrendingUp,
  Search,
  Share2,
  Palette,
  Film,
  Megaphone,
  Sparkles,
};

const CATEGORY_FALLBACK_IMAGES = {
  "App Development": "/projects/mobile-app.jpg",
  "Website Development": "/projects/education-web.jpg",
  "Digital Marketing": "/projects/beauty-brand.jpg",
  "Social Media Management": "/projects/video-reels.jpg",
  "Graphic Designing": "/projects/beauty-brand.jpg",
  "Video Editing": "/projects/video-reels.jpg",
  SEO: "/projects/education-web.jpg",
  "Meta Ads & Paid Advertising": "/projects/restaurant-web.jpg",
};

export function ServiceIcon({ name, className = "w-6 h-6" }) {
  const IconComponent = SERVICE_ICONS[name] || Sparkles;
  return <IconComponent className={className} />;
}

export function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex flex-col justify-between rounded-[26px] border-[1.5px] border-[#E6DFFA] hover:border-[#6D28D9] bg-white overflow-hidden p-6 sm:p-7 shadow-[0_12px_34px_-16px_rgba(98,84,232,0.16)] hover:shadow-[0_22px_48px_-14px_rgba(109,40,217,0.3)] transition-all duration-300 hover:-translate-y-1.5 h-full"
    >
      {/* Subtle Top-Right Lavender Wave */}
      <svg
        viewBox="0 0 220 120"
        className="pointer-events-none absolute top-0 right-0 w-44 h-28 z-0 opacity-90"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`svc-wave-${service._id || service.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3EEFF" />
            <stop offset="100%" stopColor="#E4DAFF" />
          </linearGradient>
        </defs>
        <path
          d="M28,0 C76,42 135,14 220,76 L220,0 Z"
          fill={`url(#svc-wave-${service._id || service.slug})`}
        />
      </svg>

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#6254E8] to-[#5B21B6] text-white flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(109,40,217,0.45)] group-hover:scale-105 transition-transform duration-300 shrink-0">
            <ServiceIcon name={service.icon} className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3.5 py-1.5 rounded-full bg-[#F2ECFF]/95 border border-[#E2D6FF] text-[#5B21B6] truncate">
            {service.category}
          </span>
        </div>

        <h3 className="text-xl font-extrabold text-[#14102B] group-hover:text-[#5B21B6] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#4A4668] line-clamp-2 leading-relaxed min-h-[42px]">
          {service.shortDescription}
        </p>

        {service.subServices?.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-[#F2EEFE] flex flex-wrap gap-2">
            {service.subServices.slice(0, 2).map((sub) => (
              <span
                key={sub}
                className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-[#F7F4FF] border border-[#E5DFFA] text-[#1E1B3A] font-bold"
              >
                <Sparkles className="w-3 h-3 text-[#6D28D9]" />
                {sub}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-[#F2EEFE] flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-xs font-bold shadow-[0_8px_18px_-6px_rgba(98,84,232,0.4)]">
          Explore Service
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

export function ProjectVisual({ project }) {
  const [fallbackLevel, setFallbackLevel] = useState(0);
  const categoryFallback =
    CATEGORY_FALLBACK_IMAGES[project.category] || "/projects/education-web.jpg";
  const imageSrc =
    fallbackLevel === 0 && project.thumbnail ? project.thumbnail : categoryFallback;

  return (
    <img
      src={imageSrc}
      alt={project.title}
      loading="lazy"
      onError={() => {
        if (fallbackLevel === 0) setFallbackLevel(1);
      }}
      className="w-full h-full object-cover transform-gpu [backface-visibility:hidden] [will-change:transform] group-hover:scale-105 transition-transform duration-500"
    />
  );
}

const CATEGORY_PILL_ICON = {
  "Website Development": Globe,
  "App Development": Smartphone,
  "Digital Marketing": TrendingUp,
  "Social Media Management": Share2,
  "Graphic Designing": Palette,
  "Video Editing": Play,
  SEO: Search,
  "Meta Ads & Paid Advertising": Megaphone,
};

export function ProjectCard({ project }) {
  const CatIcon = CATEGORY_PILL_ICON[project.category] || Sparkles;

  return (
    <div className="group flex flex-col justify-between rounded-[26px] border-[1.5px] border-[#E6DFFA] hover:border-[#6D28D9] bg-white overflow-hidden transform-gpu [backface-visibility:hidden] shadow-[0_12px_34px_-16px_rgba(64,51,185,0.16)] hover:shadow-[0_22px_48px_-14px_rgba(109,40,217,0.3)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 h-full">
      {/* Top Preview Image with Category Pill, Live Button & Curved Wave Bottom */}
      <div className="relative isolate aspect-[16/10] overflow-hidden bg-white transform-gpu [backface-visibility:hidden]">
        <Link to={`/portfolio/${project.slug}`} className="block w-full h-full overflow-hidden">
          <ProjectVisual project={project} />
        </Link>

        <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E5DFFA] text-[11px] font-bold text-[#14102B] shadow-sm transition-colors duration-300 group-hover:bg-[#6D28D9] group-hover:text-white group-hover:border-[#6D28D9]">
          <CatIcon className="w-3.5 h-3.5 text-[#6D28D9] group-hover:text-white transition-colors duration-300" />
          {project.category}
        </span>

        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} live link`}
            className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-xl bg-white/95 border border-[#E5DFFA] text-[#14102B] hover:bg-[#6D28D9] hover:text-white hover:border-[#6D28D9] flex items-center justify-center shadow-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}

        {/* Flowing White + Purple Wave Mask Transition (extends past edges to avoid 1px subpixel seam) */}
        <svg
          viewBox="0 0 400 40"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          className="pointer-events-none absolute -bottom-[2px] -left-[2px] w-[calc(100%+4px)] h-9 z-10 transform-gpu"
        >
          <defs>
            <linearGradient id={`wave-glow-${project._id || project.slug}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#6D28D9" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path
            d="M-2,26 C85,4 165,32 255,18 C320,8 365,12 402,22 L402,44 L-2,44 Z"
            fill="#FFFFFF"
          />
          <path
            d="M-2,26 C85,4 165,32 255,18 C320,8 365,12 402,22"
            fill="none"
            stroke={`url(#wave-glow-${project._id || project.slug})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-white z-20" />
      </div>

      {/* Card Body */}
      <div className="px-5 pt-2 pb-5 sm:px-6 sm:pb-6 flex flex-col flex-1 justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 border-l-[3px] border-[#6D28D9] pl-3">
            {project.clientName && (
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#6D28D9] truncate mb-0.5">
                {project.clientName}
              </p>
            )}
            <Link to={`/portfolio/${project.slug}`}>
              <h3 className="text-[17px] sm:text-[18px] font-extrabold text-[#14102B] leading-snug line-clamp-2 group-hover:text-[#5B21B6] transition-colors">
                {project.title}
              </h3>
            </Link>
          </div>

          <Link
            to={`/portfolio/${project.slug}`}
            aria-label={`View ${project.title}`}
            className="w-10 h-10 rounded-full bg-[#F3EFFF] text-[#6D28D9] group-hover:bg-gradient-to-r group-hover:from-[#6D28D9] group-hover:to-[#6254E8] group-hover:text-white group-hover:shadow-[0_8px_20px_-4px_rgba(109,40,217,0.45)] flex items-center justify-center shrink-0 transition-all duration-300"
          >
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {project.servicesProvided?.length > 0 && (
          <div className="mt-4 pt-3 flex flex-wrap gap-2">
            {project.servicesProvided.slice(0, 2).map((svc, idx) => {
              const TagIcon = idx === 0 ? CatIcon : Globe;
              return (
                <span
                  key={svc}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6F3FF] border border-[#E6DFFF] text-[11px] font-semibold text-[#3B3363]"
                >
                  <TagIcon className="w-3 h-3 text-[#6D28D9]" />
                  {svc}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function getServiceChipIcon(label = "") {
  const l = label.toLowerCase();
  if (l.includes("social")) return Share2;
  if (l.includes("video") || l.includes("reel")) return Film;
  if (l.includes("graphic") || l.includes("design") || l.includes("brand") || l.includes("logo")) return Palette;
  if (l.includes("app")) return Smartphone;
  if (l.includes("seo")) return Search;
  if (l.includes("ads") || l.includes("meta")) return Megaphone;
  if (l.includes("marketing")) return TrendingUp;
  if (l.includes("web")) return Globe;
  return Sparkles;
}

export function ClientCard({ client }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group relative flex flex-col justify-between rounded-[26px] border-[1.5px] border-[#E6DFFA] hover:border-[#6D28D9] bg-white overflow-hidden shadow-[0_12px_34px_-16px_rgba(98,84,232,0.16)] hover:shadow-[0_22px_48px_-14px_rgba(109,40,217,0.3)] transition-all duration-300 hover:-translate-y-1.5 h-full p-6 sm:p-7">
      {/* Subtle Top-Right Decorative Lavender Wave */}
      <svg
        viewBox="0 0 220 120"
        className="pointer-events-none absolute top-0 right-0 w-44 h-28 z-0 opacity-90"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`client-wave-${client._id || client.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3EEFF" />
            <stop offset="100%" stopColor="#E4DAFF" />
          </linearGradient>
        </defs>
        <path
          d="M28,0 C76,42 135,14 220,76 L220,0 Z"
          fill={`url(#client-wave-${client._id || client.slug})`}
        />
        <path
          d="M95,0 C138,32 178,12 220,44 L220,0 Z"
          fill="#EDE5FF"
          opacity="0.7"
        />
      </svg>

      {/* Top Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center gap-3.5">
          <Link
            to={`/clients/${client.slug}`}
            className="w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center overflow-hidden shadow-[0_10px_24px_-6px_rgba(109,40,217,0.35)] group-hover:scale-105 transition-transform duration-300 bg-white"
          >
            {client.logo && !imgFailed ? (
              <div className="w-full h-full bg-white border-[1.4px] border-[#D8CEFC] rounded-2xl p-1.5 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#6254E8] to-[#5B21B6] flex items-center justify-center text-white font-extrabold text-lg tracking-tight">
                {client.name?.slice(0, 2).toUpperCase()}
              </div>
            )}
          </Link>

          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F2ECFF]/95 border border-[#E2D6FF] text-[11.5px] font-bold text-[#5B21B6] truncate max-w-[205px]">
            {client.category}
          </span>
        </div>

        <Link to={`/clients/${client.slug}`} className="block mt-5">
          <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#14102B] group-hover:text-[#5B21B6] transition-colors truncate">
            {client.name}
          </h3>
        </Link>

        <p className="mt-2 text-[13px] sm:text-sm text-[#4A4668] line-clamp-2 leading-relaxed min-h-[44px]">
          {client.shortDescription || "Trusted digital brand partner of TS Advertising."}
        </p>

        {client.serviceLabels?.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-[#F2EEFE] flex flex-wrap gap-2">
            {client.serviceLabels.slice(0, 2).map((lbl) => {
              const ChipIcon = getServiceChipIcon(lbl);
              return (
                <span
                  key={lbl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F4FF] border border-[#E5DFFA] text-[11px] font-bold text-[#1E1B3A]"
                >
                  <ChipIcon className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                  <span className="leading-tight">{lbl}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Action Row */}
      <div className="relative z-10 mt-5 pt-4 border-t border-[#F2EEFE] flex items-center justify-between gap-2">
        <Link
          to={`/clients/${client.slug}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-xs sm:text-[13px] font-bold shadow-[0_10px_22px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <div className="flex items-center gap-2">
          {client.websiteUrl && (
            <a
              href={client.websiteUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${client.name} website`}
              className="w-9 h-9 rounded-xl bg-white border border-[#DCD2FF] text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white hover:border-[#6D28D9] flex items-center justify-center shadow-xs transition"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {client.socialLinks?.instagram && (
            <a
              href={client.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`${client.name} Instagram`}
              className="w-9 h-9 rounded-xl bg-white border border-[#DCD2FF] text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white hover:border-[#6D28D9] flex items-center justify-center shadow-xs transition"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function TestimonialCard({ testimonial }) {
  const rating = testimonial.rating || 5;
  return (
    <div className="group relative rounded-[26px] border-[1.5px] border-[#E6DFFA] hover:border-[#6D28D9] bg-white p-6 sm:p-7 shadow-[0_12px_34px_-16px_rgba(98,84,232,0.16)] hover:shadow-[0_22px_48px_-14px_rgba(109,40,217,0.3)] hover:-translate-y-1.5 flex flex-col justify-between h-full transition-all duration-300 overflow-hidden">
      {/* Subtle Top-Right Lavender Wave */}
      <svg
        viewBox="0 0 200 100"
        className="pointer-events-none absolute top-0 right-0 w-40 h-24 z-0 opacity-90"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#F3EEFF" />
      </svg>

      {/* Subtle Quote Watermark */}
      <Quote className="pointer-events-none absolute top-5 right-5 w-8 h-8 text-[#E4DAFF] z-0" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A]">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            ))}
            <span className="ml-1 text-[11px] font-extrabold text-[#B45309]">
              {rating}.0
            </span>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4EFFF] text-[10.5px] font-bold text-[#5B21B6]">
            <CheckCircle2 className="w-3 h-3 text-[#6D28D9]" />
            Verified Client
          </span>
        </div>

        <div className="border-l-[3px] border-[#6D28D9] pl-3.5">
          <p className="text-[#14102B] text-[15px] sm:text-base font-medium leading-relaxed">
            “{testimonial.content}”
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[#F2EEFE] flex items-center gap-3.5">
        {testimonial.avatarOrLogo ? (
          <img
            src={testimonial.avatarOrLogo}
            alt={testimonial.clientName}
            loading="lazy"
            className="w-12 h-12 rounded-2xl object-cover border-[1.4px] border-[#D8CEFC] shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#6254E8] to-[#5B21B6] text-white font-extrabold flex items-center justify-center text-sm shadow-[0_8px_18px_-6px_rgba(109,40,217,0.45)] shrink-0">
            {testimonial.clientName?.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-extrabold text-sm sm:text-[15px] text-[#14102B] truncate">
            {testimonial.clientName}
          </p>
          <p className="text-xs font-semibold text-[#6D28D9] truncate mt-0.5">
            {[testimonial.designation, testimonial.companyName].filter(Boolean).join(" • ") ||
              "TS Advertising Client"}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BlogCard({ blog }) {
  const dateLabel = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <Link
      to={`/blog/${blog.slug}`}
      className="group flex flex-col rounded-3xl border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] bg-white overflow-hidden shadow-[0_12px_32px_-16px_rgba(98,84,232,0.18)] hover:shadow-[0_20px_42px_-14px_rgba(98,84,232,0.28)] transition-all duration-300 hover:-translate-y-1 h-full"
    >
      <div className="aspect-[16/9] bg-gradient-to-br from-[#F5F3FF] to-[#E9E5FF] overflow-hidden border-b border-[#DCD2FF]">
        {blog.featuredImage ? (
          <img
            src={blog.featuredImage}
            alt={blog.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#6254E8] font-bold text-sm px-6 text-center">
            TS Advertising Insights • {blog.category}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#706B8E] mb-3">
            <span className="px-2.5 py-1 rounded-full bg-[#F5F3FF] border border-[#DCD2FF] text-[#4033B9] font-semibold">
              {blog.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#6254E8]" /> {dateLabel}
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#1E1B3A] group-hover:text-[#6254E8] transition-colors line-clamp-2">
            {blog.title}
          </h3>
          <p className="mt-2 text-sm text-[#4A4668] line-clamp-2 leading-relaxed">{blog.excerpt}</p>
        </div>
        <div className="mt-5 pt-4 border-t border-[#EAE5FA] flex items-center justify-between text-sm font-semibold text-[#6254E8]">
          <span>Read Article</span>
          <span className="text-xs text-[#706B8E] font-medium">{blog.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
