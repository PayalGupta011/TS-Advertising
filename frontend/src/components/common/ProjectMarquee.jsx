import { Link } from "react-router-dom";
import { ProjectVisual } from "./Cards";

export default function ProjectMarquee({ projects = [] }) {
  if (!projects.length) return null;

  const items = projects.length < 4 ? [...projects, ...projects, ...projects] : projects;

  return (
    <div className="relative overflow-hidden py-2 ts-marquee-wrapper">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white/95 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white/95 to-transparent z-10" />

      <div className="ts-marquee-track gap-4">
        {[...items, ...items].map((project, idx) => (
          <Link
            key={`${project._id || project.slug}-${idx}`}
            to={`/portfolio/${project.slug}`}
            className="group shrink-0 w-[260px] rounded-2xl bg-white border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] overflow-hidden shadow-[0_8px_22px_-12px_rgba(98,84,232,0.22)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="h-32 overflow-hidden border-b border-[#D8CEFC]">
              <ProjectVisual project={project} compact />
            </div>
            <div className="px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6254E8] truncate">
                {project.category}
              </p>
              <p className="text-xs font-extrabold text-[#1A1446] group-hover:text-[#6254E8] truncate mt-0.5">
                {project.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
