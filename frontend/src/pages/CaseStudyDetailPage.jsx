import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { ErrorBanner } from "../components/common/StateViews";

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const [study, setStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get(`/case-studies/${slug}`)
      .then((res) => {
        if (active) setStudy(res.data.data);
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
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse space-y-6">
        <div className="h-10 w-2/3 rounded bg-[#F5F3FF]" />
        <div className="h-64 rounded-3xl bg-[#F7F7FB]" />
      </div>
    );
  }

  if (error || !study) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-6">
        <ErrorBanner message={error || "Case study not found"} />
        <Link to="/case-studies" className="inline-flex items-center gap-2 font-semibold text-[#6254E8]">
          <ArrowLeft className="w-4 h-4" /> Back to Case Studies
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={study.seo?.title || `${study.title} | TS Advertising Case Study`}
        description={study.seo?.description || study.overview}
        canonicalPath={`/case-studies/${study.slug}`}
      />

      <section className="ts-gradient-hero py-14 sm:py-18 border-b border-[#E8E5F8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4033B9] hover:text-[#6254E8] mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> All Case Studies
          </Link>
          {(study.client?.name || study.clientName) && (
            <p className="text-sm font-bold text-[#6254E8] mb-2">
              Client: {study.client?.name || study.clientName}
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E1B3A]">{study.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#4A4668] leading-relaxed">{study.overview}</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {study.coverImage && (
            <img
              src={study.coverImage}
              alt={study.title}
              className="w-full max-h-[480px] object-cover rounded-3xl border border-[#E8E5F8] ts-card-shadow"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#F7F7FB] border border-[#E8E5F8] p-7">
              <h2 className="text-xl font-extrabold text-[#1E1B3A] mb-3">Business Challenge</h2>
              <p className="text-sm sm:text-base text-[#4A4668] leading-relaxed whitespace-pre-line">
                {study.challenge}
              </p>
            </div>
            <div className="rounded-3xl bg-[#F5F3FF] border border-[#E9E5FF] p-7">
              <h2 className="text-xl font-extrabold text-[#1E1B3A] mb-3">Our Solution</h2>
              <p className="text-sm sm:text-base text-[#4A4668] leading-relaxed whitespace-pre-line">
                {study.solution}
              </p>
            </div>
          </div>

          {study.servicesDelivered?.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-[#1E1B3A] mb-3">Services Delivered</h3>
              <div className="flex flex-wrap gap-2.5">
                {study.servicesDelivered.map((svc) => (
                  <span
                    key={svc}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-sm font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6254E8]" /> {svc}
                  </span>
                ))}
              </div>
            </div>
          )}

          {study.creativeProcess?.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-[#1E1B3A] mb-4">Creative Process</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {study.creativeProcess.map((cp, i) => (
                  <div key={i} className="rounded-2xl border border-[#E8E5F8] p-5 bg-white ts-card-shadow">
                    <span className="text-xs font-bold text-[#6254E8]">{cp.step || `Phase 0${i + 1}`}</span>
                    <h4 className="font-bold text-[#1E1B3A] mt-1">{cp.title}</h4>
                    <p className="text-sm text-[#4A4668] mt-1.5">{cp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {study.results?.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-[#1E1B3A] mb-4">Verified Results</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {study.results.map((r, i) => (
                  <div key={i} className="rounded-2xl bg-[#F5F3FF] border border-[#E9E5FF] p-6">
                    <p className="text-3xl font-extrabold text-[#6254E8]">{r.value}</p>
                    <p className="font-bold text-sm text-[#1E1B3A] mt-1">{r.metric}</p>
                    {r.note && <p className="text-xs text-[#4A4668] mt-1">{r.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {study.screenshots?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.screenshots.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${study.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="rounded-2xl border border-[#E8E5F8] w-full h-60 object-cover"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
