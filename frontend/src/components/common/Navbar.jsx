import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  User,
  LogOut,
  Sparkles,
} from "lucide-react";
import horizontalLogo from "../../assets/ts-logo-horizontal-transparent.png";
import { useSite } from "../../context/SiteContext";
import { ServiceIcon } from "./Cards";
import SearchModal from "./SearchModal";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About & Team" },
  { to: "/services", label: "Services", hasDropdown: true },
  { to: "/portfolio", label: "Projects" },
  { to: "/clients", label: "Clients" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { services } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [visitor, setVisitor] = useState(() => {
    try {
      const raw = localStorage.getItem("ts_visitor_profile");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const syncVisitor = () => {
      try {
        const raw = localStorage.getItem("ts_visitor_profile");
        setVisitor(raw ? JSON.parse(raw) : null);
      } catch {
        setVisitor(null);
      }
    };
    window.addEventListener("ts:visitor-auth-changed", syncVisitor);
    return () => window.removeEventListener("ts:visitor-auth-changed", syncVisitor);
  }, []);

  const handleOpenAuth = () => {
    window.dispatchEvent(new Event("ts:open-auth-modal"));
  };

  const handleVisitorLogout = () => {
    localStorage.removeItem("ts_visitor_token");
    localStorage.removeItem("ts_visitor_profile");
    localStorage.removeItem("ts_visitor_unlocked_v2");
    setVisitor(null);
    window.dispatchEvent(new Event("ts:open-auth-modal"));
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-[#4033B9] via-[#594CE0] to-[#4033B9] border-b border-white/15 shadow-md">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="TS Advertising Home">
            <div className="bg-white px-3 py-1.5 rounded-xl shadow-xs flex items-center">
              <img
                src={horizontalLogo}
                alt="TS Advertising official logo"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-semibold transition ${
                        isActive
                          ? "bg-[#6D63EC] text-white shadow-sm ring-1 ring-white/25"
                          : "text-white/95 hover:text-white hover:bg-white/15"
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </NavLink>

                  {servicesOpen && services.length > 0 && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[590px]">
                      <div className="rounded-[24px] bg-white border-[1.5px] border-[#DFD6FE] shadow-[0_24px_56px_-14px_rgba(64,51,185,0.28)] overflow-hidden">
                        <div className="px-5 py-3 bg-[#FAF8FF] border-b border-[#EAE2FF] flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5B21B6]">
                            <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" /> Our Digital Services
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] hover:underline"
                          >
                            View All <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>

                        <div className="p-3 grid grid-cols-2 gap-1.5">
                          {services.map((svc) => (
                            <Link
                              key={svc._id}
                              to={`/services/${svc.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="group p-2.5 rounded-2xl hover:bg-[#F5F1FF] border border-transparent hover:border-[#DFD6FE] transition-all flex items-center gap-3"
                            >
                              <div className="w-10 h-10 rounded-xl bg-[#F4EFFF] text-[#6D28D9] group-hover:bg-gradient-to-br group-hover:from-[#6D28D9] group-hover:to-[#6254E8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                <ServiceIcon name={svc.icon} className="w-4.5 h-4.5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[13px] font-extrabold text-[#14102B] group-hover:text-[#5B21B6] truncate">
                                  {svc.title}
                                </p>
                                <p className="text-[11px] text-[#706B8E] line-clamp-1">
                                  {svc.shortDescription}
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#6D28D9] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </Link>
                          ))}
                        </div>

                        <div className="px-5 py-2.5 bg-[#FAF8FF] border-t border-[#EAE2FF] flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-medium text-[#4A4668]">
                            Looking for a custom package?
                          </span>
                          <Link
                            to="/get-a-quote"
                            onClick={() => setServicesOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white text-[11px] font-bold shadow-xs hover:opacity-95 transition"
                          >
                            Get a Quote <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#6D63EC] text-white shadow-sm ring-1 ring-white/25"
                        : "text-white/95 hover:text-white hover:bg-white/15"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition cursor-pointer"
              aria-label="Search site"
            >
              <Search className="w-4 h-4" />
            </button>

            {visitor ? (
              <button
                type="button"
                onClick={handleVisitorLogout}
                title="Sign out"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/25 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[80px] truncate">{visitor.name?.split(" ")[0] || "Account"}</span>
                <LogOut className="w-3 h-3 opacity-80" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleOpenAuth}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/25 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            <Link
              to="/get-a-quote"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 lg:px-5 py-2.5 rounded-full bg-white text-[#4033B9] text-sm font-bold shadow-sm hover:bg-[#F5F3FF] transition whitespace-nowrap"
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl border border-white/25 bg-white/10 text-white cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 bg-[#4033B9] px-4 py-4 space-y-1 max-h-[82vh] overflow-y-auto">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div key={item.to} className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <NavLink
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold ${
                          isActive ? "bg-[#6D63EC] text-white" : "text-white/90 hover:bg-white/15"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label="Toggle service list"
                      className="p-2.5 rounded-xl text-white/90 hover:bg-white/15 cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  {mobileServicesOpen && services.length > 0 && (
                    <div className="pl-3 pr-1 py-1 space-y-1 border-l border-white/20 ml-4">
                      {services.map((svc) => (
                        <Link
                          key={svc._id}
                          to={`/services/${svc.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-white/85 hover:bg-white/15"
                        >
                          <ServiceIcon name={svc.icon} className="w-3.5 h-3.5 text-[#E9E5FF] shrink-0" />
                          <span className="truncate">{svc.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive ? "bg-[#6D63EC] text-white" : "text-white/90 hover:bg-white/15"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <div className="pt-2 flex flex-col gap-2">
              {visitor ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleVisitorLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <LogOut className="w-4 h-4" /> Sign Out ({visitor.name?.split(" ")[0] || "Account"})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleOpenAuth();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <User className="w-4 h-4" /> Sign In / Create Account
                </button>
              )}
              <Link
                to="/get-a-quote"
                onClick={() => setMobileOpen(false)}
                className="block text-center px-4 py-3 rounded-xl bg-white text-[#4033B9] text-sm font-bold"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
