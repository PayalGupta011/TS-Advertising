import { motion, useReducedMotion } from "framer-motion";
import { Users, Palette, Code2, Megaphone, Film } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { CardGridSkeleton } from "./StateViews";

const CORE_DEPARTMENTS = [
  { icon: Palette, title: "Brand & Design", desc: "Logos, brand kits & marketing creatives." },
  { icon: Code2, title: "Web & App Tech", desc: "Websites, portals & Android mobile apps." },
  { icon: Megaphone, title: "Meta Ads & SEO", desc: "Lead campaigns & organic search growth." },
  { icon: Film, title: "Reels & Video", desc: "Promotional videos & engaging reels." },
];

export default function TeamGrid({ team = [], loading = false }) {
  const prefersReducedMotion = useReducedMotion();

  if (loading) {
    return <CardGridSkeleton count={3} />;
  }

  if (team.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member, idx) => (
          <motion.div
            key={member._id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className="rounded-3xl border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] bg-white p-6 text-center shadow-[0_10px_28px_-16px_rgba(64,51,185,0.14)] transition"
          >
            <div className="w-20 h-20 rounded-full mx-auto bg-[#F5F3FF] border-2 border-[#C8BDFB] overflow-hidden flex items-center justify-center mb-3.5">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Users className="w-7 h-7 text-[#6254E8]" />
              )}
            </div>
            <h3 className="text-lg font-extrabold text-[#1A1446]">{member.name}</h3>
            <p className="text-xs font-bold text-[#6254E8] mt-0.5">{member.role}</p>
            {member.bio && (
              <p className="text-xs text-[#4A4668] mt-2 line-clamp-2 leading-relaxed">{member.bio}</p>
            )}
            {(member.socialLinks?.linkedin || member.socialLinks?.instagram) && (
              <div className="mt-3 flex justify-center gap-2">
                {member.socialLinks?.linkedin && (
                  <a
                    href={member.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="p-2 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.socialLinks?.instagram && (
                  <a
                    href={member.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} Instagram`}
                    className="p-2 rounded-xl bg-[#F5F3FF] text-[#6254E8] hover:bg-[#6254E8] hover:text-white transition"
                  >
                    <FaInstagram className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {CORE_DEPARTMENTS.map((dept, idx) => (
        <motion.div
          key={dept.title}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.06 }}
          whileHover={prefersReducedMotion ? undefined : { y: -4 }}
          className="rounded-2xl border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] bg-white p-6 shadow-[0_10px_28px_-16px_rgba(64,51,185,0.14)] transition"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] border border-[#D8CEFC] text-[#6254E8] flex items-center justify-center mb-3.5">
            <dept.icon className="w-5 h-5" />
          </div>
          <h3 className="text-base font-extrabold text-[#1A1446]">{dept.title}</h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#4A4668] leading-relaxed">{dept.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
