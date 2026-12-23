import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Loader2,
  Sparkles,
  Globe,
  Smartphone,
  TrendingUp,
  Search,
  Share2,
  Palette,
  Film,
  Megaphone,
  MessageCircle,
  Clock,
  Wallet,
  User,
  Mail,
  Phone,
  Building2,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import api from "../services/api";
import { useSite } from "../context/SiteContext";
import SeoHead from "../components/common/SeoHead";

const QUOTE_SERVICES = [
  { label: "Website Development", icon: Globe },
  { label: "App Development", icon: Smartphone },
  { label: "Digital Marketing", icon: TrendingUp },
  { label: "SEO", icon: Search },
  { label: "Social Media Management", icon: Share2 },
  { label: "Graphic Designing", icon: Palette },
  { label: "Video Editing", icon: Film },
  { label: "Meta Ads & Paid Advertising", icon: Megaphone },
  { label: "Other Services", icon: Sparkles },
];

const TIMELINES = [
  { value: "Urgent (1–2 weeks)", short: "Urgent", sub: "1–2 weeks" },
  { value: "Standard (3–6 weeks)", short: "Standard", sub: "3–6 weeks" },
  { value: "Flexible (1–3 months)", short: "Flexible", sub: "1–3 months" },
  { value: "Ongoing Retainer", short: "Retainer", sub: "Monthly" },
];

const BUDGETS = [
  "Under ₹25k",
  "₹25k – ₹75k",
  "₹75k – ₹2L",
  "₹2L+",
  "Flexible",
];

const STEPS = [
  { num: 1, label: "Services" },
  { num: 2, label: "Scope" },
  { num: 3, label: "Details" },
];

const stepVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -32 : 32,
  }),
};

