import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Zap,
  Compass,
  Target,
  Rocket,
  Layers,
} from "lucide-react";
import api from "../services/api";
import { useSite } from "../context/SiteContext";
import SeoHead from "../components/common/SeoHead";
import { ServiceIcon, ProjectCard } from "../components/common/Cards";
import ServiceHeroVisual from "../components/services/ServiceHeroVisual";
import FaqAccordion from "../components/common/FaqAccordion";
import { ErrorBanner } from "../components/common/StateViews";

const splitTitleAccent = (title = "") => {
  const words = String(title || "").trim().split(/\s+/);
  if (words.length <= 1) return { lead: title, accent: "" };
  return {
    lead: words.slice(0, -1).join(" "),
    accent: words[words.length - 1],
  };
};

const STEP_ICONS = [Compass, Layers, Target, Rocket];

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { services } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [service, setService] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get(`/services/${slug}`)
      .then((res) => {
        const svc = res.data.data;
        if (!active) return null;
        setService(svc);
        setError("");
        return api.get(
          `/projects?limit=3&search=${encodeURIComponent((svc.title || "").split(" ")[0])}`
        );
      })
      .then((projRes) => {
        if (active && projRes) {
          setRelatedProjects(projRes.data.data || []);
        }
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
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-14 animate-pulse space-y-8">
        <div className="h-8 w-44 rounded-full bg-[#E9E5FF]" />
        <div className="h-14 w-2/3 rounded-2xl bg-[#F4EFFF]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 rounded-[24px] bg-[#FAF8FF] border border-[#E9E5FF]" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-6">
        <ErrorBanner message={error || "Service not found"} />
        <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-[#6254E8]">
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
      </div>
    );
  }

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 4);
  const { lead: titleLead, accent: titleAccent } = splitTitleAccent(service.title);

  return (
    <>
      <SeoHead
        title={service.seo?.title || `${service.title} | TS Advertising`}
        description={service.seo?.description || service.shortDescription}
        canonicalPath={`/services/${service.slug}`}
      />

      {/* Editorial Split Hero with Seamless Floating Service Artwork */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F5FF] via-white to-[#F7F5FF] py-12 sm:py-16 lg:py-20 border-b border-[#E4DDFB]">
        {/* Subtle Ambient Glow Orbs */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], x: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#6254E8]/10 blur-3xl"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 12, 0], x: [0, -10, 0] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-[#7C3AED]/10 blur-3xl"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#DCD2FF] text-xs font-bold uppercase tracking-wider text-[#4033B9] hover:border-[#6D28D9] hover:text-[#6D28D9] transition mb-7 shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <motion.div
              key={`hero-left-${service.slug}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6254E8] to-[#4033B9] text-white flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(98,84,232,0.45)]">
                  <ServiceIcon name={service.icon} className="w-6 h-6" />
                </div>
                <span className="px-4 py-1.5 rounded-full bg-white border border-[#DCD2FF] text-xs font-bold text-[#4033B9] shadow-xs">
                  {service.category}
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#14102B] leading-[1.1] tracking-[-0.02em]">
                {titleLead && (
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className="inline-block mr-[0.26em]"
                  >
                    {titleLead}
                  </motion.span>
                )}
                {titleAccent && (
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.14 }}
                    className="relative inline-block pb-2.5"
                  >
                    <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#4033B9] bg-clip-text text-transparent pr-1">
                      {titleAccent}
                    </span>
                    <svg
                      viewBox="0 0 220 14"
                      className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M3 10C62 3 152 3 217 8"
                        stroke="#6254E8"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
                      />
                    </svg>
                  </motion.span>
                )}
              </h1>

              <p className="mt-5 text-sm sm:text-base lg:text-[17px] text-[#4A4668] max-w-xl leading-relaxed border-l-[3px] border-[#6254E8] pl-4">
                {service.tagline || service.shortDescription}
              </p>

              {service.subServices?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.subServices.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DFD6FE] text-xs font-bold text-[#1E1B3A] shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6254E8] shrink-0" />
                      {sub}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 grid grid-cols-2 sm:inline-flex items-center gap-3 max-w-[380px] sm:max-w-none">
                <Link
                  to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#4033B9] text-white text-xs sm:text-sm font-bold shadow-[0_12px_26px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition whitespace-nowrap"
                >
                  Get a Quote <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-[#14102B] text-xs sm:text-sm font-bold hover:border-[#6254E8] hover:text-[#6254E8] transition whitespace-nowrap"
                >
                  Contact Team
                </Link>
              </div>
            </motion.div>

            <motion.div
              key={`hero-right-${service.slug}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <ServiceHeroVisual service={service} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits & Workflow Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14">
          {/* Why It Works / Key Benefits Cards */}
          {service.benefits?.length > 0 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="h-[1.5px] w-8 bg-[#6D28D9]/70" />
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6D28D9]">
                      Key Advantages
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#14102B]">
                    Why Choose Our{" "}
                    <span className="italic text-[#6D28D9]">{service.title}</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {service.benefits.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                    className="group relative rounded-[24px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F5F0FF] border-[1.5px] border-[#E4DDFB] hover:border-[#6D28D9] p-6 shadow-[0_12px_30px_-16px_rgba(98,84,232,0.16)] hover:shadow-[0_20px_40px_-14px_rgba(109,40,217,0.28)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    <svg
                      viewBox="0 0 180 90"
                      className="pointer-events-none absolute top-0 right-0 w-32 h-20 opacity-80"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path d="M35,0 C75,32 120,10 180,55 L180,0 Z" fill="#EFE8FF" />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(109,40,217,0.45)] group-hover:scale-105 transition-transform">
                        <Zap className="w-5 h-5" />
                      </div>
                      <span className="text-xl font-extrabold text-[#DDD6FE] group-hover:text-[#A78BFA] transition-colors">
                        0{i + 1}
                      </span>
                    </div>

                    <div className="relative z-10 border-l-[3px] border-[#6D28D9] pl-3">
                      <p className="text-sm font-extrabold text-[#14102B] leading-snug">{b}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Process Steps Cards */}
          {service.processSteps?.length > 0 && (
            <div className="rounded-[30px] bg-[#FAF8FF] border-[1.5px] border-[#DFD6FE] p-6 sm:p-9 lg:p-10 shadow-[0_14px_38px_-18px_rgba(98,84,232,0.14)]">
              <div className="text-center mb-9">
                <div className="inline-flex items-center gap-3 mb-2.5">
                  <span className="h-[1.5px] w-8 bg-[#6D28D9]/70" />
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6D28D9]">
                    Our Execution Process
                  </span>
                  <span className="h-[1.5px] w-8 bg-[#6D28D9]/70" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#14102B]">
                  How We Deliver{" "}
                  <span className="italic text-[#6D28D9]">{service.title}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {service.processSteps.map((step, i) => {
                  const StepIcon = STEP_ICONS[i % STEP_ICONS.length];
                  return (
                    <motion.div
                      key={step.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="group relative rounded-[24px] bg-white border-[1.5px] border-[#E4DDFB] hover:border-[#6D28D9] p-6 shadow-[0_10px_28px_-16px_rgba(64,51,185,0.14)] hover:shadow-[0_18px_38px_-12px_rgba(109,40,217,0.28)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white text-[11px] font-extrabold shadow-xs">
                            <StepIcon className="w-3.5 h-3.5" />
                            Step 0{i + 1}
                          </span>
                          <span className="text-xl font-extrabold text-[#E5DFFA] group-hover:text-[#A78BFA] transition-colors">
                            0{i + 1}
                          </span>
                        </div>

                        <h3 className="text-base font-extrabold text-[#14102B] group-hover:text-[#5B21B6] transition-colors">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-[13px] text-[#4A4668] leading-relaxed">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#F2EEFE] flex items-center justify-between">
                        <span className="w-6 h-[2.5px] rounded-full bg-[#6D28D9]" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D28D9]">
                          Phase {i + 1}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {relatedProjects.length > 0 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#14102B]">
                  Related <span className="italic text-[#6D28D9]">Work</span>
                </h2>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:underline"
                >
                  View All Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((proj) => (
                  <ProjectCard key={proj._id} project={proj} />
                ))}
              </div>
            </div>
          )}

          {service.faqs?.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#14102B] text-center mb-6">
                Quick <span className="italic text-[#6D28D9]">FAQs</span>
              </h2>
              <FaqAccordion items={service.faqs} />
            </div>
          )}

          {otherServices.length > 0 && (
            <div className="pt-6 border-t border-[#EAE5FA]">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#6D28D9] mb-4">
                Explore Other Services
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {otherServices.map((other) => (
                  <Link
                    key={other._id}
                    to={`/services/${other.slug}`}
                    className="group rounded-2xl bg-white border-[1.5px] border-[#E4DDFB] hover:border-[#6D28D9] p-4 flex items-center justify-between gap-3 shadow-[0_8px_20px_-14px_rgba(98,84,232,0.18)] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#F4EFFF] text-[#6D28D9] flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#6D28D9] group-hover:to-[#6254E8] group-hover:text-white transition-colors">
                        <ServiceIcon name={other.icon} className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-sm font-extrabold text-[#14102B] truncate group-hover:text-[#5B21B6]">
                        {other.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6D28D9] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
