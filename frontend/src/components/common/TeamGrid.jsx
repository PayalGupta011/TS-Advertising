import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Plus,
  Crown,
  Code2,
  Palette,
  Megaphone,
  Film,
  Share2,
  TrendingUp,
} from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { CardGridSkeleton } from "./StateViews";
import member1Img from "../../assets/team/member-1.jpg";
import member3Img from "../../assets/team/member-3.jpg";
import member4Img from "../../assets/team/member-4.jpg";

const DUMMY_TEAM = [
  {
    _id: "member-sanket",
    name: "Sanket Rahangdale",
    shortLabel: "Sanket",
    role: "Founder & Creative Director",
    bio: "Brand vision, strategy & creative leadership.",
    photo: member1Img,
    icon: Crown,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-chandu",
    name: "Chandu Bopche",
    shortLabel: "Chandu",
    role: "Full-Stack Developer",
    bio: "Web platforms, APIs & scalable tech.",
    photo: member3Img,
    icon: Code2,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-payal",
    name: "Payal Gupta",
    shortLabel: "Payal",
    role: "Growth & Client Strategy",
    bio: "Client success, growth planning & campaigns.",
    photo: member4Img,
    icon: TrendingUp,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-mohit-a",
    name: "Mohit Awasare",
    shortLabel: "Mohit A.",
    role: "UI/UX & Brand Designer",
    bio: "Clean visual identities & modern interfaces.",
    initials: "MA",
    accent: "from-[#EDE9FE] via-[#F5F2FF] to-[#DDD6FE]",
    icon: Palette,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-mohit-b",
    name: "Mohit Bhandarkar",
    shortLabel: "Mohit B.",
    role: "Digital Marketing Lead",
    bio: "Performance campaigns, SEO & lead funnels.",
    initials: "MB",
    accent: "from-[#E8E5FF] via-[#F3EEFF] to-[#D6CCFC]",
    icon: Megaphone,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-aman",
    name: "Aman Virurkar",
    shortLabel: "Aman",
    role: "Video Editor & Motion",
    bio: "Scroll-stopping reels, promos & brand films.",
    initials: "AV",
    accent: "from-[#F3EEFF] via-[#EAE2FF] to-[#D9CEFE]",
    icon: Film,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
  {
    _id: "member-mousam",
    name: "Mousam Bamhure",
    shortLabel: "Mousam",
    role: "Social Media Manager",
    bio: "Content calendars, storytelling & engagement.",
    initials: "MB",
    accent: "from-[#EFEAFF] via-[#F7F4FF] to-[#E0D6FE]",
    icon: Share2,
    socialLinks: {
      instagram: "https://www.instagram.com/tsadvertising.in/",
      linkedin: "https://www.linkedin.com/",
    },
  },
];

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || "TS").slice(0, 2).toUpperCase();
}

function RoleIcon({ member, className = "w-3.5 h-3.5 shrink-0" }) {
  const text = `${member.role || ""} ${member.department || ""}`.toLowerCase();
  if (member.icon) {
    const Icon = member.icon;
    return <Icon className={className} />;
  }
  if (text.includes("founder") || text.includes("director")) return <Crown className={className} />;
  if (text.includes("dev") || text.includes("tech") || text.includes("full-stack")) return <Code2 className={className} />;
  if (text.includes("video") || text.includes("motion") || text.includes("reel")) return <Film className={className} />;
  if (text.includes("social")) return <Share2 className={className} />;
  if (text.includes("marketing") || text.includes("ads") || text.includes("seo")) return <Megaphone className={className} />;
  if (text.includes("growth") || text.includes("strategy")) return <TrendingUp className={className} />;
  return <Palette className={className} />;
}

function getShortLabel(member, allMembers = []) {
  if (member.shortLabel) return member.shortLabel;
  const parts = String(member.name || "").trim().split(/\s+/).filter(Boolean);
  const first = parts[0] || "";
  const duplicateCount = allMembers.filter(
    (m) => String(m.name || "").trim().split(/\s+/)[0]?.toLowerCase() === first.toLowerCase()
  ).length;
  if (duplicateCount > 1 && parts[1]) {
    return `${first} ${parts[1][0].toUpperCase()}.`;
  }
  return first;
}

