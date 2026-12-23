import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Eye,
  Compass,
  ArrowRight,
  ArrowUpRight,
  Palette,
  Code2,
  Handshake,
  Layers,
} from "lucide-react";
import badgeLogo from "../assets/ts-logo-badge.png";
import aboutHeroBg from "../assets/about-hero-bg.jpg";
import { useSite } from "../context/SiteContext";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import TeamGrid from "../components/common/TeamGrid";

const VALUE_ICONS = [Palette, Code2, Handshake, Layers];

const DEFAULT_VALUES = [
  { title: "Design Precision", description: "Clean visuals built to stand out." },
  { title: "Modern Tech", description: "Fast, scalable web & app code." },
  { title: "Full Transparency", description: "Clear timelines and honest reporting." },
  { title: "Growth Focus", description: "Every detail built to convert." },
];

const cleanText = (text = "", fallback = "") => {
  const cleaned = String(text || "").replace(/^\[Editable Placeholder\]\s*/i, "").trim();
  if (!cleaned || /from the admin dashboard/i.test(cleaned)) {
    return fallback;
  }
  return cleaned;
};

export default function AboutPage() {
  const { settings } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [team, setTeam] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get("/team?limit=12")
      .then((res) => {
        if (active) setTeam(res.data.data || []);
      })
      .catch(() => {
        if (active) setTeam([]);
      })
      .finally(() => {
        if (active) setLoadingTeam(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const storyText = cleanText(
    settings?.aboutStory,
    "Creative branding, modern tech, and growth marketing united under one roof."
  );
  const missionText = cleanText(
    settings?.mission,
    "Build standout brands through smart design, code, and transparent strategy."
  );
  const visionText = cleanText(
    settings?.vision,
    "Be the trusted long-term digital partner for ambitious growing businesses."
  );

  return (
    <>
      <SeoHead
        pageKey="about"
        title="About Us | TS Advertising"
        description="Learn about TS Advertising—our mission, vision, values, and multidisciplinary team."
        canonicalPath="/about"
      />

      {/* Split Editorial Studio Hero */}
      <section className="relative overflow-hidden border-b border-[#E8E5F8] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F6F3FF] py-12 sm:py-16 lg:py-18">
        {/* Subtle ambient tint (light & airy) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: "radial-gradient(#C4B5FD 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-28 -right-24 w-[360px] h-[360px] rounded-full bg-[#EDE9FE]/50 blur-3xl" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F1FF] border border-[#E4DBFE] mb-6"
              >
                <span className="w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0">
                  <img
                    src={badgeLogo}
                    alt="TS Advertising emblem"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4033B9]">
                  About TS Advertising
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-[34px] sm:text-[46px] lg:text-[50px] xl:text-[54px] font-extrabold text-[#120D2D] leading-[1.1] tracking-[-0.03em]"
              >
                Creative Craft Meets <br className="hidden sm:block" />
                <span className="relative inline-block pb-2.5 pr-1 mt-0.5">
                  <span className="font-hero-accent font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Smart Technology
                  </span>
                  <svg
                    viewBox="0 0 320 16"
                    className="absolute left-0 bottom-0 w-full h-3 pointer-events-none"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="about-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D28D9" />
                        <stop offset="70%" stopColor="#6254E8" />
                        <stop offset="100%" stopColor="#C4B5FD" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 12C84 3 200 2 316 10"
                      stroke="url(#about-swoosh-grad)"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="mt-5 text-[15px] sm:text-[16.5px] font-medium text-[#3A355E] leading-relaxed border-l-[3px] border-[#6254E8] pl-4 max-w-lg"
              >
                {settings?.tagline || "We Build Brands. We Create Digital Experiences."}
              </motion.p>

              {/* 3 Clean Low-Shadow Pillar Chips */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.26 }}
                className="mt-6 flex flex-wrap items-center gap-2"
              >
                {[
                  { icon: Palette, label: "Brand Strategy" },
                  { icon: Code2, label: "Web & App Tech" },
                  { icon: Layers, label: "Digital Growth" },
                ].map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <span
                      key={pillar.label}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E5DFFA] text-xs font-bold text-[#1E1B3A]"
                    >
                      <IconComp className="w-3.5 h-3.5 text-[#6D28D9]" />
                      {pillar.label}
                    </span>
                  );
                })}
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.34 }}
                className="mt-8 grid grid-cols-2 sm:inline-flex items-center gap-3 max-w-[400px] sm:max-w-none"
              >
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-sm font-bold shadow-[0_8px_20px_-10px_rgba(98,84,232,0.5)] hover:opacity-95 transition whitespace-nowrap"
                >
                  Start a Project <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-3.5 rounded-full bg-white border border-[#D8CEFC] text-[#14102B] text-sm font-bold hover:border-[#6D28D9] hover:text-[#6D28D9] transition whitespace-nowrap"
                >
                  Explore Services
                </Link>
              </motion.div>
            </div>

            {/* Right Clean Minimal Studio Showcase */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative mx-auto w-full max-w-[560px] lg:max-w-none"
            >
              {/* Subtle Offset Thin Outline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-3 -right-3 top-3 left-3 rounded-[28px] border border-[#DDD4FE] bg-[#F5F1FF]/45"
              />

              {/* Clean Crisp Photo Frame (Minimal Shadow, Zero Clutter) */}
              <div className="group relative z-10 rounded-[28px] p-2 bg-white border border-[#E5DFFA] shadow-[0_12px_32px_-20px_rgba(64,51,185,0.2)]">
                <div className="relative rounded-[22px] overflow-hidden bg-[#F5F3FF] aspect-[16/10.5]">
                  <img
                    src={aboutHeroBg}
                    alt="TS Advertising creative digital studio"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story, Mission & Vision — Sleek Minimal Architectural Trio */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-9 sm:mb-11"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6254E8] mb-2.5">
              <span className="w-6 h-[1.5px] bg-[#6D28D9]" />
              Who We Are
              <span className="w-6 h-[1.5px] bg-[#6D28D9]" />
            </span>
            <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold text-[#14102B] leading-tight tracking-[-0.015em]">
              Our{" "}
              <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                Story, Mission &amp; Vision
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
            className="rounded-[28px] bg-white border-[1.5px] border-[#E4DBFE] shadow-[0_20px_52px_-24px_rgba(64,51,185,0.22)] overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ECE6FE]"
          >
            {[
              { num: "01", icon: Compass, title: "Our Story", text: storyText },
              { num: "02", icon: Target, title: "Our Mission", text: missionText },
              { num: "03", icon: Eye, title: "Our Vision", text: visionText },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative p-7 sm:p-8 lg:p-9 bg-white hover:bg-[#FAF8FF] transition-colors duration-300"
                >
                  {/* Sleek top sweep highlight on hover */}
                  <span className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#A78BFA] transition-all duration-400" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-[#F3EFFF] border border-[#E2D6FF] group-hover:bg-gradient-to-br group-hover:from-[#7C3AED] group-hover:to-[#5B21B6] group-hover:border-transparent text-[#6254E8] group-hover:text-white flex items-center justify-center shadow-xs transition-all duration-300">
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-xs font-extrabold tracking-[0.2em] text-[#B8ADEA] group-hover:text-[#6D28D9] transition-colors">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#14102B] group-hover:text-[#5B21B6] tracking-tight transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4668] line-clamp-3">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Core Values + Studio Teams */}
      <section className="py-14 sm:py-18 bg-[#F7F5FF]/80 border-t border-[#E8E5F8]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12 space-y-14 sm:space-y-16">
          {/* Core Values — Editorial Split + Open Hairline Rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6254E8] mb-3">
                <span className="w-6 h-[1.5px] bg-[#6D28D9]" />
                Core Values
              </span>
              <h2 className="font-editorial text-[32px] sm:text-[40px] lg:text-[42px] font-bold text-[#14102B] leading-[1.12] tracking-[-0.015em]">
                How We Build{" "}
                <span className="block italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent pb-1">
                  Every Project
                </span>
              </h2>
              <p className="mt-3.5 text-sm sm:text-[15px] text-[#4A4668] leading-relaxed max-w-sm">
                Four simple principles guiding every design, build, and campaign we deliver.
              </p>
              <Link
                to="/get-a-quote"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-[1.5px] border-[#D5C9FC] hover:border-[#6D28D9] text-sm font-bold text-[#14102B] hover:text-[#6D28D9] shadow-[0_8px_22px_-12px_rgba(98,84,232,0.25)] transition"
              >
                Work With Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 border-t border-[#DCD2FE] divide-y divide-[#DCD2FE]"
            >
              {(settings?.values?.length > 0 ? settings.values : DEFAULT_VALUES).map((val, idx) => {
                const IconComp = VALUE_ICONS[idx % VALUE_ICONS.length];
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <div
                    key={val.title || idx}
                    className="group flex items-center justify-between gap-4 sm:gap-6 py-5 sm:py-6 px-2 sm:px-3 hover:bg-white/75 rounded-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <span className="text-xs font-extrabold tracking-[0.18em] text-[#9E92D6] group-hover:text-[#6D28D9] transition-colors w-6 shrink-0">
                        {num}
                      </span>

                      <div className="w-11 h-11 rounded-full bg-white border border-[#DCD2FE] group-hover:bg-gradient-to-br group-hover:from-[#7C3AED] group-hover:to-[#5B21B6] group-hover:border-transparent text-[#6254E8] group-hover:text-white flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(98,84,232,0.25)] shrink-0 transition-all duration-300">
                        <IconComp className="w-4.5 h-4.5" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#14102B] group-hover:text-[#5B21B6] group-hover:translate-x-1 transition-all duration-300">
                          {val.title}
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#4A4668] line-clamp-1">
                          {val.description}
                        </p>
                      </div>
                    </div>

                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-[#B3A7E3] group-hover:text-[#6D28D9] group-hover:bg-[#EFEAFF] shrink-0 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Studio Teams */}
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="text-center mb-8 sm:mb-9"
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6254E8] mb-2">
                <span className="w-6 h-[1.5px] bg-[#6D28D9]" />
                Our Studio
                <span className="w-6 h-[1.5px] bg-[#6D28D9]" />
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#14102B] leading-tight tracking-[-0.03em]">
                Meet Our{" "}
                <span className="font-hero-accent font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                  Creative Team
                </span>
              </h2>
            </motion.div>

            <TeamGrid team={team} loading={loadingTeam} />
          </div>
        </div>
      </section>
    </>
  );
}
