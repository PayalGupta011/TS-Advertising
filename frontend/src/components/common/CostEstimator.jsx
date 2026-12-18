import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Megaphone,
  Search,
  Share2,
  PenTool,
  PlaySquare,
  Infinity as InfinityIcon,
  Rocket,
  BarChart3,
  Layers,
  Calendar,
  User,
  Mail,
  Phone,
  Send,
  ArrowUpRight,
  Check,
  Loader2,
} from "lucide-react";
import api from "../../services/api";

const SERVICE_OPTIONS = [
  { id: "Web Development", icon: Code2, effort: 3 },
  { id: "App Development", icon: Smartphone, effort: 4 },
  { id: "Digital Marketing", icon: Megaphone, effort: 2 },
  { id: "SEO", icon: Search, effort: 2 },
  { id: "Social Media", icon: Share2, effort: 2 },
  { id: "Graphic Designing", icon: PenTool, effort: 1 },
  { id: "Video & Content", icon: PlaySquare, effort: 2 },
  { id: "Meta Ads & Paid Ads", icon: InfinityIcon, effort: 2 },
];

const PROJECT_GOALS = [
  { id: "Launch", label: "Launch", icon: Rocket, weeksAdd: 1 },
  { id: "Grow", label: "Grow", icon: BarChart3, weeksAdd: 2 },
  { id: "Custom", label: "Custom", icon: Layers, weeksAdd: 4 },
];

