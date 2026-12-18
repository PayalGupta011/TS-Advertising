import { useEffect } from "react";
import { useSite } from "../../context/SiteContext";

export default function SeoHead({
  pageKey,
  title,
  description,
  canonicalPath,
  ogImage,
  schema,
}) {
  const { settings } = useSite();

  useEffect(() => {
    const pageSeoOverride = settings?.pageSeo?.find((item) => item.pageKey === pageKey);
    const finalTitle =
      pageSeoOverride?.title ||
      title ||
      "TS Advertising | We Build Brands. We Create Digital Experiences.";
    const finalDescription =
      pageSeoOverride?.description ||
      description ||
      "TS Advertising is a full-service digital marketing, creative design, and IT solutions agency.";

    document.title = finalTitle;

    const setMeta = (selector, attr, key, value) => {
      if (!value) return;
      let tag = document.head.querySelector(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", value);
    };

    setMeta('meta[name="description"]', "name", "description", finalDescription);
    setMeta('meta[property="og:title"]', "property", "og:title", finalTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", finalDescription);
    if (ogImage || pageSeoOverride?.ogImage) {
      setMeta('meta[property="og:image"]', "property", "og:image", ogImage || pageSeoOverride?.ogImage);
    }

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath || pageSeoOverride?.canonicalPath || window.location.pathname}`;
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);

    // Optional Google Search Console verification tag
    if (settings?.analytics?.gscVerificationCode) {
      setMeta(
        'meta[name="google-site-verification"]',
        "name",
        "google-site-verification",
        settings.analytics.gscVerificationCode
      );
    }

    // Structured Schema.org JSON-LD
    const existingScript = document.getElementById("ts-json-ld");
    if (existingScript) existingScript.remove();

    const defaultOrgSchema = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "TS Advertising",
      url: origin,
      sameAs: [settings?.socialLinks?.instagram || "https://www.instagram.com/tsadvertising.in/"].filter(
        Boolean
      ),
      description: finalDescription,
    };

    const script = document.createElement("script");
    script.id = "ts-json-ld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema || defaultOrgSchema);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById("ts-json-ld");
      if (s) s.remove();
    };
  }, [pageKey, title, description, canonicalPath, ogImage, schema, settings]);

  return null;
}
