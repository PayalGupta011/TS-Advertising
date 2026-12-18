import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { ErrorBanner } from "../components/common/StateViews";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get(`/projects/${slug}`)
      .then((res) => {
        if (active) setProject(res.data.data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 animate-pulse space-y-6">
        <div className="h-8 w-40 rounded bg-[#E9E5FF]" />
        <div className="h-12 w-2/3 rounded bg-[#F5F3FF]" />
        <div className="h-80 w-full rounded-3xl bg-[#F7F7FB]" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-6">
        <ErrorBanner message={error || "Project not found"} />
        <Link to="/portfolio" className="inline-flex items-center gap-2 font-semibold text-[#6254E8]">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={project.seo?.title || `${project.title} | TS Advertising Portfolio`}
        description={project.seo?.description || project.shortDescription}
        canonicalPath={`/portfolio/${project.slug}`}
        ogImage={project.thumbnail}
      />

      <section className="ts-gradient-hero py-14 sm:py-18 border-b border-[#E8E5F8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4033B9] hover:text-[#6254E8] mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3.5 py-1 rounded-full bg-white border border-[#E8E5F8] text-xs font-bold text-[#4033B9]">
              {project.category}
            </span>
            {(project.client?.name || project.clientName) && (
              <span className="text-sm font-semibold text-[#6254E8]">
                Client: {project.client?.name || project.clientName}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E1B3A]">{project.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#4A4668] max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ts-gradient-primary text-white text-sm font-semibold"
              >
                Visit Live Website <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.clientSocialLinks?.instagram && (
              <a
                href={project.clientSocialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-[#E8E5F8] text-[#6254E8] hover:bg-[#F5F3FF]"
                aria-label="Client Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
            )}
            {project.clientSocialLinks?.facebook && (
              <a
                href={project.clientSocialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-[#E8E5F8] text-[#6254E8] hover:bg-[#F5F3FF]"
                aria-label="Client Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
            )}
            {project.clientSocialLinks?.linkedin && (
              <a
                href={project.clientSocialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-[#E8E5F8] text-[#6254E8] hover:bg-[#F5F3FF]"
                aria-label="Client LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {project.thumbnail && (
            <div className="rounded-3xl overflow-hidden border border-[#E8E5F8] ts-card-shadow">
              <img src={project.thumbnail} alt={project.title} className="w-full max-h-[540px] object-cover" />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-2xl font-extrabold text-[#1E1B3A]">Project Overview</h2>
              <p className="text-base text-[#4A4668] leading-relaxed whitespace-pre-line">
                {project.description || project.shortDescription}
              </p>

              {project.gallery?.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {project.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${project.title} preview ${i + 1}`}
                      loading="lazy"
                      className="rounded-2xl border border-[#E8E5F8] w-full h-56 object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              {project.servicesProvided?.length > 0 && (
                <div className="rounded-3xl bg-[#F5F3FF] border border-[#E9E5FF] p-6">
                  <h3 className="text-lg font-bold text-[#1E1B3A] mb-3">Services Provided</h3>
                  <ul className="space-y-2">
                    {project.servicesProvided.map((svc) => (
                      <li key={svc} className="flex items-center gap-2 text-sm text-[#4A4668] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#6254E8] shrink-0" />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.outcomes?.length > 0 && (
                <div className="rounded-3xl border border-[#E8E5F8] bg-white p-6 ts-card-shadow">
                  <h3 className="text-lg font-bold text-[#1E1B3A] mb-3">Verified Outcomes</h3>
                  <div className="space-y-3">
                    {project.outcomes.map((o, i) => (
                      <div key={i} className="p-3 rounded-xl bg-[#F7F7FB]">
                        <p className="text-xl font-extrabold text-[#6254E8]">{o.value}</p>
                        <p className="text-xs font-semibold text-[#4A4668]">{o.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
