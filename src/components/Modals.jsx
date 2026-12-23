import React, { useState, useEffect, useMemo } from 'react';
import { X, Search, ArrowUpRight, Printer, Folder, Wrench } from 'lucide-react';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

function ModalBackdrop({ onClose, children, maxWidth = 'max-w-xl' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[86vh] overflow-y-auto rounded-2xl border border-black/10 bg-[#F7F4EC] p-6 shadow-2xl dark:border-white/10 dark:bg-[#161B25] dark:text-[#F4F1EA]`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function SearchModal({ onClose, onSelectProject, onOpenResume }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProjects = PROJECTS.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
    const matchedSkills = SKILLS.filter(
      (group) =>
        !q ||
        group.category.toLowerCase().includes(q) ||
        group.items.some((item) => item.toLowerCase().includes(q))
    );
    return { matchedProjects, matchedSkills };
  }, [query]);

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="flex items-center gap-3 border-b border-black/10 pb-3 dark:border-white/10">
        <Search className="h-4 w-4 shrink-0 text-[#6C685F] dark:text-slate-400" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, case studies, or skills..."
          className="w-full bg-transparent text-[14.5px] text-[#1A1917] placeholder-[#8A857B] focus:outline-none dark:text-[#F4F1EA] dark:placeholder-slate-500"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="rounded-lg p-1 text-[#6C685F] hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6C685F] dark:text-slate-400">
            Projects ({results.matchedProjects.length})
          </p>
          <div className="mt-2 space-y-1.5">
            {results.matchedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProject(project);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Folder className="h-4 w-4 shrink-0 text-[#6C685F] dark:text-slate-400" />
                  <div className="truncate">
                    <span className="text-[13.5px] font-medium text-[#1A1917] dark:text-[#F4F1EA]">
                      {project.title}
                    </span>
                    <span className="ml-2 text-[12px] text-[#6C685F] dark:text-slate-400">
                      {project.stack.slice(0, 3).join(' · ')}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6C685F]" />
              </button>
            ))}
            {results.matchedProjects.length === 0 && (
              <p className="px-3 py-2 text-[13px] text-[#6C685F] dark:text-slate-400">
                No matching projects.
              </p>
            )}
          </div>
        </div>

        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6C685F] dark:text-slate-400">
            Technical Skills ({results.matchedSkills.length})
          </p>
          <div className="mt-2 space-y-1.5">
            {results.matchedSkills.map((group) => (
              <div
                key={group.category}
                className="flex items-start gap-2.5 rounded-xl px-3 py-2"
              >
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#6C685F] dark:text-slate-400" />
                <div>
                  <p className="text-[13px] font-medium text-[#1A1917] dark:text-[#F4F1EA]">
                    {group.category}
                  </p>
                  <p className="text-[12px] text-[#6C685F] dark:text-slate-400">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
            {results.matchedSkills.length === 0 && (
              <p className="px-3 py-2 text-[13px] text-[#6C685F] dark:text-slate-400">
                No matching skills.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-black/10 pt-3 dark:border-white/10">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenResume();
            }}
            className="text-[13px] font-medium text-[#3B3832] underline underline-offset-4 hover:text-black dark:text-slate-300 dark:hover:text-white cursor-pointer"
          >
            Open Full Resume →
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function ResumeModal({ onClose }) {
  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-2xl">
      <div className="flex items-start justify-between border-b border-black/10 pb-4 dark:border-white/10">
        <div>
          <h3 className="text-[22px] font-bold text-[#1A1917] dark:text-[#F4F1EA]">
            {PROFILE.name}
          </h3>
          <p className="text-[13.5px] text-[#6C685F] dark:text-slate-400">
            {PROFILE.role} · abhijeetpanigrahi912@gmail.com
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/20 px-3 py-1.5 text-[12.5px] font-medium text-[#1E1D1A] hover:bg-black/5 dark:border-white/20 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className="rounded-full bg-black/5 p-1.5 text-[#3B3832] hover:bg-black/10 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-5 text-[13.5px] leading-relaxed text-[#2F2D29] dark:text-slate-300">
        <section>
          <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#6C685F] dark:text-slate-400">
            Summary
          </h4>
          <p className="mt-1.5">{PROFILE.about}</p>
        </section>

        <section>
          <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#6C685F] dark:text-slate-400">
            Technical Skills
          </h4>
          <div className="mt-2.5 space-y-1.5">
            {SKILLS.map((group) => (
              <p key={group.category}>
                <span className="font-semibold text-[#1A1917] dark:text-[#F4F1EA]">
                  {group.category}:
                </span>{' '}
                {group.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section>
          <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#6C685F] dark:text-slate-400">
            Featured Projects
          </h4>
          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROJECTS.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <p className="font-semibold text-[#1A1917] dark:text-[#F4F1EA]">
                  {p.title}
                </p>
                <p className="mt-1 text-[12px] text-[#5E5A52] dark:text-slate-300">
                  {p.summary}
                </p>
                <p className="mt-1.5 text-[11.5px] text-[#6C685F] dark:text-slate-400">
                  {p.stack.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ModalBackdrop>
  );
}

export function AvatarLightbox({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.name} profile photo`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/75 p-6 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close profile photo"
        className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white/90 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-avatar-pop flex flex-col items-center"
      >
        <div className="h-64 w-64 sm:h-80 sm:w-80 overflow-hidden rounded-full ring-2 ring-white/25 shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="font-heading mt-4 text-[15px] font-medium text-white/90">
          {PROFILE.name}
          <span className="mx-2 text-white/40">•</span>
          <span className="text-white/65 font-normal">{PROFILE.role}</span>
        </p>
      </div>
    </div>
  );
}
