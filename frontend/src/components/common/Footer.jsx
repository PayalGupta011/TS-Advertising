import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, Loader2 } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import horizontalLogo from "../../assets/ts-logo-horizontal-transparent.png";
import badgeLogo from "../../assets/ts-logo-badge.png";
import { useSite } from "../../context/SiteContext";
import api from "../../services/api";

export default function Footer() {
  const { settings, services } = useSite();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatusMsg({ type: "", text: "" });
    try {
      const res = await api.post("/newsletter/subscribe", { email: email.trim(), source: "footer" });
      setStatusMsg({ type: "success", text: res.data.message });
      setEmail("");
    } catch (err) {
      setStatusMsg({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const instagramUrl = settings?.socialLinks?.instagram || "https://www.instagram.com/tsadvertising.in/";

  return (
    <footer className="bg-gradient-to-r from-[#4033B9] via-[#594CE0] to-[#4033B9] border-t border-white/15 text-white">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link to="/" className="inline-flex bg-white px-3.5 py-2 rounded-xl shadow-xs">
                <img
                  src={horizontalLogo}
                  alt="TS Advertising official logo"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>

              <div className="flex lg:hidden items-center gap-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TS Advertising on Instagram"
                  className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                {settings?.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    aria-label="Email TS Advertising"
                    className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm font-bold text-[#E9E5FF]">
              {settings?.tagline || "We Build Brands. We Create Digital Experiences."}
            </p>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-sm">
              Full-service digital marketing, creative design, and IT solutions agency helping brands build trust and grow online.
            </p>

            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="TS Advertising on Instagram"
                className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              {settings?.socialLinks?.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                >
                  <FaFacebookF className="w-4 h-4" />
                </a>
              )}
              {settings?.socialLinks?.linkedin && (
                <a
                  href={settings.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                >
                  <FaLinkedinIn className="w-4 h-4" />
                </a>
              )}
              {settings?.socialLinks?.youtube && (
                <a
                  href={settings.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                >
                  <FaYoutube className="w-4 h-4" />
                </a>
              )}
              {settings?.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  aria-label="Email TS Advertising"
                  className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#4033B9] transition"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Agency Links (Left Half on Mobile) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E9E5FF]">Agency</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              <li><Link to="/about" className="hover:text-white transition">About &amp; Team</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition">Our Projects</Link></li>
              <li><Link to="/clients" className="hover:text-white transition">Our Clients</Link></li>
              <li><Link to="/get-a-quote" className="hover:text-white transition">Get a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services Links (Right Half on Mobile) */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E9E5FF]">Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              {services.slice(0, 4).map((svc) => (
                <li key={svc._id}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-white transition line-clamp-1">
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="font-bold text-white hover:underline inline-flex items-center gap-1">
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Card */}
          <div className="col-span-2 lg:col-span-3 rounded-2xl bg-white/10 border border-white/20 p-4 sm:p-5 space-y-3.5 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <img
                src={badgeLogo}
                alt="TS Advertising badge"
                className="w-10 h-10 rounded-full object-contain border border-white/40 bg-white p-0.5 shrink-0"
              />
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#E9E5FF]">
                  Newsletter
                </h4>
                <p className="text-[11.5px] text-white/80">Growth insights &amp; updates</p>
              </div>
            </div>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white text-[#1E1B3A] placeholder:text-[#706B8E] text-xs sm:text-sm outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl bg-[#2F238F] border border-white/25 text-white text-sm font-semibold hover:bg-[#231973] transition cursor-pointer disabled:opacity-60 shrink-0"
                  aria-label="Subscribe"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {statusMsg.text && (
                <p
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg ${
                    statusMsg.type === "success"
                      ? "bg-emerald-500/20 text-emerald-100"
                      : "bg-rose-500/20 text-rose-100"
                  }`}
                >
                  {statusMsg.text}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-white/85">
          <p>© {new Date().getFullYear()} TS Advertising. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link to="/get-a-quote" className="hover:text-white transition">Get a Quote</Link>
            <a href="/sitemap.xml" className="hover:text-white transition">Sitemap</a>
            <Link to="/admin/login" className="hover:text-white transition">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
