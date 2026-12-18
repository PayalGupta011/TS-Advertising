import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Megaphone,
  BarChart3,
  Target,
  Users,
} from "lucide-react";
import heroDevicesImg from "../../assets/hero-devices.png";

const ORBIT_BADGES = [
  {
    id: "meta-ads",
    label: "Meta Ads & Strategy",
    slug: "/services/meta-ads-paid-advertising",
    icon: Target,
    posClass: "left-[2%] bottom-[21%]",
    floatAmp: 8,
    duration: 3.6,
    delay: 0.1,
  },
  {
    id: "social-media",
    label: "Social Media",
    slug: "/services/social-media-management",
    icon: Users,
    posClass: "left-[8%] top-[30%]",
    floatAmp: 9,
    duration: 3.3,
    delay: 0.35,
  },
  {
    id: "web-dev",
    label: "Web Development",
    slug: "/services/website-development",
    icon: Code2,
    posClass: "left-[27%] top-[4%]",
    floatAmp: 8,
    duration: 3.8,
    delay: 0.15,
  },
  {
    id: "app-dev",
    label: "App Development",
    slug: "/services/app-development",
    icon: Smartphone,
    posClass: "right-[21%] top-[5%]",
    floatAmp: 9,
    duration: 3.5,
    delay: 0.45,
  },
  {
    id: "seo",
    label: "SEO & Growth",
    slug: "/services/seo",
    icon: BarChart3,
    posClass: "right-[4%] top-[31%]",
    floatAmp: 8,
    duration: 3.9,
    delay: 0.25,
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    slug: "/services/digital-marketing",
    icon: Megaphone,
    posClass: "right-[3%] bottom-[16%]",
    floatAmp: 9,
    duration: 3.4,
    delay: 0.5,
  },
];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

export default function HeroShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableContinuousMotion = isDesktop && !prefersReducedMotion;

  return (
    <div className="relative w-full max-w-[620px] ml-auto">
      {/* Desktop / Tablet Clean Orbital Composition */}
      <div className="hidden md:block relative w-full h-[430px] lg:h-[465px]">
        {/* Upper Circular Dashed Orbit (stops cleanly behind laptop, nothing peeks below) */}
        <div
          className="pointer-events-none absolute left-[51%] top-[54%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] lg:w-[395px] lg:h-[395px]"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 66%, transparent 76%)",
            maskImage: "linear-gradient(to bottom, #000 0%, #000 66%, transparent 76%)",
          }}
        >
          <svg viewBox="0 0 395 395" className="w-full h-full overflow-visible">
            <path
              d="M 39.9 288.5 A 182 182 0 1 1 355.1 288.5"
              fill="none"
              stroke="#B7A9F7"
              strokeWidth="1.6"
              strokeDasharray="4 7"
              strokeLinecap="round"
            />
          </svg>

          <motion.div
            className="absolute inset-0"
            animate={enableContinuousMotion ? { rotate: 360 } : { rotate: 0 }}
            transition={
              enableContinuousMotion
                ? { duration: 30, ease: "linear", repeat: Infinity }
                : { duration: 0 }
            }
            style={{ willChange: "transform" }}
          >
            {[
              { top: "3.9%", left: "50%" },
              { top: "27%", left: "89.9%" },
              { top: "73%", left: "89.9%" },
              { top: "96.1%", left: "50%" },
              { top: "73%", left: "10.1%" },
              { top: "27%", left: "10.1%" },
            ].map((dot, idx) => (
              <span
                key={idx}
                style={{ top: dot.top, left: dot.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#6254E8] shadow-[0_0_8px_rgba(98,84,232,0.55)]"
              />
            ))}
          </motion.div>
        </div>

        {/* Central Laptop & Smartphone Artwork with Soft Ground Shadow */}
        <div className="absolute left-[51%] bottom-[5%] -translate-x-1/2 w-[355px] lg:w-[405px] z-20 select-none pointer-events-none">
          <div className="absolute -bottom-3 left-[6%] right-[6%] h-7 rounded-[100%] bg-[#4033B9]/20 blur-md" />
          <div className="absolute -bottom-0.5 left-[11%] right-[11%] h-3 rounded-[100%] bg-[#1E1B3A]/15 blur-[5px]" />
          <img
            src={heroDevicesImg}
            alt="TS Advertising analytics dashboard on laptop and smartphone"
            className="relative w-full h-auto object-contain drop-shadow-[0_18px_28px_rgba(64,51,185,0.14)]"
          />
        </div>

        {/* 6 Clean Circular Floating Icon Medallions */}
        {ORBIT_BADGES.map((badge, index) => {
          const IconComp = badge.icon;
          return (
            <motion.div
              key={badge.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
              className={`absolute z-30 ${badge.posClass}`}
              style={{ willChange: "transform, opacity" }}
            >
              <motion.div
                animate={
                  enableContinuousMotion ? { y: [0, -badge.floatAmp, 0] } : { y: 0 }
                }
                transition={
                  enableContinuousMotion
                    ? {
                        duration: badge.duration,
                        delay: badge.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : { duration: 0 }
                }
                whileHover={{ scale: 1.08 }}
                style={{ willChange: "transform" }}
              >
                <Link
                  to={badge.slug}
                  aria-label={badge.label}
                  className="group relative w-14 h-14 lg:w-[62px] lg:h-[62px] rounded-full bg-white border border-[#ECE6FF] flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(98,84,232,0.24),0_4px_12px_-4px_rgba(30,27,58,0.06)] hover:border-[#6254E8] hover:shadow-[0_16px_36px_-6px_rgba(98,84,232,0.38)] transition-all duration-200"
                >
                  <IconComp className="w-6 h-6 text-[#6254E8] stroke-[2] group-hover:scale-110 transition-transform" />
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#1E1B3A] text-white text-[10px] font-semibold shadow-sm">
                    {badge.label}
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Responsive Layout */}
      <div className="md:hidden space-y-4">
        <div className="rounded-3xl bg-[#F5F3FF]/60 border border-[#E8E5F8] p-4 flex items-center justify-center">
          <img
            src={heroDevicesImg}
            alt="TS Advertising analytics dashboard on laptop and smartphone"
            className="w-full max-w-[300px] h-auto object-contain"
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {ORBIT_BADGES.map((badge) => {
            const IconComp = badge.icon;
            return (
              <Link
                key={badge.id}
                to={badge.slug}
                className="rounded-2xl bg-white border border-[#ECE8FB] p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-xs hover:border-[#6254E8]/50 transition"
              >
                <IconComp className="w-5 h-5 text-[#6254E8]" />
                <span className="text-[11px] font-bold text-[#1E1B3A] leading-tight">
                  {badge.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
