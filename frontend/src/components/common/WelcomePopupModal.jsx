import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import horizontalLogo from "../../assets/ts-logo-horizontal-transparent.png";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

const VISITOR_STORAGE_KEY = "ts_visitor_unlocked_v2";

export default function WelcomePopupModal() {
  const navigate = useNavigate();
  const { user, loading: authLoading, login } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("signin"); // "signin" | "signup" | "admin"
  const [showPass, setShowPass] = useState(false);
  const [signupForm, setSignupForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [signinForm, setSigninForm] = useState({ email: "", password: "" });
  const [adminForm, setAdminForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const handleManualOpen = () => {
      setError("");
      setSuccessMsg("");
      setOpen(true);
    };
    window.addEventListener("ts:open-auth-modal", handleManualOpen);
    return () => window.removeEventListener("ts:open-auth-modal", handleManualOpen);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || authLoading) return;
    const hasVisitorSession = Boolean(
      localStorage.getItem("ts_visitor_token") && localStorage.getItem(VISITOR_STORAGE_KEY)
    );
    if (user || hasVisitorSession) {
      return;
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [user, authLoading]);

  const unlockWebsite = (msg, visitorProfile = null) => {
    localStorage.setItem(VISITOR_STORAGE_KEY, "1");
    if (visitorProfile) {
      localStorage.setItem("ts_visitor_profile", JSON.stringify(visitorProfile));
    }
    window.dispatchEvent(new Event("ts:visitor-auth-changed"));
    setSuccessMsg(msg);
    setTimeout(() => {
      setOpen(false);
    }, 850);
  };

  const handleVisitorSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (signupForm.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (signupForm.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/visitor-auth/register", {
        name: signupForm.name.trim(),
        email: signupForm.email.trim(),
        phone: signupForm.phone.trim(),
        password: signupForm.password,
      });
      if (res.data?.data?.token) {
        localStorage.setItem("ts_visitor_token", res.data.data.token);
      }
      unlockWebsite(
        res.data.message || "Account created! Welcome to TS Advertising.",
        res.data?.data?.visitor || { name: signupForm.name.trim(), email: signupForm.email.trim() }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVisitorSignin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api.post("/visitor-auth/login", {
        email: signinForm.email.trim(),
        password: signinForm.password,
      });
      if (res.data?.data?.token) {
        localStorage.setItem("ts_visitor_token", res.data.data.token);
      }
      unlockWebsite(
        res.data.message || "Signed in! Welcome back to TS Advertising.",
        res.data?.data?.visitor || { email: signinForm.email.trim() }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(adminForm.email, adminForm.password);
      localStorage.setItem(VISITOR_STORAGE_KEY, "1");
      setOpen(false);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setError("");
    setSuccessMsg("");
    setShowPass(false);
  };

  const titles = {
    signin: {
      heading: "Sign In to Continue",
      sub: "Welcome back! Sign in with your registered email & password.",
    },
    signup: {
      heading: "Create Your Account",
      sub: "New here? Register once to explore our services, projects & clients.",
    },
    admin: {
      heading: "Admin Portal Sign In",
      sub: "Authorized TS Advertising team access only.",
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#1A1446]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-[28px] bg-white border-[1.5px] border-[#C8BDFB] shadow-[0_30px_70px_-16px_rgba(64,51,185,0.45)]"
          >
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-[#4033B9] via-[#594CE0] to-[#4033B9] px-5 sm:px-6 pt-5 pb-6 text-white">
              <div className="inline-flex bg-white px-3 py-1.5 rounded-xl shadow-xs mb-3.5">
                <img
                  src={horizontalLogo}
                  alt="TS Advertising"
                  className="h-6 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E9E5FF]">
                <Sparkles className="w-3.5 h-3.5" /> Welcome to TS Advertising
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                {titles[tab].heading}
              </h2>
              <p className="text-xs text-[#E9E5FF] mt-1">{titles[tab].sub}</p>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {/* 3-Mode Switch Tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F5F2FF] border border-[#D8CEFC]">
                {[
                  { id: "signin", label: "Sign In" },
                  { id: "signup", label: "Create Account" },
                  { id: "admin", label: "Admin" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchTab(item.id)}
                    className={`py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                      tab === item.id
                        ? "bg-white text-[#4033B9] shadow-xs"
                        : "text-[#706B8E] hover:text-[#1A1446]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {tab === "signin" && (
                <form onSubmit={handleVisitorSignin} className="space-y-3">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Mail className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Your Email *"
                      value={signinForm.email}
                      onChange={(e) => setSigninForm({ ...signinForm, email: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Lock className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      placeholder="Password *"
                      value={signinForm.password}
                      onChange={(e) => setSigninForm({ ...signinForm, password: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label="Toggle password visibility"
                      className="text-[#706B8E] hover:text-[#4033B9] cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  {successMsg && (
                    <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{successMsg}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full ts-gradient-primary text-white text-sm font-semibold flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {submitting ? "Signing In..." : "Sign In & Enter Website"}
                    {!submitting && <ArrowRight className="w-4 h-4" />}
                  </button>

                  <p className="text-center text-xs text-[#4A4668] pt-1">
                    New to TS Advertising?{" "}
                    <button
                      type="button"
                      onClick={() => switchTab("signup")}
                      className="font-bold text-[#6254E8] hover:underline cursor-pointer"
                    >
                      Create Free Account →
                    </button>
                  </p>
                </form>
              )}

              {tab === "signup" && (
                <form onSubmit={handleVisitorSignup} className="space-y-3">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <User className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type="text"
                      required
                      minLength={2}
                      placeholder="Full Name *"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Mail className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Phone className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type="tel"
                      required
                      minLength={7}
                      placeholder="Phone / WhatsApp Number *"
                      value={signupForm.phone}
                      onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Lock className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="Create Password (min 6 chars) *"
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label="Toggle password visibility"
                      className="text-[#706B8E] hover:text-[#4033B9] cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  {successMsg && (
                    <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{successMsg}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full ts-gradient-primary text-white text-sm font-semibold flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {submitting ? "Creating Account..." : "Create Account & Enter"}
                    {!submitting && <ArrowRight className="w-4 h-4" />}
                  </button>

                  <p className="text-center text-xs text-[#4A4668] pt-1">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchTab("signin")}
                      className="font-bold text-[#6254E8] hover:underline cursor-pointer"
                    >
                      Sign In →
                    </button>
                  </p>
                </form>
              )}

              {tab === "admin" && (
                <form onSubmit={handleAdminLogin} className="space-y-3">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Mail className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Admin Email *"
                      value={adminForm.email}
                      onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
                    <Lock className="w-4 h-4 text-[#706B8E] shrink-0" />
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      placeholder="Admin Password *"
                      value={adminForm.password}
                      onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label="Toggle password visibility"
                      className="text-[#706B8E] hover:text-[#4033B9] cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full ts-gradient-primary text-white text-sm font-semibold flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {submitting ? "Signing In..." : "Sign In to Admin Dashboard"}
                    {!submitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              )}

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#706B8E] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6254E8]" />
                Secure session • Your details stay private
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
