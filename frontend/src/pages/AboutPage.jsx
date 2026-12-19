import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Eye,
  Compass,
  ArrowRight,
  Sparkles,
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

const cleanText = (text = "", fallback = "") => {
  const cleaned = String(text || "").replace(/^\[Editable Placeholder\]\s*/i, "").trim();
  return cleaned || fallback;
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
    "Uniting creative branding and modern engineering under one roof for growing businesses."
  );
  const missionText = cleanText(
    settings?.mission,
    "Empower brands with cohesive design, reliable technology, and transparent growth."
  );
  const visionText = cleanText(
    settings?.vision,
    "Become a trusted long-term digital growth partner for ambitious businesses."
  );

  return (
    <>
      <SeoHead
        pageKey="about"
        title="About Us | TS Advertising"
        description="Learn about TS Advertising—our mission, vision, values, and multidisciplinary team."
        canonicalPath="/about"
      />

      {/* Centered Translucent Purple-Tinted Hero with Crisp Studio Backdrop */}
      <section className="relative overflow-hidden border-b border-[#DCD2FF] py-20 sm:py-24 lg:py-28 bg-[#4033B9]">
        {/* Crisp Background Studio Image (clearly visible, no blur) */}
        <motion.img
          src={aboutHeroBg}
          alt="TS Advertising creative digital studio"
          initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Transparent Royal-Purple Brand Tint (keeps photo details vivid) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(64, 51, 185, 0.64) 0%, rgba(98, 84, 232, 0.48) 50%, rgba(75, 57, 207, 0.62) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(44, 31, 148, 0.42) 0%, rgba(44, 31, 148, 0.14) 68%, transparent 100%)",
          }}
        />

        {/* Subtle Floating Geometric Ring Accents */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full border border-white/15 bg-white/[0.04]"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full border border-white/15 bg-white/[0.04]"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/18 backdrop-blur-md border border-white/35 shadow-[0_10px_24px_-10px_rgba(20,10,70,0.4)] mb-7"
          >
            <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0">
              <img
                src={badgeLogo}
                alt="TS Advertising emblem"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              About TS Advertising
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#E9E5FF]" />
          </motion.div>

          <h1 className="about-hero-heading text-white drop-shadow-[0_6px_26px_rgba(18,8,58,0.42)]">
            <span className="block">
              {["Creative", "Craft", "Meets"].map((word, idx) => (
                <motion.span
                  key={word}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 28, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.26em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </span>

            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 30, filter: "blur(10px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mt-1.5 relative pb-3"
            >
              <span className="about-hero-accent inline-block pr-1.5">
                Smart Technology
              </span>
              <svg
                viewBox="0 0 320 18"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[92%] sm:w-full h-3.5 pointer-events-none"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="about-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E9E5FF" />
                    <stop offset="55%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#C4B5FD" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M4 12C90 3 224 3 316 10"
                  stroke="url(#about-swoosh-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.58, ease: "easeOut" }}
                />
              </svg>
            </motion.span>
          </h1>

          <motion.p
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, delay: 0.5, ease: "easeOut" }}
            className="about-hero-subtitle mt-6 font-medium text-[#F5F3FF] max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(20,10,60,0.35)]"
          >
            {settings?.tagline || "We Build Brands. We Create Digital Experiences."}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.62 }}
            className="mt-8 grid grid-cols-2 sm:inline-flex items-center justify-center gap-3.5 max-w-[390px] sm:max-w-none mx-auto"
          >
            <Link
              to="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-8 py-4 rounded-full bg-white text-[#4033B9] text-sm sm:text-base font-bold shadow-[0_14px_30px_-8px_rgba(20,10,70,0.45)] hover:bg-[#F5F3FF] transition whitespace-nowrap"
            >
              Start a Project <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-5 sm:px-8 py-4 rounded-full bg-white/16 backdrop-blur-md border-[1.5px] border-white/55 text-white text-sm sm:text-base font-bold hover:bg-white/25 hover:border-white transition whitespace-nowrap"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Story, Mission & Vision Trio */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Compass, title: "Our Story", text: storyText },
            { icon: Target, title: "Our Mission", text: missionText },
            { icon: Eye, title: "Our Vision", text: visionText },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              className="rounded-[26px] p-7 bg-white border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] shadow-[0_12px_30px_-16px_rgba(64,51,185,0.14)] transition"
            >
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 bg-[#F3EFFF] border border-[#D8CEFC] text-[#6254E8]">
                <item.icon className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-[#1A1446]">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A4668]">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values + Team/Disciplines */}
      <section className="py-12 sm:py-16 bg-[#F7F5FF] border-t border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
          <div>
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-2">
                Core Values
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1446]">
                How We Build Every Project
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {(settings?.values || []).map((val, idx) => {
                const IconComp = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <motion.div
                    key={val.title || idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="rounded-2xl bg-white border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] p-6 shadow-[0_10px_28px_-16px_rgba(64,51,185,0.14)] transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#D8CEFC] text-[#6254E8] flex items-center justify-center mb-3.5">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#1A1446]">{val.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A4668] line-clamp-2 leading-relaxed">
                      {val.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-2">
                Our Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1446]">
                {team.length > 0 ? "Meet Our Team" : "Multidisciplinary Agency Teams"}
              </h2>
            </div>

            <TeamGrid team={team} loading={loadingTeam} />
          </div>
        </div>
      </section>
    </>
  );
}
