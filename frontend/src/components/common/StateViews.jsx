import { AlertCircle, Inbox, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function SectionHeading({ badge, title, subtitle, align = "center" }) {
  const alignClass = align === "left" ? "text-left items-start" : "text-center items-center mx-auto";
  return (
    <div className={`flex flex-col max-w-3xl mb-12 ${alignClass}`}>
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E9E5FF] text-[#4033B9] mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B3A] leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-base sm:text-lg text-[#4A4668] leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function CardGridSkeleton({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-[26px] border-[1.5px] border-[#EAE4FC] bg-white overflow-hidden shadow-[0_10px_28px_-16px_rgba(98,84,232,0.14)] animate-pulse"
        >
          <div className="aspect-[16/10] bg-gradient-to-br from-[#F4EFFF] to-[#EAE2FF]" />
          <div className="p-6 space-y-3.5">
            <div className="h-3 w-24 rounded-full bg-[#E9E5FF]" />
            <div className="h-5 w-3/4 rounded-lg bg-[#F1ECFF]" />
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-24 rounded-full bg-[#F5F2FF]" />
              <div className="h-6 w-20 rounded-full bg-[#F5F2FF]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <div className="rounded-3xl border border-dashed border-[#D6CEFF] bg-[#F5F3FF]/60 p-10 text-center max-w-2xl mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-[#E9E5FF] text-[#6254E8] flex items-center justify-center mx-auto mb-4">
        <Inbox className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-[#1E1B3A]">{title}</h3>
      <p className="mt-2 text-sm sm:text-base text-[#4A4668] leading-relaxed">{description}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center justify-center mt-5 px-5 py-2.5 rounded-xl ts-gradient-primary text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-rose-800 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 text-sm font-medium">
        <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-3.5 py-1.5 rounded-lg bg-white border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export function Pagination({ page, pages, onPageChange }) {
  if (!pages || pages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="p-2 rounded-xl border border-[#E8E5F8] bg-white text-[#1E1B3A] disabled:opacity-40 hover:bg-[#F5F3FF] transition cursor-pointer disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {Array.from({ length: pages }).map((_, i) => {
        const p = i + 1;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-9 h-9 rounded-xl text-sm font-semibold transition cursor-pointer ${
              p === page
                ? "ts-gradient-primary text-white shadow-sm"
                : "bg-white border border-[#E8E5F8] text-[#4A4668] hover:bg-[#F5F3FF]"
            }`}
          >
            {p}
          </button>
        );
      })}
      <button
        type="button"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="p-2 rounded-xl border border-[#E8E5F8] bg-white text-[#1E1B3A] disabled:opacity-40 hover:bg-[#F5F3FF] transition cursor-pointer disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
