import { Link } from "react-router-dom";

const FALLBACK_SERVICES = [
  { title: "Website Development", slug: "website-development" },
  { title: "App Development", slug: "app-development" },
  { title: "Digital Marketing", slug: "digital-marketing" },
  { title: "Search Engine Optimization (SEO)", slug: "seo" },
  { title: "Social Media Management", slug: "social-media-management" },
  { title: "Graphic Designing", slug: "graphic-designing" },
  { title: "Video Editing & Content Creation", slug: "video-editing-content-creation" },
  { title: "Meta Ads & Paid Advertising", slug: "meta-ads-paid-advertising" },
];

function MarqueeServiceCard({ service, isDuplicate = false }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="group shrink-0 px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-white border-[1.5px] border-[#E0D6FE] hover:border-[#6D28D9] shadow-[0_6px_18px_-12px_rgba(98,84,232,0.22)] hover:shadow-[0_12px_24px_-10px_rgba(109,40,217,0.3)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
    >
      <span className="text-sm sm:text-[15.5px] font-extrabold text-[#14102B] group-hover:text-[#6D28D9] tracking-[-0.01em] transition-colors">
        {service.title}
      </span>
    </Link>
  );
}

export default function ServicesMarquee({ services = [] }) {
  const activeServices =
    services.length > 0
      ? services.filter((s) => s.isActive !== false)
      : FALLBACK_SERVICES;

  const baseList = activeServices.length > 0 ? activeServices : FALLBACK_SERVICES;
  const repeatCount = Math.max(1, Math.ceil(6 / baseList.length));
  const list = Array.from({ length: repeatCount }, (_, rIdx) =>
    baseList.map((service, sIdx) => ({
      service,
      keySuffix: `${rIdx}-${sIdx}`,
    }))
  ).flat();

  return (
    <section
      aria-label="Our Services Marquee"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F1FF] to-[#FAF8FF] border-b border-[#E8E5F8] py-5 sm:py-6"
    >
      <div className="relative ts-marquee-wrapper py-1">
        {/* Left & Right Soft Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#F7F4FF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#F7F4FF] to-transparent z-10" />

        <div className="ts-marquee-track ts-marquee-services">
          {/* Set 1 */}
          <div className="flex shrink-0 items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
            {list.map(({ service, keySuffix }) => (
              <MarqueeServiceCard
                key={`set1-${service._id || service.slug}-${keySuffix}`}
                service={service}
              />
            ))}
          </div>

          {/* Set 2 (duplicate for seamless loop) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
          >
            {list.map(({ service, keySuffix }) => (
              <MarqueeServiceCard
                key={`set2-${service._id || service.slug}-${keySuffix}`}
                service={service}
                isDuplicate
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
