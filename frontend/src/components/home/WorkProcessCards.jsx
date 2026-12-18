import { motion, useReducedMotion } from "framer-motion";
import { Compass, PenTool, Rocket, TrendingUp } from "lucide-react";

const STEP_META = [
  {
    icon: Compass,
    deliverable: "Strategy & Roadmap",
  },
  {
    icon: PenTool,
    deliverable: "Brand & UI Prototype",
  },
  {
    icon: Rocket,
    deliverable: "Code & Campaign Launch",
  },
  {
    icon: TrendingUp,
    deliverable: "Analytics & Scaling",
  },
];

export default function WorkProcessCards({ steps = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!steps.length) return null;

  return (
    <div className="relative">
      {/* Subtle Horizontal Dashed Track Behind Cards (Desktop) */}
      <div className="pointer-events-none hidden lg:block absolute top-1/2 left-12 right-12 -translate-y-1/2 z-0">
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left", willChange: "transform, opacity" }}
          className="w-full border-t-2 border-dashed border-[#D8CEFC]"
        />
      </div>

      {/* 4 Process Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => {
          const meta = STEP_META[idx % STEP_META.length];
          const IconComp = meta.icon;
          const stepNum = step.step || `0${idx + 1}`;

          return (
            <motion.div
              key={stepNum + step.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -5,
                      transition: { type: "spring", stiffness: 280, damping: 22 },
                    }
              }
              style={{ willChange: "transform, opacity" }}
              className="group relative rounded-[26px] bg-white border-[1.5px] border-[#C8BDFB] p-7 shadow-[0_12px_32px_-16px_rgba(64,51,185,0.16)] hover:border-[#6254E8] hover:shadow-[0_22px_44px_-16px_rgba(98,84,232,0.26)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Soft ambient radial tint on hover */}
              <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#F1ECFF] opacity-0 group-hover:opacity-90 blur-xl transition-opacity duration-500" />

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#F3EFFF] border border-[#E4DDFB] text-[#6254E8] flex items-center justify-center transition-all duration-300 group-hover:bg-[#6254E8] group-hover:text-white group-hover:border-[#6254E8] group-hover:scale-105">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F6F4FF] border border-[#EAE5FA] text-[11px] font-bold tracking-wide text-[#5B4CE6] group-hover:bg-[#EFEAFF] transition-colors">
                    Step {stepNum}
                  </span>
                </div>

                <h3 className="text-[18px] font-extrabold text-[#1A1446] leading-snug group-hover:text-[#4033B9] transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4A4668] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="relative mt-6 pt-4 border-t border-[#F3F0FC] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6254E8]">{meta.deliverable}</span>
                <span className="w-2 h-2 rounded-full bg-[#D8CEFC] group-hover:bg-[#6254E8] group-hover:scale-125 transition-all duration-300" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
