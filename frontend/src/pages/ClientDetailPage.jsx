import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { ProjectCard } from "../components/common/Cards";
import { ErrorBanner } from "../components/common/StateViews";

export default function ClientDetailPage() {
  const { slug } = useParams();
  const [client, setClient] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadClient = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/clients/${slug}`);
        const c = res.data.data;
        if (!active) return;
        setClient(c);

        const projRes = await api.get(`/projects?search=${encodeURIComponent(c.name)}&limit=6`);
        if (active) {
          setProjects(
            (projRes.data.data || []).filter(
              (p) => p.client?._id === c._id || p.clientName?.toLowerCase() === c.name.toLowerCase()
            )
          );
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadClient();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 animate-pulse space-y-6">
        <div className="h-20 w-20 rounded-2xl bg-[#E9E5FF]" />
        <div className="h-10 w-1/2 rounded bg-[#F5F3FF]" />
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-6">
        <ErrorBanner message={error || "Client profile not found"} />
        <Link to="/clients" className="inline-flex items-center gap-2 font-semibold text-[#6254E8]">
          <ArrowLeft className="w-4 h-4" /> Back to Clients
        </Link>
      </div>
    );
  }

  const allServices = [
    ...(client.servicesProvided || []).map((s) => s.title || s),
    ...(client.serviceLabels || []),
  ];

  return (
    <>
      <SeoHead
        title={`${client.name} | TS Advertising Client Profile`}
        description={client.shortDescription || `${client.name} — ${client.category} partner of TS Advertising.`}
        canonicalPath={`/clients/${client.slug}`}
      />

      <section className="ts-gradient-hero py-14 sm:py-20 border-b border-[#E8E5F8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/clients"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4033B9] hover:text-[#6254E8] mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> All Clients
          </Link>

          <div className="rounded-3xl bg-white border border-[#E8E5F8] p-7 sm:p-10 ts-card-shadow flex flex-col md:flex-row items-start md:items-center gap-7">
            <div className="w-24 h-24 rounded-2xl bg-[#F7F7FB] border border-[#E8E5F8] p-3 flex items-center justify-center shrink-0">
              {client.logo ? (
                <img src={client.logo} alt={`${client.name} logo`} className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="text-2xl font-extrabold text-[#6254E8]">
                  {client.name?.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div className="flex-1">
              <span className="inline-block px-3 py-1 rounded-full bg-[#E9E5FF] text-[#4033B9] text-xs font-bold mb-2">
                {client.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B3A]">{client.name}</h1>
              {client.shortDescription && (
                <p className="mt-2.5 text-base text-[#4A4668] leading-relaxed">{client.shortDescription}</p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {client.websiteUrl && (
                  <a
                    href={client.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl ts-gradient-primary text-white text-xs font-semibold"
                  >
                    Official Website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {client.socialLinks?.instagram && (
                  <a
                    href={client.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                )}
                {client.socialLinks?.facebook && (
                  <a
                    href={client.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="w-4 h-4" />
                  </a>
                )}
                {client.socialLinks?.linkedin && (
                  <a
                    href={client.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn className="w-4 h-4" />
                  </a>
                )}
                {client.socialLinks?.youtube && (
                  <a
                    href={client.socialLinks.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                    aria-label="YouTube"
                  >
                    <FaYoutube className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-[#1E1B3A] mb-3">Partnership Overview</h2>
              <p className="text-base text-[#4A4668] leading-relaxed whitespace-pre-line">
                {client.description || client.shortDescription || "Verified TS Advertising client partnership."}
              </p>
            </div>
            {allServices.length > 0 && (
              <div className="lg:col-span-5 rounded-3xl bg-[#F5F3FF] border border-[#E9E5FF] p-6">
                <h3 className="text-lg font-bold text-[#1E1B3A] mb-3">Services Provided</h3>
                <ul className="space-y-2">
                  {allServices.map((svc, idx) => (
                    <li key={`${svc}-${idx}`} className="flex items-center gap-2 text-sm font-medium text-[#4A4668]">
                      <CheckCircle2 className="w-4 h-4 text-[#6254E8] shrink-0" />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {projects.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#1E1B3A] mb-6">Related Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <ProjectCard key={p._id} project={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
