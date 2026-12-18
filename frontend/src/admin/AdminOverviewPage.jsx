import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  FolderKanban,
  Briefcase,
  Inbox,
  BellRing,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";
import api from "../services/api";
import { ErrorBanner } from "../components/common/StateViews";

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard/overview")
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white border border-[#E8E5F8]" />
        ))}
      </div>
    );
  }

  if (error) return <ErrorBanner message={error} />;

  const c = data?.counts || {};
  const cards = [
    { label: "Total Clients", value: c.totalClients ?? 0, icon: Building2, to: "/admin/clients" },
    { label: "Total Projects", value: c.totalProjects ?? 0, icon: FolderKanban, to: "/admin/portfolio" },
    { label: "Total Services", value: c.totalServices ?? 0, icon: Briefcase, to: "/admin/services" },
    { label: "Total Enquiries", value: c.totalEnquiries ?? 0, icon: Inbox, to: "/admin/enquiries" },
    { label: "New Enquiries", value: c.newEnquiries ?? 0, icon: BellRing, to: "/admin/enquiries", highlight: true },
    { label: "Published Blogs", value: c.publishedBlogs ?? 0, icon: FileText, to: "/admin/blogs" },
    { label: "Subscribers", value: c.totalSubscribers ?? 0, icon: Users, to: "/admin/settings" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B3A]">Dashboard Overview</h1>
        <p className="text-sm text-[#4A4668] mt-1">
          Live metrics directly from your MongoDB Atlas database.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className={`rounded-2xl p-5 border transition hover:-translate-y-0.5 ${
              card.highlight
                ? "ts-gradient-primary text-white border-transparent ts-glow"
                : "bg-white border-[#E8E5F8] ts-card-shadow"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  card.highlight ? "text-[#E9E5FF]" : "text-[#706B8E]"
                }`}
              >
                {card.label}
              </span>
              <card.icon className={`w-5 h-5 ${card.highlight ? "text-white" : "text-[#6254E8]"}`} />
            </div>
            <p className={`mt-3 text-3xl font-extrabold ${card.highlight ? "text-white" : "text-[#1E1B3A]"}`}>
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E8E5F8] p-6 ts-card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-[#1E1B3A]">Recent Enquiries</h2>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6254E8]"
            >
              Manage All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {data?.recentEnquiries?.length ? (
            <div className="divide-y divide-[#F0EEFA]">
              {data.recentEnquiries.map((enq) => (
                <div key={enq._id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[#1E1B3A] truncate">
                      {enq.name} {enq.company ? `• ${enq.company}` : ""}
                    </p>
                    <p className="text-xs text-[#706B8E] truncate">
                      {enq.serviceInterested || enq.type} — {enq.email}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase bg-[#F5F3FF] text-[#4033B9] shrink-0">
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#706B8E] py-6 text-center">No enquiries received yet.</p>
          )}
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E8E5F8] p-6 ts-card-shadow space-y-4">
          <h2 className="text-lg font-extrabold text-[#1E1B3A]">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-2.5">
            {[
              { label: "+ Add New Client Profile", to: "/admin/clients" },
              { label: "+ Add Portfolio Project", to: "/admin/portfolio" },
              { label: "+ Publish Blog Article", to: "/admin/blogs" },
              { label: "+ Upload Brand / Project Media", to: "/admin/media" },
              { label: "Edit Homepage Content & Stats", to: "/admin/content" },
            ].map((act) => (
              <Link
                key={act.label}
                to={act.to}
                className="px-4 py-3 rounded-xl bg-[#F7F7FB] hover:bg-[#F5F3FF] border border-[#E8E5F8] text-sm font-semibold text-[#1E1B3A] hover:text-[#6254E8] transition"
              >
                {act.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
