import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Layers,
  MousePointerClick,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

const PILLAR_META = [
  {
    icon: Layers,
    tag: "Unified Team",
    highlights: [
      "Design, marketing & code in sync",
      "Consistent brand voice everywhere",
      "Faster campaign-to-web launches",
    ],
  },
  {
    icon: MousePointerClick,
    tag: "Growth UX",
    highlights: [
      "Clear conversion & lead funnels",
      "Mobile-first speed optimization",
      "Quote, form & WhatsApp capture",
    ],
  },
  {
    icon: Sparkles,
    tag: "Bespoke Craft",
    highlights: [
      "Original brand identity systems",
      "Custom scalable MERN builds",
      "Audience-specific ad roadmaps",
    ],
  },
  {
    icon: ShieldCheck,
    tag: "Full Control",
    highlights: [
      "Clear milestone communication",
      "Dedicated Admin CMS dashboard",
      "Long-term technical support",
    ],
  },
];

function FlipCard({ item, index, prefersReducedMotion }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const meta = PILLAR_META[index % PILLAR_META.length];
  const IconComp = meta.icon;
  const num = `0${index + 1}`;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: "easeOut" }}
      className="h-[310px] [perspective:1200px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        className="relative w-full h-full cursor-pointer"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className="absolute inset-0 rounded-[28px] bg-white border-[1.5px] border-[#C8BDFB] p-7 flex flex-col justify-between overflow-hidden shadow-[0_14px_34px_-16px_rgba(64,51,185,0.18)]"
        >
          {/* Decorative soft lavender corner accent */}
          <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#EDE7FF] to-transparent opacity-80" />

          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#F3EFFF] border border-[#E2D9FF] text-[#6254E8] flex items-center justify-center">
                <IconComp className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#E8E5F8] text-xs font-extrabold text-[#4033B9]">
                {num}
              </span>
            </div>

            <h3 className="text-lg sm:text-[19px] font-extrabold text-[#1A1446] leading-snug">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#4A4668] leading-relaxed line-clamp-4">
              {item.description}
            </p>
          </div>

          <div className="relative pt-3 border-t border-[#F2EFFB] flex items-center justify-between text-xs font-bold text-[#6254E8]">
            <span>{meta.tag}</span>
            <span className="inline-flex items-center gap-1.5 text-[#706B8E]">
              <RefreshCw className="w-3.5 h-3.5 text-[#6254E8]" /> Flip card
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 rounded-[28px] ts-gradient-primary p-7 text-white flex flex-col justify-between overflow-hidden shadow-[0_18px_40px_-14px_rgba(98,84,232,0.45)]"
        >
          {/* Subtle light highlight */}
          <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/12 blur-xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-white/18 text-white text-[11px] font-bold uppercase tracking-wider">
                TS Advantage
              </span>
              <span className="text-2xl font-extrabold text-white/35">{num}</span>
            </div>

            <h3 className="text-lg font-extrabold text-white leading-snug mb-3.5">
              {item.title}
            </h3>

            <ul className="space-y-2.5">
              {meta.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F5F3FF]">
                  <CheckCircle2 className="w-4 h-4 text-[#E9E5FF] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative pt-2">
            <Link
              to="/get-a-quote"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#4033B9] text-xs font-bold shadow-xs hover:bg-[#F5F3FF] transition"
            >
              Start Your Project <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WhyChooseFlipCards({ items = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!items.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, idx) => (
        <FlipCard
          key={item.title || idx}
          item={item}
          index={idx}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
