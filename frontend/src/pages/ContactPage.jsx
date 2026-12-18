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
  Building2,
  ArrowRight,
  Layers,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { useSite } from "../context/SiteContext";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceInterested: z.string().optional(),
  budgetRange: z.string().optional(),
  projectDescription: z.string().min(10, "Please share at least 10 characters about your project"),
});

const cleanAddress = (addr = "") =>
  String(addr || "").replace(/^\[Editable Placeholder\]\s*/i, "").trim();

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
      phone: "",
      company: "",
      serviceInterested: "",
      budgetRange: "",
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

  const rawWa = (settings?.whatsappNumber || "").replace(/[^0-9]/g, "");
  const displayAddress = cleanAddress(settings?.address);
  const instagramUrl = settings?.socialLinks?.instagram || "https://www.instagram.com/tsadvertising.in/";

  return (
    <>
      <SeoHead
        pageKey="contact"
        title="Contact Us | TS Advertising"
        description="Get in touch with TS Advertising for websites, mobile apps, social media management, SEO, and Meta Ads."
        canonicalPath="/contact"
      />

      {/* Editorial Hero */}
      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-10 sm:py-14 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 text-center max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DCD2FF] text-xs font-bold uppercase tracking-wider text-[#4033B9] shadow-xs mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" />
              Contact Us
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#14102B] leading-tight tracking-[-0.01em]">
              Let’s Talk About Your{" "}
              <span className="relative inline-block pb-2">
                <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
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
            <p className="mt-3 text-sm sm:text-base text-[#4A4668]">
              Share your requirements below and our team will respond promptly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 relative rounded-[30px] bg-gradient-to-br from-[#F6F3FF] via-white to-[#EFEAFF] border-[1.5px] border-[#DFD6FE] p-6 sm:p-8 space-y-5 shadow-[0_18px_46px_-18px_rgba(98,84,232,0.18)] overflow-hidden"
          >
            <svg
              viewBox="0 0 200 100"
              className="pointer-events-none absolute top-0 right-0 w-36 h-24 opacity-80"
              fill="none"
              preserveAspectRatio="none"
            >
              <path d="M28,0 C76,38 134,12 200,66 L200,0 Z" fill="#EAE2FF" />
            </svg>

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#DCD2FF] text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9] mb-2">
                Quick Connect
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#14102B]">
                Direct Channels
              </h2>
              <p className="text-xs sm:text-sm text-[#4A4668] mt-1">
                Reach out via call, email, Instagram, or WhatsApp anytime.
              </p>
            </div>

            <div className="relative z-10 space-y-3">
              {settings?.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border-[1.4px] border-[#E6DFFA] hover:border-[#6D28D9] shadow-xs hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">Email</p>
                    <p className="text-sm font-extrabold text-[#14102B] truncate">{settings.contactEmail}</p>
                  </div>
                </a>
              )}

              {(settings?.contactPhone || rawWa) && (
                <a
                  href={`tel:${settings?.contactPhone || "8815800927"}`}
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border-[1.4px] border-[#E6DFFA] hover:border-[#6D28D9] shadow-xs hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">Phone</p>
                    <p className="text-sm font-extrabold text-[#14102B]">
                      {settings?.contactPhone || "+91 8815800927"}
                    </p>
                  </div>
                </a>
              )}

              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border-[1.4px] border-[#E6DFFA] hover:border-[#6D28D9] shadow-xs hover:-translate-y-0.5 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <FaInstagram className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">Instagram</p>
                  <p className="text-sm font-extrabold text-[#14102B]">@tsadvertising.in</p>
                </div>
              </a>

              {displayAddress && !displayAddress.toLowerCase().includes("add office city") && (
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border-[1.4px] border-[#E6DFFA]">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">Location</p>
                    <p className="text-sm font-extrabold text-[#14102B]">{displayAddress}</p>
                  </div>
                </div>
              )}

              <a
                href={`https://wa.me/${rawWa ? (rawWa.length === 10 ? `91${rawWa}` : rawWa) : "918815800927"}`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-[0_10px_22px_-8px_rgba(5,150,105,0.45)] transition"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp (8815800927)
              </a>
            </div>

            <div className="relative z-10 pt-3 border-t border-[#E6E0FA]">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] hover:underline"
              >
                Prefer a 3-step quote? Open Quote Builder <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="relative rounded-[30px] border-[1.5px] border-[#DFD6FE] bg-white p-6 sm:p-9 shadow-[0_20px_54px_-18px_rgba(98,84,232,0.18)] space-y-5 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F2EEFE]">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6D28D9]">
                    Project Enquiry
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#14102B] mt-0.5">
                    Send an Enquiry
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">Full Name *</label>
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6254E8]/10 transition">
                    <User className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      {...register("name")}
                      placeholder="Your name"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                  {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">Email Address *</label>
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6254E8]/10 transition">
                    <Mail className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="you@company.com"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">Phone / WhatsApp</label>
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6254E8]/10 transition">
                    <Phone className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      {...register("phone")}
                      placeholder="+91 ..."
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">Company / Brand</label>
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6254E8]/10 transition">
                    <Building2 className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      {...register("company")}
                      placeholder="Your business name"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">
                    Select Service
                  </label>
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6254E8]/10 transition">
                    <Layers className="w-4 h-4 text-[#6254E8] shrink-0" />
                    <select
                      {...register("serviceInterested")}
                      className="w-full bg-transparent text-sm outline-none cursor-pointer"
                    >
                      <option value="">Choose a service...</option>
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
                  <label className="block text-xs font-bold text-[#1A1446] mb-1.5">
                    Budget Range (Optional)
                  </label>
                  <select
                    {...register("budgetRange")}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8] focus:bg-white cursor-pointer"
                  >
                    <option value="">Prefer to discuss</option>
                    <option value="Starter / Under ₹25,000">Starter / Under ₹25,000</option>
                    <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
                    <option value="₹75,000 – ₹2,00,000">₹75,000 – ₹2,00,000</option>
                    <option value="₹2,00,000+ / Retainer">₹2,00,000+ / Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1446] mb-1.5">
                  Project Description *
                </label>
                <textarea
                  {...register("projectDescription")}
                  rows={4}
                  placeholder="Tell us about your project goals and timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8] focus:bg-white focus:ring-4 focus:ring-[#6254E8]/10 transition"
                />
                {errors.projectDescription && (
                  <p className="text-xs text-rose-600 mt-1">{errors.projectDescription.message}</p>
                )}
              </div>

              {submitState.message && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-semibold ${
                    submitState.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {submitState.type === "success" && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  <span>{submitState.message}</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full ts-gradient-primary text-white font-semibold text-sm inline-flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