export default function GetQuotePage() {
  const { settings } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [selectedServices, setSelectedServices] = useState(() => {
    const pre = searchParams.get("service");
    return pre ? [pre] : [];
  });
  const [timeline, setTimeline] = useState("Standard (3–6 weeks)");
  const [budgetRange, setBudgetRange] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "", company: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const rawWa = (settings?.whatsappNumber || "8815800927").replace(/[^0-9]/g, "");
  const waHref = rawWa.length === 10 ? `https://wa.me/91${rawWa}` : `https://wa.me/${rawWa}`;

  const resetQuote = () => {
    setSubmitted(false);
    setDirection(-1);
    setStep(1);
    setSelectedServices([]);
    setBudgetRange("");
    setProjectDescription("");
    setContact({ name: "", email: "", phone: "", company: "" });
    setError("");
  };

  useEffect(() => {
    if (!submitted) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") resetQuote();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [submitted]);

  const goToStep = (nextStep) => {
    setError("");
    setDirection(nextStep >= step ? 1 : -1);
    setStep(nextStep);
  };

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const reqLen = projectDescription.trim().length;
  const reqValid = reqLen >= 10;
  const phoneDigits = contact.phone.replace(/[^0-9]/g, "");
  const isNameValid = contact.name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
  const isPhoneValid = phoneDigits.length >= 10;
  const isCompanyValid = contact.company.trim().length >= 2;
  const isStep3Valid = isNameValid && isEmailValid && isPhoneValid && isCompanyValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (projectDescription.trim().length < 10) {
      setError("Please share at least 10 characters describing your project.");
      return;
    }
    if (!isNameValid) {
      setError("Please enter your full name.");
      return;
    }
    if (!isEmailValid) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!isPhoneValid) {
      setError("Please enter a valid 10-digit phone / WhatsApp number.");
      return;
    }
    if (!isCompanyValid) {
      setError("Please enter your company or brand name.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/enquiries", {
        type: "quote",
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        company: contact.company.trim(),
        serviceInterested: selectedServices.join(", "),
        servicesSelected: selectedServices,
        timeline,
        budgetRange,
        projectDescription: projectDescription.trim(),
        sourcePage: "get-a-quote",
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        pageKey="get-a-quote"
        title="Get a Quote | TS Advertising"
        description="Request a tailored project quote from TS Advertising for websites, mobile apps, digital marketing, SEO, branding, and reels."
        canonicalPath="/get-a-quote"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#FDFCFF] to-[#F3EEFF] py-10 sm:py-14 border-b border-[#E8E5F8]">
        {/* Ambient Soft Auras */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: "radial-gradient(#C4B5FD 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#DDD6FE]/45 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E9E5FF]/55 blur-3xl" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Compact Editorial Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-2xl mx-auto mb-9 sm:mb-11"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DFD5FE] text-xs font-extrabold uppercase tracking-[0.16em] text-[#4033B9] mb-3.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
              Quote Builder
            </span>
            <h1 className="text-[32px] sm:text-[46px] font-extrabold text-[#14102B] leading-[1.12] tracking-[-0.03em]">
              Tell Us About Your{" "}
              <span className="relative inline-block pb-2 pr-1">
                <span className="bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                  Project
                </span>
                <svg
                  viewBox="0 0 180 12"
                  className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M4 9C52 3 122 2 176 7"
                    stroke="#6D28D9"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A4668]">
              3 quick steps to get a tailored proposal within 24 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
              {/* Left 8 Cols: Animated Multi-Step Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-8 relative rounded-[28px] border-[1.5px] border-[#E2D8FE] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_22px_54px_-22px_rgba(64,51,185,0.22)] overflow-hidden"
              >
                {/* Soft Top-Right Decorative Wave */}
                <svg
                  viewBox="0 0 220 110"
                  className="pointer-events-none absolute top-0 right-0 w-44 h-24 opacity-80"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M35,0 C85,38 145,12 220,68 L220,0 Z" fill="#F3EEFF" />
                </svg>

                {/* Animated Interactive Stepper */}
                <div className="relative z-10 flex items-center gap-2 sm:gap-4 mb-8 pb-6 border-b border-[#EFEAFF]">
                  {STEPS.map((item, idx) => {
                    const completed = step > item.num;
                    const active = step === item.num;
                    const clickable = completed;
                    return (
                      <div key={item.num} className="flex-1 flex items-center gap-2.5">
                        <button
                          type="button"
                          disabled={!clickable}
                          onClick={() => clickable && goToStep(item.num)}
                          className={`group flex items-center gap-2.5 shrink-0 ${
                            clickable ? "cursor-pointer" : "cursor-default"
                          }`}
                        >
                          <div className="relative">
                            {active && !prefersReducedMotion && (
                              <motion.span
                                layoutId="quoteActiveStepRing"
                                className="absolute -inset-1 rounded-full border-2 border-[#A78BFA]/70"
                                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                              />
                            )}
                            <motion.div
                              animate={{ scale: active ? 1.06 : 1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 25 }}
                              className={`relative w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                                active || completed
                                  ? "bg-gradient-to-br from-[#6D28D9] to-[#6254E8] text-white shadow-[0_8px_18px_-4px_rgba(98,84,232,0.45)]"
                                  : "bg-[#F5F2FF] border border-[#DCD2FF] text-[#706B8E]"
                              }`}
                            >
                              {completed ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                item.num
                              )}
                            </motion.div>
                          </div>

                          <span
                            className={`text-xs font-extrabold hidden sm:inline whitespace-nowrap transition-colors ${
                              active || completed
                                ? "text-[#14102B] group-hover:text-[#6D28D9]"
                                : "text-[#8C84B0]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>

                        {idx < STEPS.length - 1 && (
                          <div className="flex-1 h-1.5 rounded-full bg-[#F1ECFF] overflow-hidden">
                            <motion.div
                              initial={false}
                              animate={{ width: completed ? "100%" : "0%" }}
                              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8]"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Animated Step Body */}
                <div className="relative z-10 min-h-[340px]">
                  <AnimatePresence mode="wait" custom={direction}>
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        custom={direction}
                        variants={prefersReducedMotion ? undefined : stepVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-6"
                      >
                        <div>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                            Which services do you need?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#555075] mt-1">
                            Pick one or more to customize your proposal.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {QUOTE_SERVICES.map(({ label, icon: IconComp }, idx) => {
                            const active = selectedServices.includes(label);
                            return (
                              <motion.button
                                key={label}
                                type="button"
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.28, delay: idx * 0.03 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                                onClick={() => toggleService(label)}
                                className={`group flex items-center justify-between gap-2.5 p-3.5 rounded-2xl border-[1.5px] text-left transition-all cursor-pointer ${
                                  active
                                    ? "border-[#6D28D9] bg-[#F5F1FF] shadow-[0_12px_26px_-14px_rgba(109,40,217,0.35)] -translate-y-0.5"
                                    : "border-[#E6DFFA] bg-[#FCFBFF] hover:border-[#A78BFA] hover:bg-white"
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                                      active
                                        ? "bg-gradient-to-br from-[#6D28D9] to-[#6254E8] text-white shadow-xs"
                                        : "bg-[#F3EEFF] text-[#6D28D9] group-hover:bg-[#E9E0FF]"
                                    }`}
                                  >
                                    <IconComp className="w-4 h-4" />
                                  </div>
                                  <span
                                    className={`text-xs sm:text-[13px] font-bold leading-snug ${
                                      active ? "text-[#4033B9]" : "text-[#14102B]"
                                    }`}
                                  >
                                    {label}
                                  </span>
                                </div>

                                <span
                                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                                    active
                                      ? "border-[#6D28D9] bg-[#6D28D9] text-white scale-105"
                                      : "border-[#D8CEFC] bg-white"
                                  }`}
                                >
                                  {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F1ECFE]">
                          <span className="text-xs font-bold text-[#6D28D9]">
                            {selectedServices.length === 0
                              ? "Select at least 1 service"
                              : `${selectedServices.length} selected`}
                          </span>
                          <motion.button
                            type="button"
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                            disabled={selectedServices.length === 0}
                            onClick={() => goToStep(2)}
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_12px_26px_-8px_rgba(98,84,232,0.48)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:opacity-95 transition"
                          >
                            Next Step <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        custom={direction}
                        variants={prefersReducedMotion ? undefined : stepVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-6"
                      >
                        <div>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                            Share timeline &amp; budget
                          </h2>
                          <p className="text-xs sm:text-sm text-[#555075] mt-1">
                            Tap your preferences so we can plan accurately.
                          </p>
                        </div>

                        {/* Interactive Timeline Pills */}
                        <div>
                          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14102B] mb-2.5">
                            <Clock className="w-3.5 h-3.5 text-[#6D28D9]" />
                            Preferred Timeline
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {TIMELINES.map((t) => {
                              const active = timeline === t.value;
                              return (
                                <motion.button
                                  key={t.value}
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                                  onClick={() => setTimeline(t.value)}
                                  className={`relative rounded-2xl p-3 border-[1.5px] text-left transition-all cursor-pointer ${
                                    active
                                      ? "border-[#6D28D9] bg-[#F5F1FF] shadow-[0_8px_20px_-10px_rgba(109,40,217,0.3)]"
                                      : "border-[#E6DFFA] bg-[#FCFBFF] hover:border-[#A78BFA] hover:bg-white"
                                  }`}
                                >
                                  <p
                                    className={`text-xs font-extrabold ${
                                      active ? "text-[#4033B9]" : "text-[#14102B]"
                                    }`}
                                  >
                                    {t.short}
                                  </p>
                                  <p className="text-[11px] font-medium text-[#665F8A] mt-0.5">
                                    {t.sub}
                                  </p>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive Budget Chips */}
                        <div>
                          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14102B] mb-2.5">
                            <Wallet className="w-3.5 h-3.5 text-[#6D28D9]" />
                            Estimated Budget <span className="font-medium text-[#8C84B0]">(Optional)</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {BUDGETS.map((b) => {
                              const active = budgetRange === b;
                              return (
                                <motion.button
                                  key={b}
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                                  onClick={() => setBudgetRange(active ? "" : b)}
                                  className={`relative px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                                    active
                                      ? "border-[#6D28D9] text-white"
                                      : "border-[#E2D8FE] bg-white text-[#2A254F] hover:border-[#6D28D9] hover:text-[#6D28D9]"
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="quoteBudgetActivePill"
                                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] shadow-[0_8px_18px_-6px_rgba(98,84,232,0.5)]"
                                    />
                                  )}
                                  <span className="relative z-10">{b}</span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Project Requirements Textarea */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-[#14102B]">
                              Project Requirements *
                            </label>
                            <span
                              className={`text-[11px] font-bold transition-colors ${
                                reqValid ? "text-emerald-600" : "text-[#8C84B0]"
                              }`}
                            >
                              {reqValid ? "✓ Ready" : `${reqLen}/10 min`}
                            </span>
                          </div>
                          <textarea
                            rows={4}
                            value={projectDescription}
                            onChange={(e) => setProjectDescription(e.target.value)}
                            placeholder="Briefly tell us about your business, goals, or features needed..."
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm text-[#14102B] placeholder:text-[#8B84AD] outline-none focus:border-[#6D28D9] focus:bg-white focus:ring-4 focus:ring-[#6254E8]/10 transition resize-none"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F1ECFE]">
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-[1.5px] border-[#DCD2FF] text-sm font-bold text-[#4A4668] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition"
                          >
                            <ArrowLeft className="w-4 h-4" /> Back
                          </button>
                          <motion.button
                            type="button"
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                            disabled={!reqValid}
                            onClick={() => goToStep(3)}
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_12px_26px_-8px_rgba(98,84,232,0.48)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:opacity-95 transition"
                          >
                            Next Step <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.form
                        key="step-3"
                        custom={direction}
                        variants={prefersReducedMotion ? undefined : stepVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        onSubmit={handleSubmit}
                        className="space-y-5"
                      >
                        <div>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                            Where should we send your quote?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#555075] mt-1">
                            We usually reply with a proposal within 24 hours.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                              Full Name *
                            </label>
                            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                              <User className="w-4 h-4 text-[#7C75A0] shrink-0" />
                              <input
                                type="text"
                                required
                                value={contact.name}
                                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                                placeholder="Your name"
                                className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                              Email Address *
                            </label>
                            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                              <Mail className="w-4 h-4 text-[#7C75A0] shrink-0" />
                              <input
                                type="email"
                                required
                                value={contact.email}
                                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                                placeholder="you@company.com"
                                className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                              Phone / WhatsApp *
                            </label>
                            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                              <Phone className="w-4 h-4 text-[#7C75A0] shrink-0" />
                              <input
                                type="tel"
                                required
                                value={contact.phone}
                                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                                placeholder="+91 8815800927"
                                className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                              Company / Brand *
                            </label>
                            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                              <Building2 className="w-4 h-4 text-[#7C75A0] shrink-0" />
                              <input
                                type="text"
                                required
                                value={contact.company}
                                onChange={(e) => setContact({ ...contact, company: e.target.value })}
                                placeholder="Business name"
                                className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                              />
                            </div>
                          </div>
                        </div>

                        {!isStep3Valid && (
                          <p className="text-[11.5px] font-semibold text-[#7C75A0]">
                            Please fill all required fields (*) including a valid 10-digit phone number to submit.
                          </p>
                        )}

                        {error && (
                          <motion.p
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3"
                          >
                            {error}
                          </motion.p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F1ECFE]">
                          <button
                            type="button"
                            onClick={() => goToStep(2)}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-[1.5px] border-[#DCD2FF] text-sm font-bold text-[#4A4668] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition"
                          >
                            <ArrowLeft className="w-4 h-4" /> Back
                          </button>
                          <motion.button
                            type="submit"
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                            disabled={submitting || !isStep3Valid}
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_12px_26px_-8px_rgba(98,84,232,0.5)] hover:opacity-95 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition"
                          >
                            {submitting ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Send className="w-4 h-4" />
                            )}
                            {submitting ? "Submitting..." : "Submit Quote Request"}
                          </motion.button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Right 4 Cols: Live Quote Summary Sidebar */}
              <motion.aside
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="lg:col-span-4 space-y-4 lg:sticky lg:top-24"
              >
                <div className="relative rounded-[28px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F6F2FF] border-[1.5px] border-[#E2D8FE] p-6 shadow-[0_18px_46px_-22px_rgba(64,51,185,0.2)] overflow-hidden">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EFEAFF]">
                    <div>
                      <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#6D28D9]">
                        Live Summary
                      </span>
                      <h3 className="text-xl font-extrabold text-[#14102B] tracking-[-0.02em] mt-0.5">
                        Your Quote Plan
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E2D6FF] text-[11px] font-extrabold text-[#5B21B6]">
                      Step {step}/3
                    </span>
                  </div>

                  {/* Selected Services List */}
                  <div className="space-y-2 mb-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C75A0]">
                      Services
                    </p>
                    {selectedServices.length === 0 ? (
                      <p className="text-xs text-[#8C84B0] italic">
                        Pick services on Step 1 to see them here.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        <AnimatePresence>
                          {selectedServices.map((svc) => (
                            <motion.button
                              key={svc}
                              type="button"
                              layout
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.8 }}
                              transition={{ duration: 0.18 }}
                              onClick={() => toggleService(svc)}
                              className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DFD5FE] hover:border-rose-300 text-[11px] font-bold text-[#4033B9] hover:text-rose-600 cursor-pointer transition"
                              title="Remove service"
                            >
                              <span>{svc}</span>
                              <X className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                            </motion.button>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>

                  {/* Timeline & Budget Snapshot */}
                  <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-[#EFEAFF]">
                    <div className="rounded-xl bg-white border border-[#EBE3FE] p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#7C75A0]">
                        Timeline
                      </p>
                      <p className="text-xs font-extrabold text-[#14102B] mt-0.5 truncate">
                        {TIMELINES.find((t) => t.value === timeline)?.short || timeline}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#EBE3FE] p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#7C75A0]">
                        Budget
                      </p>
                      <p className="text-xs font-extrabold text-[#14102B] mt-0.5 truncate">
                        {budgetRange || "Flexible"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#EFEAFF] flex items-center gap-2 text-xs font-semibold text-[#5A5380]">
                    <ShieldCheck className="w-4 h-4 text-[#6D28D9] shrink-0" />
                    <span>No commitment • Free proposal</span>
                  </div>
                </div>

                {/* Cohesive WhatsApp Quick Card */}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-white border-[1.5px] border-[#E2D8FE] hover:border-emerald-400 p-4 shadow-[0_12px_30px_-18px_rgba(64,51,185,0.18)] hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 group-hover:bg-emerald-500 text-emerald-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                      <MessageCircle className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-[#14102B] group-hover:text-emerald-700 transition-colors">
                        Prefer WhatsApp?
                      </p>
                      <p className="text-[11px] font-medium text-[#665F8A]">
                        Instant chat with our team
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover:text-emerald-600 shrink-0 transition-colors" />
                </a>
              </motion.aside>
            </div>
        </div>
      </section>

      {/* Success Confirmation Popup Modal */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-success-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetQuote}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#120D2D]/48 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] rounded-[30px] border border-[#E4DBFE] bg-white px-7 py-9 sm:px-9 sm:py-10 text-center shadow-[0_32px_80px_-16px_rgba(18,13,45,0.45)] overflow-hidden"
            >
              {/* Soft Ambient Corner Glow */}
              <div className="pointer-events-none absolute -top-20 -right-16 w-48 h-48 rounded-full bg-[#EDE9FE]/85 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-emerald-100/70 blur-3xl" />

              {/* Close Button */}
              <button
                type="button"
                onClick={resetQuote}
                aria-label="Close popup"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F5F2FF] hover:bg-[#EAE3FF] text-[#5B21B6] flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10">
                {/* Animated Checkmark Ring + Subtle Sparkles */}
                <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
                  {!prefersReducedMotion && (
                    <>
                      <motion.span
                        animate={{ scale: [1, 1.38, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-full bg-emerald-400/30"
                      />
                      <motion.span
                        initial={{ scale: 0, x: -24, y: -18 }}
                        animate={{ scale: [0, 1, 0.8], x: -34, y: -22 }}
                        transition={{ duration: 0.65, delay: 0.25 }}
                        className="absolute w-2.5 h-2.5 rounded-full bg-[#7C3AED]"
                      />
                      <motion.span
                        initial={{ scale: 0, x: 24, y: -16 }}
                        animate={{ scale: [0, 1, 0.8], x: 34, y: -20 }}
                        transition={{ duration: 0.65, delay: 0.3 }}
                        className="absolute w-2 h-2 rounded-full bg-emerald-400"
                      />
                      <motion.span
                        initial={{ scale: 0, x: 22, y: 18 }}
                        animate={{ scale: [0, 1, 0.8], x: 32, y: 24 }}
                        transition={{ duration: 0.65, delay: 0.35 }}
                        className="absolute w-2 h-2 rounded-full bg-[#A78BFA]"
                      />
                    </>
                  )}
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0.45, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.08 }}
                    className="relative w-18 h-18 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(16,185,129,0.52)]"
                  >
                    <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none">
                      <motion.path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
                      />
                    </svg>
                  </motion.div>
                </div>

                <h2
                  id="quote-success-title"
                  className="text-[28px] sm:text-[32px] font-extrabold text-[#120D2D] tracking-[-0.03em] leading-tight"
                >
                  Request{" "}
                  <span className="bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Received!
                  </span>
                </h2>

                <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#5A5478]">
                  Thanks,{" "}
                  <span className="font-bold text-[#14102B] capitalize">
                    {contact.name.trim().toLowerCase() || "there"}
                  </span>
                  ! We’ll contact you shortly.
                </p>

                {selectedServices.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {selectedServices.map((svc) => (
                      <span
                        key={svc}
                        className="px-3 py-1 rounded-full bg-[#F5F1FF] border border-[#E4DBFE] text-[11px] font-bold text-[#5B21B6]"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <Link
                    to="/"
                    onClick={() => {
                      document.body.style.overflow = "";
                    }}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-sm font-bold shadow-[0_12px_26px_-8px_rgba(98,84,232,0.48)] hover:opacity-95 transition whitespace-nowrap"
                  >
                    Back to Home
                  </Link>
                  <button
                    type="button"
                    onClick={resetQuote}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border-[1.5px] border-[#DFD5FE] text-sm font-bold text-[#14102B] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition whitespace-nowrap"
                  >
                    New Quote
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
