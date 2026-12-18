import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Layers,
  BarChart3,
} from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { CardGridSkeleton, ErrorBanner } from "../components/common/StateViews";

const CASE_STUDY_PILLARS = [
  { step: "01", icon: AlertTriangle, title: "Challenge", desc: "Spot conversion & brand gaps." },
  { step: "02", icon: Lightbulb, title: "Solution", desc: "Tailored UX & campaign plan." },
  { step: "03", icon: Layers, title: "Execution", desc: "Web, apps, reels & ads launch." },
  { step: "04", icon: BarChart3, title: "Results", desc: "Verified enquiries & growth." },
];

export default function CaseStudiesPage() {
  const prefersReducedMotion = useReducedMotion();
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/case-studies?limit=12")
      .then((res) => {
        if (active) setStudies(res.data.data || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        pageKey="case-studies"
        title="Case Studies | TS Advertising"
        description="Project case studies covering business challenges, solutions, and verified results."
        canonicalPath="/case-studies"
      />

      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-12 sm:py-16 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> Case Studies
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1446] tracking-tight leading-tight">
              Strategy, Execution &amp;{" "}
              <span className="relative inline-block text-[#6254E8]">
                Results
                <svg viewBox="0 0 180 12" className="w-full h-2.5 -mt-0.5 text-[#6254E8]" fill="none" preserveAspectRatio="none">
                  <path d="M4 9C52 3 122 2 176 7" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4668]">
              How we solve real brand and product challenges.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          {error && <ErrorBanner message={error} />}

          {loading ? (
            <CardGridSkeleton count={3} />
          ) : studies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {studies.map((cs, idx) => (
                <motion.div
                  key={cs._id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                >
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="group rounded-[26px] border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] bg-white overflow-hidden shadow-[0_12px_32px_-16px_rgba(64,51,185,0.16)] transition flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-gradient-to-br from-[#F5F3FF] to-[#E9E5FF] overflow-hidden border-b border-[#DCD2FF]">
                        {cs.coverImage ? (
                          <img src={cs.coverImage} alt={cs.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#6254E8]">
                            <BookOpen className="w-9 h-9" />
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        {(cs.client?.name || cs.clientName) && (
                          <p className="text-xs font-bold uppercase tracking-wider text-[#6254E8] mb-1">
                            {cs.client?.name || cs.clientName}
                          </p>
                        )}
                        <h2 className="text-lg font-extrabold text-[#1A1446] group-hover:text-[#6254E8]">
                          {cs.title}
                        </h2>
                        <p className="mt-1.5 text-sm text-[#4A4668] line-clamp-2">{cs.overview}</p>
                      </div>
                    </div>
                    <div className="px-6 pb-5 pt-3 border-t border-[#EAE5FA] flex items-center justify-between text-sm font-bold text-[#6254E8]">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CASE_STUDY_PILLARS.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="rounded-[24px] bg-[#FAF8FF] border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] p-6 shadow-[0_12px_30px_-16px_rgba(64,51,185,0.14)] transition"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#D8CEFC] text-[#6254E8] flex items-center justify-center">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-extrabold text-[#4033B9]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#1A1446]">{item.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4A4668]">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full ts-gradient-primary text-white text-sm font-semibold ts-glow hover:opacity-95 transition"
                >
                  Request a Strategy Walkthrough <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
