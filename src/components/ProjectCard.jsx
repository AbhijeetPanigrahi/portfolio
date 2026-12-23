import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function ProjectCard({ project, onSelect }) {
  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open case study for ${project.title}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-[#FCFBF8]/90 p-3.5 shadow-[0_10px_28px_-12px_rgba(40,32,20,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2A2825]/18 hover:shadow-[0_18px_40px_-14px_rgba(38,30,18,0.18),inset_0_1px_0_rgba(255,255,255,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:border-white/[0.08] dark:bg-[#191F2B]/90 dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:border-white/[0.18] dark:hover:shadow-[0_22px_44px_-12px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.12)] cursor-pointer"
    >
      {/* Clean Minimal Golden-Ratio Thumbnail */}
      <div className="relative aspect-[1.618/1] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-stone-900 shadow-inner dark:border-white/[0.07] dark:bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Footer Metadata */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between px-0.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-[16.5px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]">
              {project.title}
            </h3>

            {project.badge === 'Featured Project' && (
              <span className="font-archivo relative inline-flex shrink-0 items-center gap-1 overflow-hidden rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#181715] shadow-[0_2px_12px_rgba(255,255,255,0.85),0_2px_8px_rgba(30,25,18,0.10)] dark:border-white/75 dark:bg-white dark:text-[#12161E] dark:shadow-[0_0_18px_rgba(255,255,255,0.42)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/80 to-transparent animate-shimmer-sweep"
                />
                <Sparkles className="relative z-10 h-2.5 w-2.5 text-amber-500" />
                <span className="relative z-10">Featured</span>
              </span>
            )}
          </div>

          <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.55] text-[#5B574F] dark:text-slate-400">
            {project.summary}
          </p>
        </div>

        <div className="mt-3.5 flex items-end justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-archivo rounded-md border border-black/[0.04] bg-[#ECE7DB]/90 px-2 py-0.5 text-[11px] font-medium text-[#3B3832] dark:border-white/[0.05] dark:bg-[#252D3D] dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="font-heading inline-flex items-center gap-1 text-[12px] font-semibold text-[#2A2825] dark:text-slate-300">
            <span className="hidden sm:inline opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Case Study
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
