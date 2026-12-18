import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useSite } from "../../context/SiteContext";

export default function WhatsAppFloat() {
  const { settings } = useSite();
  const prefersReducedMotion = useReducedMotion();

  const rawDigits = (settings?.whatsappNumber || "918815800927").replace(/[^0-9]/g, "");
  const normalizedNumber = rawDigits.length === 10 ? `91${rawDigits}` : rawDigits || "918815800927";
  const waUrl = `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(
    "Hi TS Advertising! I'd like to discuss a project."
  )}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Let's Talk on WhatsApp (8815800927)"
      title="Chat on WhatsApp: +91 8815800927"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
      transition={{ duration: 0.35 }}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white text-xs sm:text-sm font-bold shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-colors"
    >
      <span className="relative flex items-center justify-center">
        {!prefersReducedMotion && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-40 animate-ping" />
        )}
        <FaWhatsapp className="relative w-5 h-5" />
      </span>
      <span className="hidden sm:inline">Let&apos;s Talk</span>
    </motion.a>
  );
}