function MemberSocials({ member, compact = false }) {
  if (!member.socialLinks?.linkedin && !member.socialLinks?.instagram) return null;
  const sizeClass = compact ? "w-7 h-7" : "w-9 h-9";
  const iconClass = compact ? "w-3 h-3" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      {member.socialLinks?.linkedin && (
        <a
          href={member.socialLinks.linkedin}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`${member.name} LinkedIn`}
          className={`${sizeClass} rounded-full bg-[#F4EFFF] border border-[#E2D6FF] text-[#5B21B6] hover:bg-[#6D28D9] hover:border-[#6D28D9] hover:text-white flex items-center justify-center transition-colors`}
        >
          <FaLinkedinIn className={iconClass} />
        </a>
      )}
      {member.socialLinks?.instagram && (
        <a
          href={member.socialLinks.instagram}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`${member.name} Instagram`}
          className={`${sizeClass} rounded-full bg-[#F4EFFF] border border-[#E2D6FF] text-[#5B21B6] hover:bg-[#6D28D9] hover:border-[#6D28D9] hover:text-white flex items-center justify-center transition-colors`}
        >
          <FaInstagram className={iconClass} />
        </a>
      )}
    </div>
  );
}

function MemberAvatarBackdrop({ member, isActive = true, compact = false }) {
  const initials = member.initials || getInitials(member.name);
  const bgGradient = member.accent || "from-[#EFEAFF] via-[#F6F3FF] to-[#DDD6FE]";

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${bgGradient} flex flex-col items-center justify-center overflow-hidden ${
        compact ? "" : "pb-16"
      }`}
    >
      <div className="pointer-events-none absolute w-48 h-48 rounded-full border border-[#6D28D9]/12" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full border border-dashed border-[#6D28D9]/12" />

      <div
        className={`relative z-10 flex flex-col items-center transition-transform duration-500 ${
          compact ? "scale-95" : isActive ? "scale-105" : "scale-90"
        }`}
      >
        <div
          className={`rounded-full bg-white border border-[#DDD4FE] flex items-center justify-center shadow-[0_8px_22px_-12px_rgba(98,84,232,0.28)] transition-all duration-500 ${
            compact ? "w-14 h-14" : isActive ? "w-28 h-28" : "w-16 h-16"
          }`}
        >
          <span
            className={`font-extrabold bg-gradient-to-br from-[#6D28D9] via-[#6254E8] to-[#4033B9] bg-clip-text text-transparent tracking-[-0.03em] ${
              compact ? "text-lg" : isActive ? "text-4xl" : "text-xl"
            }`}
          >
            {initials}
          </span>
        </div>

        {!compact && (
          <span
            className={`mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#E2D6FF] text-[#5B21B6] font-bold transition-all duration-300 ${
              isActive ? "px-3.5 py-1.5 text-xs opacity-100" : "p-1.5 opacity-85"
            }`}
          >
            <RoleIcon member={member} className="w-3.5 h-3.5 shrink-0" />
            {isActive && <span>{member.name.split(" ")[0]}</span>}
          </span>
        )}
      </div>
    </div>
  );
}

export default function TeamGrid({ team = [], loading = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  if (loading) {
    return <CardGridSkeleton count={4} />;
  }

  const members = team.length > 0 ? team : DUMMY_TEAM;
  const useAccordion = members.length >= 2 && members.length <= 8;
  const safeActiveIdx = activeIdx < members.length ? activeIdx : 0;
  const activeGrow = members.length >= 6 ? 3.4 : 2.4;
  const hasOddLead = members.length % 2 === 1;

  return (
    <div>
      {/* Desktop: Smooth Expanding Accordion Studio Gallery */}
      {useAccordion && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="hidden lg:flex items-stretch gap-3 h-[430px] xl:h-[460px]"
        >
          {members.map((member, idx) => {
            const isActive = safeActiveIdx === idx;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={member._id || member.name}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                style={{ flexGrow: isActive ? activeGrow : 1 }}
                className={`group relative min-w-0 basis-0 rounded-[26px] overflow-hidden cursor-pointer border bg-[#F3EEFF] transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "border-[#7C3AED]/70 shadow-[0_14px_34px_-18px_rgba(98,84,232,0.3)]"
                    : "border-[#E4DBFE] hover:border-[#B6A5FA] shadow-[0_6px_18px_-14px_rgba(64,51,185,0.12)]"
                }`}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className={`w-full h-full object-cover object-[center_14%] transition-all duration-500 ${
                      isActive ? "scale-[1.01] saturate-105" : "scale-100 saturate-[0.82]"
                    }`}
                  />
                ) : (
                  <MemberAvatarBackdrop member={member} isActive={isActive} />
                )}

                <span
                  className={`pointer-events-none absolute top-3.5 left-3.5 px-2 py-0.5 rounded-full text-[10.5px] font-extrabold tracking-[0.12em] border transition-colors duration-300 ${
                    isActive
                      ? "bg-[#6D28D9] text-white border-[#6D28D9]"
                      : "bg-white/90 text-[#5B21B6] border-[#E4DBFE]"
                  }`}
                >
                  {num}
                </span>

                <div className="absolute inset-x-2.5 bottom-2.5">
                  {isActive ? (
                    <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#E6DFFA] px-4 py-3.5 flex items-center justify-between gap-3 shadow-[0_8px_22px_-12px_rgba(20,10,60,0.22)]">
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6D28D9] truncate">
                          {member.role}
                        </p>
                        <h3 className="text-lg xl:text-xl font-extrabold text-[#14102B] tracking-[-0.025em] leading-tight mt-0.5 truncate">
                          {member.name}
                        </h3>
                        {member.bio && (
                          <p className="text-xs font-medium text-[#5A5478] mt-1 line-clamp-1">
                            {member.bio}
                          </p>
                        )}
                      </div>
                      <MemberSocials member={member} />
                    </div>
                  ) : (
                    <div className="rounded-xl bg-white/92 backdrop-blur-md border border-[#E6DFFA] px-2.5 py-2 flex items-center justify-between gap-1.5">
                      <p className="text-[11px] font-extrabold text-[#14102B] truncate">
                        {getShortLabel(member, members)}
                      </p>
                      <span className="w-5 h-5 rounded-full bg-[#F3EEFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                        <Plus className="w-3 h-3" />
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Mobile & Tablet: Crisp Symmetrical 2-Column Showcase (No Giant Cards) */}
      <div
        className={`grid grid-cols-2 md:grid-cols-3 ${
          useAccordion ? "lg:hidden" : "lg:grid-cols-4"
        } gap-3 sm:gap-5`}
      >
        {members.map((member, idx) => {
          const isFeaturedMobileLead = hasOddLead && idx === 0;

          if (isFeaturedMobileLead) {
            return (
              <motion.article
                key={`grid-${member._id || member.name}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="col-span-2 md:col-span-3 lg:col-span-1 group rounded-[22px] bg-white border border-[#E4DBFE] p-2.5 sm:p-3 flex items-center gap-3.5 sm:gap-5 shadow-[0_6px_18px_-14px_rgba(64,51,185,0.16)]"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[18px] overflow-hidden bg-[#F3EEFF] shrink-0 border border-[#EAE2FE]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <MemberAvatarBackdrop member={member} compact />
                  )}
                </div>

                <div className="min-w-0 flex-1 pr-1">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[10px] font-extrabold uppercase tracking-wider text-[#6D28D9] mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-[16px] sm:text-lg font-extrabold text-[#14102B] leading-snug tracking-[-0.02em] truncate">
                    {member.name}
                  </h3>
                  {member.bio && (
                    <p className="text-[11.5px] sm:text-xs text-[#5A5478] line-clamp-2 mt-0.5 leading-snug">
                      {member.bio}
                    </p>
                  )}
                  <div className="mt-2">
                    <MemberSocials member={member} compact />
                  </div>
                </div>
              </motion.article>
            );
          }

          return (
            <motion.article
              key={`grid-${member._id || member.name}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="group rounded-[20px] sm:rounded-[24px] bg-white border border-[#E4DBFE] hover:border-[#7C3AED]/70 p-2 sm:p-2.5 flex flex-col justify-between shadow-[0_6px_18px_-14px_rgba(64,51,185,0.14)] transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[4/4.3] rounded-[15px] sm:rounded-[18px] overflow-hidden bg-[#F3EEFF]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <MemberAvatarBackdrop member={member} compact />
                  )}
                </div>

                <div className="px-1 pt-2.5 sm:pt-3">
                  <h3 className="text-[13.5px] sm:text-[15.5px] font-extrabold text-[#14102B] leading-snug tracking-[-0.015em] line-clamp-1">
                    {member.name}
                  </h3>
                  <p className="text-[10.5px] sm:text-xs font-bold text-[#6254E8] line-clamp-1 mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="px-1 pt-2 pb-0.5 flex items-center justify-between border-t border-[#F4F0FE] mt-2">
                <span className="text-[10px] font-bold tracking-wider text-[#A99FE0] uppercase">
                  Team
                </span>
                <MemberSocials member={member} compact />
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
