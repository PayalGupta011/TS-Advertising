import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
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
  "Urgent (1–2 weeks)",
  "Standard (3–6 weeks)",
  "Flexible (1–3 months)",
  "Ongoing Retainer",
];

export default function GetQuotePage() {
  const { settings } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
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

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (projectDescription.trim().length < 10) {
      setError("Please share at least 10 characters describing your project.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/enquiries", {
        type: "quote",
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        company: contact.company,
        serviceInterested: selectedServices.join(", "),
        servicesSelected: selectedServices,
        timeline,
        budgetRange,
        projectDescription,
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

      {/* Editorial Hero */}
      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-10 sm:py-13 border-b border-[#E8E5F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> Quote Builder
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#14102B] leading-tight">
              Tell Us About Your{" "}
              <span className="relative inline-block pb-2">
                <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                  Project
                </span>
                <svg
                  viewBox="0 0 180 12"
                  className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 9C52 3 122 2 176 7"
                    stroke="#6D28D9"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4668]">
              3 quick steps to receive a custom proposal tailored to your goals.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[30px] border-[1.5px] border-emerald-200 bg-emerald-50/70 p-8 sm:p-12 text-center space-y-4 shadow-[0_18px_46px_-16px_rgba(16,185,129,0.2)]"
            >
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#14102B]">
                Quote Request Received!
              </h2>
              <p className="text-sm sm:text-base text-[#4A4668] max-w-lg mx-auto">
                Thank you for reaching out to TS Advertising. Our team has saved your requirements and will contact you shortly with next steps.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <Link
                  to="/"
                  className="px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white text-sm font-bold shadow-sm hover:opacity-95 transition"
                >
                  Back to Home
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                    setSelectedServices([]);
                    setProjectDescription("");
                  }}
                  className="px-6 py-3 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-sm font-bold text-[#14102B] hover:border-[#6D28D9] cursor-pointer transition"
                >
                  Submit Another Request
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="relative rounded-[30px] border-[1.5px] border-[#DFD6FE] bg-white p-6 sm:p-10 shadow-[0_22px_54px_-18px_rgba(98,84,232,0.2)] overflow-hidden">
              {/* Top-Right Lavender Wave Ribbon */}
              <svg
                viewBox="0 0 220 110"
                className="pointer-events-none absolute top-0 right-0 w-44 h-24 opacity-80"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M35,0 C85,38 145,12 220,68 L220,0 Z" fill="#F2ECFF" />
              </svg>

              {/* Progress Stepper */}
              <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 mb-8 pb-6 border-b border-[#EFEAFF]">
                {[
                  { num: 1, label: "Select Services" },
                  { num: 2, label: "Project Scope" },
                  { num: 3, label: "Your Details" },
                ].map((item, idx) => {
                  const completed = step > item.num;
                  const active = step === item.num;
                  return (
                    <div key={item.num} className="flex-1 flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-all ${
                          active || completed
                            ? "bg-gradient-to-br from-[#6D28D9] to-[#6254E8] text-white shadow-[0_8px_18px_-4px_rgba(98,84,232,0.45)]"
                            : "bg-[#F5F2FF] border border-[#DCD2FF] text-[#706B8E]"
                        }`}
                      >
                        {completed ? <CheckCircle2 className="w-4 h-4" /> : item.num}
                      </div>
                      <span
                        className={`text-xs font-extrabold hidden sm:inline whitespace-nowrap ${
                          active || completed ? "text-[#14102B]" : "text-[#706B8E]"
                        }`}
                      >
                        {item.label}
                      </span>
                      {idx < 2 && (
                        <div className="flex-1 h-1 rounded-full bg-[#F1ECFF] overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] transition-all duration-300 ${
                              completed ? "w-full" : "w-0"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {step === 1 && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                      Which services are you looking for?
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4668] mt-1">
                      Select one or more services to tailor your proposal.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {QUOTE_SERVICES.map(({ label, icon: IconComp }) => {
                      const active = selectedServices.includes(label);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => toggleService(label)}
                          className={`group flex items-center justify-between gap-2.5 p-3.5 rounded-2xl border-[1.5px] text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#6D28D9] bg-[#F5F1FF] shadow-[0_10px_24px_-12px_rgba(109,40,217,0.3)] -translate-y-0.5"
                              : "border-[#E6DFFA] bg-[#FCFBFF] hover:border-[#9F7AEA] hover:bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                active
                                  ? "bg-gradient-to-br from-[#6D28D9] to-[#6254E8] text-white"
                                  : "bg-[#F3EEFF] text-[#6D28D9] group-hover:bg-[#E9E0FF]"
                              }`}
                            >
                              <IconComp className="w-4.5 h-4.5" />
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
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                              active
                                ? "border-[#6D28D9] bg-[#6D28D9] text-white"
                                : "border-[#D8CEFC] bg-white"
                            }`}
                          >
                            {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs font-semibold text-[#6D28D9]">
                      {selectedServices.length} service{selectedServices.length === 1 ? "" : "s"} selected
                    </span>
                    <button
                      type="button"
                      disabled={selectedServices.length === 0}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_10px_24px_-6px_rgba(98,84,232,0.45)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition"
                    >
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                      Share your timeline &amp; project goals
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedServices.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-full bg-[#F5F1FF] border border-[#DFD6FE] text-[11px] font-bold text-[#5B21B6]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Preferred Timeline
                      </label>
                      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white transition">
                        <Clock className="w-4 h-4 text-[#6D28D9] shrink-0" />
                        <select
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full bg-transparent text-sm outline-none cursor-pointer"
                        >
                          {TIMELINES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Estimated Budget (Optional)
                      </label>
                      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] focus-within:border-[#6D28D9] focus-within:bg-white transition">
                        <Wallet className="w-4 h-4 text-[#6D28D9] shrink-0" />
                        <input
                          type="text"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          placeholder="e.g. ₹25,000 – ₹75,000 or Flexible"
                          className="w-full bg-transparent text-sm outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                      Project Requirements *
                    </label>
                    <textarea
                      rows={5}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Describe your business, target audience, features or campaign goals..."
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm outline-none focus:border-[#6D28D9] focus:bg-white focus:ring-4 focus:ring-[#6254E8]/10 transition"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-[1.5px] border-[#DCD2FF] text-sm font-bold text-[#4A4668] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={projectDescription.trim().length < 10}
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_10px_24px_-6px_rgba(98,84,232,0.45)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition"
                    >
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.form
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="relative z-10 space-y-5"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#14102B]">
                      Where should we send your custom proposal?
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4668] mt-1">
                      Our team typically responds within 24 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm outline-none focus:border-[#6D28D9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm outline-none focus:border-[#6D28D9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        placeholder="+91 8815800927"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm outline-none focus:border-[#6D28D9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#14102B] mb-1.5">
                        Company / Brand
                      </label>
                      <input
                        type="text"
                        value={contact.company}
                        onChange={(e) => setContact({ ...contact, company: e.target.value })}
                        placeholder="Business name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#E2D9FF] text-sm outline-none focus:border-[#6D28D9] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-[1.5px] border-[#DCD2FF] text-sm font-bold text-[#4A4668] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_10px_24px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 cursor-pointer disabled:opacity-60 transition"
                    >
                      {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                      {submitting ? "Submitting..." : "Submit Quote Request"}
                    </button>
                  </div>
                </motion.form>
              )}
            </div>
          )}

          {/* Direct WhatsApp Consultation Strip */}
          <div className="rounded-2xl bg-[#FAF8FF] border border-[#E5DFFA] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-semibold text-[#4A4668]">
              Prefer an instant discussion? Connect directly with TS Advertising on WhatsApp.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
