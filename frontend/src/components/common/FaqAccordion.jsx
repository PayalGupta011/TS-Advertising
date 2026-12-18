import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;

  return (
    <div className="space-y-3.5 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={`${item.question}-${idx}`}
            className={`rounded-2xl border-[1.5px] transition-all duration-200 ${
              isOpen
                ? "border-[#6254E8] bg-white ts-card-shadow"
                : "border-[#C8BDFB] bg-white/90 hover:border-[#6254E8]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="font-bold text-base sm:text-lg text-[#1E1B3A]">{item.question}</span>
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isOpen ? "bg-[#6254E8] text-white" : "bg-[#F5F3FF] text-[#6254E8]"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm sm:text-base text-[#4A4668] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
