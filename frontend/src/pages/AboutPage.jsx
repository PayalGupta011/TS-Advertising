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

      {/* Compact Split Hero */}
      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-12 sm:py-16 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> About TS Advertising
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1446] leading-[1.1] tracking-tight">
              Creative Craft Meets{" "}
              <span className="relative inline-block text-[#6254E8]">
                Smart Technology
                <svg viewBox="0 0 280 12" className="w-full h-2.5 -mt-0.5 text-[#6254E8]" fill="none" preserveAspectRatio="none">
                  <path d="M4 9C78 3 190 2 276 7" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#4A4668] max-w-xl leading-relaxed">
              Full-service digital marketing, creative studio, and IT solutions built to help brands stand out and scale online.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full ts-gradient-primary text-white text-sm font-semibold ts-glow hover:opacity-95 transition"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-[#1A1446] text-sm font-semibold hover:border-[#6254E8] transition"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[28px] bg-white border-[1.5px] border-[#C8BDFB] p-6 shadow-[0_18px_46px_-16px_rgba(64,51,185,0.16)] flex items-center gap-5">
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={prefersReducedMotion ? undefined : { duration: 36, ease: "linear", repeat: Infinity }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#8E82F2]"
                />
                <img
                  src={badgeLogo}
                  alt="TS Advertising official emblem"
                  className="w-22 h-22 rounded-full object-contain border border-[#C8BDFB] bg-white p-1"
                />
              </div>
              <div>
                <p className="text-base font-extrabold text-[#1A1446]">TS Advertising</p>
                <p className="text-xs font-semibold text-[#6254E8] mt-0.5">
                  {settings?.tagline || "We Build Brands. We Create Digital Experiences."}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Creative", "Tech", "Growth"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#F5F2FF] border border-[#D8CEFC] text-[11px] font-bold text-[#4033B9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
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
