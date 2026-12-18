import { useState } from "react";
import { Link } from "react-router-dom";

function MarqueeClientItem({ client }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link
      to={`/clients/${client.slug}`}
      className="group shrink-0 w-[235px] rounded-2xl bg-white border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] px-4 py-3.5 flex items-center gap-3.5 shadow-[0_8px_22px_-12px_rgba(98,84,232,0.2)] hover:shadow-[0_14px_30px_-10px_rgba(98,84,232,0.3)] transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="w-12 h-12 rounded-xl bg-[#F7F5FF] border border-[#D8CEFC] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
        {client.logo && !imgFailed ? (
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="max-w-full max-h-full object-contain"
          />
        ) : (
          <span className="text-sm font-extrabold text-[#6254E8]">
            {client.name?.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-extrabold text-[#1A1446] group-hover:text-[#6254E8] truncate transition-colors">
          {client.name}
        </p>
        <p className="text-[11px] font-semibold text-[#5B4CE6] truncate mt-0.5">
          {client.category}
        </p>
      </div>
    </Link>
  );
}

export default function MarqueeStrip({ clients = [] }) {
  if (!clients.length) return null;

  const items = clients.length < 6 ? [...clients, ...clients, ...clients] : clients;

  return (
    <div className="relative overflow-hidden py-3 ts-marquee-wrapper">
      {/* Soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white/95 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white/95 to-transparent z-10" />

      <div className="ts-marquee-track gap-4">
        {[...items, ...items].map((client, idx) => (
          <MarqueeClientItem key={`${client._id || client.slug}-${idx}`} client={client} />
        ))}
      </div>
    </div>
  );
}