export default function CostEstimator() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedServices, setSelectedServices] = useState(["Web Development", "App Development"]);
  const [projectGoal, setProjectGoal] = useState("Grow");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalEffort = selectedServices.reduce((acc, s) => {
    const found = SERVICE_OPTIONS.find((opt) => opt.id === s);
    return acc + (found ? found.effort : 1);
  }, 0);
  const goalObj = PROJECT_GOALS.find((g) => g.id === projectGoal) || PROJECT_GOALS[1];
  const minWeeks = selectedServices.length ? Math.max(2, totalEffort + goalObj.weeksAdd - 2) : 0;
  const maxWeeks = selectedServices.length ? minWeeks + 3 : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedServices.length) {
      setFeedback({ type: "error", text: "Please select at least one service." });
      return;
    }
    setSubmitting(true);
    setFeedback({ type: "", text: "" });
    try {
      await api.post("/enquiries", {
        type: "estimator",
        name: form.name,
        email: form.email,
        phone: form.phone,
        serviceInterested: selectedServices.join(", "),
        servicesSelected: selectedServices,
        projectDescription: `Project scope estimate requested for: ${selectedServices.join(", ")} (Goal: ${projectGoal}).`,
        estimatorSummary: {
          scopeLevel: projectGoal,
          addons: [],
          notes: `Estimated timeline guide: ${minWeeks}–${maxWeeks} Weeks`,
        },
        sourcePage: "estimator",
      });
      setFeedback({
        type: "success",
        text: "Scope request sent! Our team will share a custom proposal shortly.",
      });
      setForm({ name: "", email: "", phone: "" });
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Section Title Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#B7A9F7]" />
          <span className="px-4 py-1.5 rounded-full bg-[#EFEAFF] text-[#4033B9] text-xs font-bold tracking-wide">
            Project Estimator
          </span>
          <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#B7A9F7]" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1A1446] tracking-tight leading-tight">
          Build Your Project Scope
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#4A4668]">
          Select services, set your project goal, and request a custom proposal.
        </p>
      </motion.div>

      {/* Two-Column Scope Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Selection Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8 rounded-[28px] bg-white border-[1.5px] border-[#C8BDFB] p-6 sm:p-8 shadow-[0_14px_40px_-16px_rgba(64,51,185,0.14)] flex flex-col justify-between"
        >
          <div>
            {/* Step 1 */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full ts-gradient-primary text-white text-xs font-extrabold flex items-center justify-center shadow-xs">
                  1
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#1A1446]">Select Services</h3>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-[#F5F2FF] text-[#4033B9] text-xs font-semibold">
                Choose one or more
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SERVICE_OPTIONS.map((svc) => {
                const active = selectedServices.includes(svc.id);
                const IconComp = svc.icon;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    className={`relative rounded-2xl border px-3.5 py-3.5 flex items-center gap-2.5 text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? "border-[#6254E8] bg-[#FAF8FF] shadow-[0_8px_20px_-10px_rgba(98,84,232,0.28)]"
                        : "border-[#ECE8FB] bg-white hover:border-[#C8BDFB] hover:-translate-y-0.5"
                    }`}
                  >
                    {active && (
                      <span className="absolute top-2 right-2 w-4.5 h-4.5 rounded-full bg-[#6254E8] text-white flex items-center justify-center shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    <div className="w-9 h-9 rounded-xl bg-[#F3EFFF] text-[#6254E8] flex items-center justify-center shrink-0">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-xs sm:text-[13px] font-bold text-[#1A1446] leading-tight pr-3">
                      {svc.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="my-6 border-t border-[#F0ECFC]" />

          {/* Step 2 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-7 rounded-full ts-gradient-primary text-white text-xs font-extrabold flex items-center justify-center shadow-xs">
                2
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1A1446]">Project Goal</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {PROJECT_GOALS.map((goal) => {
                const active = projectGoal === goal.id;
                const IconComp = goal.icon;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setProjectGoal(goal.id)}
                    className={`relative rounded-2xl border px-4 py-3.5 flex items-center gap-3 text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? "border-[#6254E8] bg-[#FAF8FF] shadow-[0_8px_20px_-10px_rgba(98,84,232,0.28)]"
                        : "border-[#ECE8FB] bg-white hover:border-[#C8BDFB] hover:-translate-y-0.5"
                    }`}
                  >
                    {active && (
                      <span className="absolute top-2.5 right-2.5 w-4.5 h-4.5 rounded-full bg-[#6254E8] text-white flex items-center justify-center shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    <div className="w-9 h-9 rounded-xl bg-[#F3EFFF] text-[#6254E8] flex items-center justify-center shrink-0">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-sm font-bold text-[#1A1446]">{goal.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Summary & Lead Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-4 rounded-[28px] bg-[#F5F1FF] border-[1.5px] border-[#C8BDFB] p-6 sm:p-7 shadow-[0_14px_40px_-16px_rgba(64,51,185,0.16)] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl ts-gradient-primary text-white flex items-center justify-center shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1A1446]">Your Selection</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-2xl bg-white border border-[#EAE5FA] px-3.5 py-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F5F2FF] text-[#6254E8] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#6254E8]">Services</p>
                  <p className="text-sm font-extrabold text-[#1A1446] truncate">
                    {selectedServices.length} Selected
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#EAE5FA] px-3.5 py-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F5F2FF] text-[#6254E8] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#6254E8]">Timeline</p>
                  <p className="text-sm font-extrabold text-[#1A1446] truncate">
                    {selectedServices.length ? `${minWeeks}–${maxWeeks} Weeks` : "Select scope"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E0FA] focus-within:border-[#6254E8]">
              <User className="w-4 h-4 text-[#706B8E] shrink-0" />
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent text-sm text-[#1A1446] placeholder:text-[#706B8E] outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E0FA] focus-within:border-[#6254E8]">
              <Mail className="w-4 h-4 text-[#706B8E] shrink-0" />
              <input
                type="email"
                required
                placeholder="Work Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent text-sm text-[#1A1446] placeholder:text-[#706B8E] outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E0FA] focus-within:border-[#6254E8]">
              <Phone className="w-4 h-4 text-[#706B8E] shrink-0" />
              <input
                type="text"
                placeholder="Phone / WhatsApp"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-transparent text-sm text-[#1A1446] placeholder:text-[#706B8E] outline-none"
              />
            </div>

            {feedback.text && (
              <p
                className={`text-xs font-medium px-3 py-2 rounded-xl ${
                  feedback.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full ts-gradient-primary text-white font-semibold text-sm flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{submitting ? "Sending..." : "Request Custom Proposal"}</span>
              {!submitting && <ArrowUpRight className="w-4 h-4" />}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
