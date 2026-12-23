import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  Sparkles,
  User,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Clock,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { useSite } from "../context/SiteContext";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  serviceInterested: z.string().optional(),
  projectDescription: z.string().min(10, "Please share at least 10 characters"),
});

const DEFAULT_ADDRESS = "Balaghat, Front of Excellence Ground, 481001";
const MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Excellence+Ground+Balaghat+481001";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Excellence%20Ground%20Balaghat%20481001&t=&z=15&ie=UTF8&iwloc=&output=embed";

const cleanAddress = (addr = "") => {
  const cleaned = String(addr || "").replace(/^\[Editable Placeholder\]\s*/i, "").trim();
  if (!cleaned || cleaned.toLowerCase().includes("add office city")) {
    return DEFAULT_ADDRESS;
  }
  return cleaned;
};

export default function ContactPage() {
  const { settings, services } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [submitState, setSubmitState] = useState({ type: "", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      serviceInterested: "",
      projectDescription: "",
    },
  });

  const onSubmit = async (values) => {
    setSubmitState({ type: "", message: "" });
    try {
      const res = await api.post("/enquiries", {
        ...values,
        type: "contact",
        sourcePage: "contact",
      });
      setSubmitState({ type: "success", message: res.data.message });
      reset();
    } catch (err) {
      setSubmitState({ type: "error", message: err.message });
    }
  };

  const displayEmail = settings?.contactEmail || "hello@tsadvertising.in";
  const displayPhone = settings?.contactPhone || "+91 8815800927";
  const rawWa = (settings?.whatsappNumber || "").replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${rawWa ? (rawWa.length === 10 ? `91${rawWa}` : rawWa) : "918815800927"}`;
  const displayAddress = cleanAddress(settings?.address);
  const instagramUrl =
    settings?.socialLinks?.instagram || "https://www.instagram.com/tsadvertising.in/";

  return (
    <>
      <SeoHead
        pageKey="contact"
        title="Contact Us | TS Advertising"
        description="Get in touch with TS Advertising for websites, mobile apps, social media management, SEO, and Meta Ads."
        canonicalPath="/contact"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#FDFCFF] to-[#F3EEFF] py-10 sm:py-14 border-b border-[#E8E5F8]">
        {/* Subtle ambient aura */}
        <div className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#DDD6FE]/45 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#E9E5FF]/55 blur-3xl" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Compact Editorial Heading */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-2xl mx-auto mb-9 sm:mb-11"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DCD2FF] text-xs font-extrabold uppercase tracking-[0.16em] text-[#4033B9] shadow-xs mb-3.5">
              <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
              Contact Us
            </span>
            <h1 className="text-[32px] sm:text-[46px] font-extrabold text-[#14102B] leading-[1.12] tracking-[-0.03em]">
              Let’s Talk About Your{" "}
              <span className="relative inline-block pb-2">
                <span className="font-hero-accent font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                  Next Project
                </span>
                <svg
                  viewBox="0 0 240 12"
                  className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 9C66 3 162 2 236 7"
                    stroke="#6D28D9"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </motion.div>

          {/* 3-Card Cohesive Contact Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Card 1: Contact Details (Email, Phone & Address) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="group relative flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F7F4FF] border-[1.5px] border-[#E2D8FE] hover:border-[#6D28D9] p-6 sm:p-7 shadow-[0_16px_42px_-22px_rgba(64,51,185,0.2)] hover:shadow-[0_24px_52px_-18px_rgba(109,40,217,0.28)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Soft Top-Right Decorative Lavender Wave */}
              <svg
                viewBox="0 0 200 100"
                className="pointer-events-none absolute top-0 right-0 w-36 h-20 opacity-85"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#F1EBFF" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5B21B6] bg-[#F3EEFF] border border-[#E2D6FF] px-3 py-1 rounded-full">
                    Reach Us
                  </span>
                  <span className="text-sm font-extrabold tracking-[0.14em] text-[#D2C7FC] group-hover:text-[#A78BFA] transition-colors select-none">
                    01
                  </span>
                </div>

                <h2 className="text-[22px] font-extrabold text-[#14102B] tracking-[-0.02em]">
                  Contact Info
                </h2>
                <p className="text-xs sm:text-[13px] text-[#555075] mt-1">
                  Email, call, or visit our studio anytime.
                </p>

                <div className="mt-6 space-y-2.5">
                  {/* Email */}
                  <a
                    href={`mailto:${displayEmail}`}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE2FE] hover:border-[#6D28D9] shadow-[0_4px_14px_-10px_rgba(98,84,232,0.2)] transition-all group/item"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#E2D6FF] group-hover/item:bg-gradient-to-br group-hover/item:from-[#7C3AED] group-hover/item:to-[#5B21B6] group-hover/item:border-transparent text-[#6254E8] group-hover/item:text-white flex items-center justify-center shrink-0 transition-all">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        Email
                      </p>
                      <p className="text-sm font-extrabold text-[#14102B] group-hover/item:text-[#6D28D9] truncate transition-colors">
                        {displayEmail}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover/item:text-[#6D28D9] shrink-0 transition-colors" />
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${displayPhone}`}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE2FE] hover:border-[#6D28D9] shadow-[0_4px_14px_-10px_rgba(98,84,232,0.2)] transition-all group/item"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#E2D6FF] group-hover/item:bg-gradient-to-br group-hover/item:from-[#7C3AED] group-hover/item:to-[#5B21B6] group-hover/item:border-transparent text-[#6254E8] group-hover/item:text-white flex items-center justify-center shrink-0 transition-all">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        Phone
                      </p>
                      <p className="text-sm font-extrabold text-[#14102B] group-hover/item:text-[#6D28D9] transition-colors">
                        {displayPhone}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover/item:text-[#6D28D9] shrink-0 transition-colors" />
                  </a>

                  {/* Address */}
                  <a
                    href={MAPS_SEARCH_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE2FE] hover:border-[#6D28D9] shadow-[0_4px_14px_-10px_rgba(98,84,232,0.2)] transition-all group/item"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#E2D6FF] group-hover/item:bg-gradient-to-br group-hover/item:from-[#7C3AED] group-hover/item:to-[#5B21B6] group-hover/item:border-transparent text-[#6254E8] group-hover/item:text-white flex items-center justify-center shrink-0 transition-all">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        Address
                      </p>
                      <p className="text-sm font-extrabold text-[#14102B] group-hover/item:text-[#6D28D9] leading-snug transition-colors">
                        {displayAddress}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover/item:text-[#6D28D9] shrink-0 transition-colors" />
                  </a>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-[#ECE6FE] flex items-center gap-2 text-xs font-semibold text-[#5A5380]">
                <Clock className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                <span>Replies within 24 business hours</span>
              </div>
            </motion.div>

            {/* Card 2: Quick Enquiry Form (Email & Work Details) */}
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="group relative flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F5F1FF] border-[1.5px] border-[#C9BDFE] hover:border-[#6D28D9] p-6 sm:p-7 shadow-[0_20px_50px_-20px_rgba(98,84,232,0.26)] hover:shadow-[0_26px_56px_-18px_rgba(109,40,217,0.34)] transition-all duration-300 overflow-hidden"
            >
              {/* Soft Top-Right Decorative Lavender Wave */}
              <svg
                viewBox="0 0 200 100"
                className="pointer-events-none absolute top-0 right-0 w-36 h-20 opacity-85"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#EFE8FF" />
              </svg>

              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5B21B6] bg-[#EFE9FF] border border-[#DDD2FE] px-3 py-1 rounded-full">
                    Quick Form
                  </span>
                  <span className="text-sm font-extrabold tracking-[0.14em] text-[#C4B5FD] group-hover:text-[#8B5CF6] transition-colors select-none">
                    02
                  </span>
                </div>

                <div className="pb-1">
                  <h2 className="text-[22px] font-extrabold text-[#14102B] tracking-[-0.02em]">
                    Send Your Work
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#555075] mt-0.5">
                    Share your email &amp; project requirement.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D8FE] focus-within:border-[#6D28D9] focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                    <User className="w-4 h-4 text-[#7C75A0] shrink-0" />
                    <input
                      {...register("name")}
                      placeholder="Your Name *"
                      className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D8FE] focus-within:border-[#6D28D9] focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                    <Mail className="w-4 h-4 text-[#7C75A0] shrink-0" />
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="Email Address *"
                      className="w-full bg-transparent text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD]"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D8FE] focus-within:border-[#6D28D9] focus-within:ring-4 focus-within:ring-[#6D28D9]/10 transition">
                    <Layers className="w-4 h-4 text-[#6D28D9] shrink-0" />
                    <select
                      {...register("serviceInterested")}
                      className="w-full bg-transparent text-sm outline-none text-[#14102B] cursor-pointer"
                    >
                      <option value="">Select Service / Work...</option>
                      {services.map((s) => (
                        <option key={s._id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Multiple Services">Multiple Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <textarea
                    {...register("projectDescription")}
                    rows={3}
                    placeholder="Briefly describe your work / requirement *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D8FE] text-sm outline-none text-[#14102B] placeholder:text-[#8B84AD] focus:border-[#6D28D9] focus:ring-4 focus:ring-[#6D28D9]/10 transition resize-none"
                  />
                  {errors.projectDescription && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {errors.projectDescription.message}
                    </p>
                  )}
                </div>

                {submitState.message && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                      submitState.type === "success"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}
                  >
                    {submitState.type === "success" && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    <span>{submitState.message}</span>
                  </motion.div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="relative z-10 mt-5 w-full py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(98,84,232,0.48)] hover:opacity-95 transition cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {isSubmitting ? "Sending..." : "Send Enquiry"}
              </button>
            </motion.form>

            {/* Card 3: Instant Connect (Harmonious White & Lavender Palette) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.19 }}
              className="group relative flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F7F4FF] border-[1.5px] border-[#E2D8FE] hover:border-[#6D28D9] p-6 sm:p-7 shadow-[0_16px_42px_-22px_rgba(64,51,185,0.2)] hover:shadow-[0_24px_52px_-18px_rgba(109,40,217,0.28)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Soft Top-Right Decorative Lavender Wave */}
              <svg
                viewBox="0 0 200 100"
                className="pointer-events-none absolute top-0 right-0 w-36 h-20 opacity-85"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#F1EBFF" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5B21B6] bg-[#F3EEFF] border border-[#E2D6FF] px-3 py-1 rounded-full">
                    Instant Connect
                  </span>
                  <span className="text-sm font-extrabold tracking-[0.14em] text-[#D2C7FC] group-hover:text-[#A78BFA] transition-colors select-none">
                    03
                  </span>
                </div>

                <h2 className="text-[22px] font-extrabold text-[#14102B] tracking-[-0.02em]">
                  Chat Directly
                </h2>
                <p className="text-xs sm:text-[13px] text-[#555075] mt-1 leading-relaxed">
                  Prefer a fast reply or custom estimate? Connect with us directly.
                </p>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group/wa flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE2FE] hover:border-emerald-400 shadow-[0_4px_14px_-10px_rgba(98,84,232,0.2)] transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 group-hover/wa:bg-emerald-500 text-emerald-600 group-hover/wa:text-white flex items-center justify-center shrink-0 transition-all">
                      <MessageCircle className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-600">
                        WhatsApp
                      </p>
                      <p className="text-sm font-extrabold text-[#14102B] group-hover/wa:text-emerald-700 transition-colors">
                        Start Instant Chat
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover/wa:text-emerald-600 shrink-0 transition-colors" />
                  </a>

                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/ig flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE2FE] hover:border-[#6D28D9] shadow-[0_4px_14px_-10px_rgba(98,84,232,0.2)] transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#E2D6FF] group-hover/ig:bg-gradient-to-br group-hover/ig:from-[#7C3AED] group-hover/ig:to-[#5B21B6] group-hover/ig:border-transparent text-[#6254E8] group-hover/ig:text-white flex items-center justify-center shrink-0 transition-all">
                      <FaInstagram className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        Instagram
                      </p>
                      <p className="text-sm font-extrabold text-[#14102B] group-hover/ig:text-[#6D28D9] truncate transition-colors">
                        @tsadvertising.in
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8ADEA] group-hover/ig:text-[#6D28D9] shrink-0 transition-colors" />
                  </a>

                  <Link
                    to="/get-a-quote"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-sm shadow-[0_12px_26px_-8px_rgba(98,84,232,0.45)] hover:opacity-95 transition"
                  >
                    <span>3-Step Quote Builder</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-[#ECE6FE] flex items-center gap-2 text-xs font-semibold text-[#5A5380]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Mon – Sat • 10:00 AM – 7:00 PM</span>
              </div>
            </motion.div>
          </div>
          {/* Studio Location & Interactive Map Card */}
          <motion.div
            id="studio-location"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mt-8 rounded-[28px] bg-white border-[1.5px] border-[#E2D8FE] p-3 sm:p-4 shadow-[0_18px_46px_-22px_rgba(64,51,185,0.2)] grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
          >
            {/* Left Address Details */}
            <div className="lg:col-span-5 relative rounded-[22px] bg-gradient-to-br from-[#F9F7FF] via-white to-[#F3EEFF] border border-[#EBE3FE] p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
              <svg
                viewBox="0 0 200 100"
                className="pointer-events-none absolute top-0 right-0 w-36 h-20 opacity-85"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#EAE1FF" />
              </svg>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFD5FE] text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#5B21B6] mb-4">
                  <MapPin className="w-3 h-3 text-[#6D28D9]" />
                  Visit Our Studio
                </span>

                <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#14102B] leading-tight tracking-[-0.025em]">
                  Find Us in{" "}
                  <span className="font-hero-accent font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Balaghat
                  </span>
                </h2>

                <div className="mt-4 p-4 rounded-2xl bg-white border border-[#E6DFFA] shadow-[0_6px_18px_-12px_rgba(98,84,232,0.2)]">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                    Office Address
                  </p>
                  <p className="text-sm sm:text-[15px] font-extrabold text-[#14102B] leading-snug">
                    {displayAddress}
                  </p>
                  <p className="text-xs font-medium text-[#5A5380] mt-1">
                    Madhya Pradesh, India
                  </p>
                </div>

                <div className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#5A5380]">
                  <Clock className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                  <span>Mon – Sat • 10:00 AM – 7:00 PM</span>
                </div>
              </div>

              <a
                href={MAPS_SEARCH_URL}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 mt-6 w-full sm:w-fit inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-sm font-bold shadow-[0_12px_26px_-8px_rgba(98,84,232,0.45)] hover:opacity-95 transition"
              >
                Get Directions
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Embedded Google Map */}
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[300px] rounded-[22px] overflow-hidden border border-[#E4DBFE] bg-[#F5F3FF]">
              <iframe
                title="TS Advertising Studio Location — Excellence Ground, Balaghat"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] sm:min-h-[300px] border-0"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
