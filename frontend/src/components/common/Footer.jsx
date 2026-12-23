import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, ArrowRight, Loader2 } from "lucide-react";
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
    <footer className="bg-white border-t border-[#E4DDFB] text-[#4033B9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link to="/" className="inline-flex items-center">
                <img
                  src={horizontalLogo}
                  alt="TS Advertising official logo"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>

              <div className="flex lg:hidden items-center gap-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TS Advertising on Instagram"
                  className="w-9 h-9 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                {settings?.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    aria-label="Email TS Advertising"
                    className="w-9 h-9 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm font-extrabold text-[#4033B9]">
              {settings?.tagline || "We Build Brands. We Create Digital Experiences."}
            </p>
            <p className="text-xs sm:text-sm text-[#4033B9]/80 leading-relaxed max-w-sm font-medium">
              Full-service digital marketing, creative design, and IT solutions agency helping brands build trust and grow online.
            </p>
            <p className="inline-flex items-start gap-2 text-xs font-semibold text-[#4033B9]/85">
              <MapPin className="w-3.5 h-3.5 text-[#6D28D9] shrink-0 mt-0.5" />
              <span>
                {settings?.address && !settings.address.toLowerCase().includes("add office city")
                  ? settings.address.replace(/^\[Editable Placeholder\]\s*/i, "").trim()
                  : "Balaghat, Front of Excellence Ground, 481001"}
              </span>
            </p>

            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="TS Advertising on Instagram"
                className="w-10 h-10 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              {settings?.socialLinks?.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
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
                  className="w-10 h-10 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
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
                  className="w-10 h-10 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
                >
                  <FaYoutube className="w-4 h-4" />
                </a>
              )}
              {settings?.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  aria-label="Email TS Advertising"
                  className="w-10 h-10 rounded-xl bg-[#F5F2FF] border border-[#DCD2FF] text-[#4033B9] flex items-center justify-center hover:bg-gradient-to-r hover:from-[#4033B9] hover:to-[#594CE0] hover:text-white transition"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Agency Links (Left Half on Mobile) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4033B9]">Agency</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#4033B9]/85">
              <li><Link to="/about" className="hover:text-[#594CE0] transition">About &amp; Team</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#594CE0] transition">Our Projects</Link></li>
              <li><Link to="/clients" className="hover:text-[#594CE0] transition">Our Clients</Link></li>
              <li><Link to="/get-a-quote" className="hover:text-[#594CE0] transition">Get a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-[#594CE0] transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services Links (Right Half on Mobile) */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4033B9]">Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#4033B9]/85">
              {services.slice(0, 4).map((svc) => (
                <li key={svc._id}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-[#594CE0] transition line-clamp-1">
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="font-extrabold text-[#4033B9] hover:text-[#594CE0] hover:underline inline-flex items-center gap-1">
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Card */}
          <div className="col-span-2 lg:col-span-3 rounded-2xl bg-[#FAF8FF] border border-[#DFD6FE] p-4 sm:p-5 space-y-3.5 shadow-[0_12px_30px_-16px_rgba(64,51,185,0.14)]">
            <div className="flex items-center gap-3">
              <img
                src={badgeLogo}
                alt="TS Advertising badge"
                className="w-10 h-10 rounded-full object-contain border border-[#DCD2FF] bg-white p-0.5 shrink-0"
              />
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#4033B9]">
                  Newsletter
                </h4>
                <p className="text-[11.5px] font-medium text-[#4033B9]/75">Growth insights &amp; updates</p>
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
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD2FF] text-[#4033B9] placeholder:text-[#706B8E] text-xs sm:text-sm outline-none focus:border-[#4033B9]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4033B9] via-[#594CE0] to-[#4033B9] text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer disabled:opacity-60 shrink-0 shadow-xs"
                  aria-label="Subscribe"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {statusMsg.text && (
                <p
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
                    statusMsg.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                      : "bg-rose-50 border border-rose-200 text-rose-700"
                  }`}
                >
                  {statusMsg.text}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#EAE2FF] flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#4033B9]/85">
          <p>© {new Date().getFullYear()} TS Advertising. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link to="/get-a-quote" className="hover:text-[#594CE0] transition">Get a Quote</Link>
            <a href="/sitemap.xml" className="hover:text-[#594CE0] transition">Sitemap</a>
            <Link to="/admin/login" className="hover:text-[#594CE0] transition">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
