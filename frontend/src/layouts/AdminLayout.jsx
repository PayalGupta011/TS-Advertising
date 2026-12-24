import { Suspense, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Building2,
  FolderKanban,
  BookOpen,
  MessageSquareQuote,
  FileText,
  Inbox,
  Users,
  FileEdit,
  SearchCheck,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import horizontalLogo from "../assets/ts-logo-horizontal-transparent.png";
import { useAuth } from "../context/AuthContext";
import ErrorBoundary from "../components/common/ErrorBoundary";
import badgeLogo from "../assets/ts-logo-badge.png";

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/enquiries", label: "Enquiries & Leads", icon: Inbox },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/clients", label: "Clients", icon: Building2 },
  { to: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
  { to: "/admin/case-studies", label: "Case Studies", icon: BookOpen },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/blogs", label: "Blogs & Insights", icon: FileText },
  { to: "/admin/team", label: "Team Members", icon: Users },
  { to: "/admin/media", label: "Media Library", icon: ImageIcon },
  { to: "/admin/content", label: "Website Content", icon: FileEdit },
  { to: "/admin/seo", label: "SEO & Analytics", icon: SearchCheck },
  { to: "/admin/settings", label: "General Settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#F7F7FB] text-[#1E1B3A] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1E1B3A]/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-[#E8E5F8] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-18 px-5 border-b border-[#E8E5F8] flex items-center justify-between">
          <Link to="/admin" className="flex items-center">
            <img src={horizontalLogo} alt="TS Advertising" className="h-8 w-auto object-contain" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#706B8E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3.5 space-y-1">
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "ts-gradient-primary text-white shadow-sm"
                    : "text-[#4A4668] hover:bg-[#F5F3FF] hover:text-[#6254E8]"
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#E8E5F8] space-y-2">
          <div className="px-3 py-2 rounded-xl bg-[#F5F3FF]">
            <p className="text-xs font-bold text-[#1E1B3A] truncate">{user?.name}</p>
            <p className="text-[11px] text-[#706B8E] truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[#E8E5F8] text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-18 bg-white border-b border-[#E8E5F8] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E8E5F8] text-[#1E1B3A]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm font-bold text-[#4033B9]">TS Advertising CMS</p>
          </div>
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-xs font-semibold hover:bg-[#E9E5FF] transition"
          >
            View Live Website <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <ErrorBoundary resetKey={pathname}>
            <Suspense
              fallback={
                <div className="min-h-[50vh] flex items-center justify-center">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[3px] border-[#E9E5FF] border-t-[#6D28D9] animate-spin" />
                    <img src={badgeLogo} alt="TS Advertising" className="w-7 h-7 object-contain" />
                  </div>
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
