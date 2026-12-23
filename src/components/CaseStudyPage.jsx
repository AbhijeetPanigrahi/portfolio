import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  Maximize2,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';

export function CaseStudyPage({ project, onBack }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const screenshots = project.screenshots || [];
  const totalSlides = screenshots.length;

  useEffect(() => {
    setActiveSlide(0);
    setLightboxSrc(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onBack();
        }
      } else if (e.key === 'ArrowRight' && totalSlides > 1 && !lightboxSrc) {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      } else if (e.key === 'ArrowLeft' && totalSlides > 1 && !lightboxSrc) {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack, totalSlides, lightboxSrc]);

  const currentShot = screenshots[activeSlide] || {
    src: project.image,
    title: project.title,
    caption: project.summary,
  };

  return (
    <article className="relative z-10 px-6 pt-2 pb-10 sm:px-9 lg:px-11 lg:pb-12">
      {/* Hero Header */}
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-archivo inline-flex items-center gap-1.5 rounded-full bg-[#1E1D1A] px-3 py-1 text-[11.5px] font-semibold tracking-wide text-[#F5F2EB] shadow-xs dark:bg-[#F4F1EA] dark:text-[#12161E]">
            <Sparkles className="h-3 w-3" />
            <span>{project.badge}</span>
          </span>
          {project.category && project.category !== project.badge && (
            <span className="font-archivo rounded-full border border-[#2A2825]/20 bg-white/50 px-3 py-1 text-[11.5px] font-medium text-[#4A463E] backdrop-blur-xs dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300">
              {project.category}
            </span>
          )}
          <span className="font-archivo text-[12.5px] font-semibold tabular-nums text-[#6C685F] dark:text-slate-400">
            {project.year}
          </span>
        </div>

        <h1 className="font-case mt-4 text-[32px] sm:text-[40px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#181715] dark:text-[#F6F3EC]">
          {project.title}
        </h1>

        <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#3B3832] dark:text-slate-300">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.links?.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading inline-flex items-center gap-2 rounded-full bg-[#1E1D1A] px-4 py-2 text-[13px] font-semibold text-[#F5F2EB] shadow-[0_6px_18px_-6px_rgba(30,25,18,0.4)] transition-all hover:-translate-y-0.5 hover:opacity-92 dark:bg-[#F4F1EA] dark:text-[#12161E]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.links?.youtubeDemo && (
            <a
              href={project.links.youtubeDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading inline-flex items-center gap-2 rounded-full border border-[#2A2825]/30 bg-white/55 px-4 py-2 text-[13px] font-semibold text-[#1E1D1A] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/90 dark:border-white/20 dark:bg-white/[0.06] dark:text-[#F4F1EA] dark:shadow-none dark:hover:bg-white/[0.14]"
            >
              <PlayCircle className="h-4 w-4" />
              <span>YouTube Demo</span>
            </a>
          )}

          {project.links?.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading inline-flex items-center gap-2 rounded-full border border-[#2A2825]/30 bg-white/55 px-4 py-2 text-[13px] font-semibold text-[#1E1D1A] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/90 dark:border-white/20 dark:bg-white/[0.06] dark:text-[#F4F1EA] dark:shadow-none dark:hover:bg-white/[0.14]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              title={project.links?.githubNote || 'Repository private'}
              className="font-archivo inline-flex items-center gap-2 rounded-full border border-dashed border-[#2A2825]/25 bg-white/25 px-4 py-2 text-[12px] font-medium text-[#5E5A52] dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-400"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>GitHub ({project.links?.githubNote || 'Private'})</span>
            </span>
          )}
        </div>

        {/* Stack Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-archivo rounded-md border border-black/[0.06] bg-[#E8E2D6]/90 px-2.5 py-1 text-[11.5px] font-medium text-[#2F2D29] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-white/[0.07] dark:bg-[#222936] dark:text-slate-200 dark:shadow-none"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Curvy Smooth Application Screenshots Showcase */}
      {totalSlides > 0 && (
        <section aria-label="Application screenshots" className="relative mt-9">
          <div className="relative overflow-hidden rounded-[34px] border border-black/[0.07] bg-gradient-to-br from-[#EAE4D7]/92 via-[#F9F7F1]/96 to-[#E4DDD0]/88 shadow-[0_22px_55px_-20px_rgba(35,28,18,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/[0.09] dark:from-[#171E2B]/95 dark:via-[#1C2434]/95 dark:to-[#131822]/95 dark:shadow-[0_26px_64px_-20px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.08)]">
            {/* Soft Organic Curvy Wave Backdrop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 left-0 h-24 w-full text-white/50 dark:text-white/[0.03]"
            >
              <path
                fill="currentColor"
                d="M0,0 L1200,0 L1200,85 C980,155 760,35 520,95 C300,150 140,115 0,65 Z"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 left-0 h-24 w-full text-[#DDD5C5]/45 dark:text-black/25"
            >
              <path
                fill="currentColor"
                d="M0,180 L1200,180 L1200,90 C960,25 740,140 490,85 C270,35 120,95 0,130 Z"
              />
            </svg>

            <div className="relative z-10 p-5 sm:p-8">
              {/* Showcase Header & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-archivo text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C685F] dark:text-slate-400">
                    Application Showcase
                  </p>
                  <h2 className="font-heading mt-0.5 truncate text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]">
                    {currentShot.title}
                  </h2>
                </div>

                {totalSlides > 1 && (
                  <div className="flex items-center gap-2">
                    <span className="font-archivo mr-1 text-[12.5px] font-semibold tabular-nums text-[#5E5A52] dark:text-slate-400">
                      {String(activeSlide + 1).padStart(2, '0')} /{' '}
                      {String(totalSlides).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
                      }
                      aria-label="Previous screenshot"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#1A1917] shadow-xs transition-all hover:scale-105 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#F4F1EA] dark:hover:bg-white/20 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % totalSlides)}
                      aria-label="Next screenshot"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#1A1917] shadow-xs transition-all hover:scale-105 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#F4F1EA] dark:hover:bg-white/20 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Active Screenshot Frame */}
              <div className="group relative mt-5 overflow-hidden rounded-[24px] border border-black/10 bg-stone-900/5 shadow-[0_20px_48px_-16px_rgba(24,20,14,0.24)] dark:border-white/12 dark:bg-black/30 dark:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.75)]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    key={currentShot.src}
                    src={currentShot.src}
                    alt={currentShot.title}
                    className="h-full w-full object-cover transition-all duration-500 ease-out"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxSrc(currentShot)}
                  aria-label="Expand screenshot"
                  className="font-heading absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1A1917]/82 px-3 py-1.5 text-[11.5px] font-medium text-[#F5F2EB] opacity-90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:opacity-100 dark:bg-[#F4F1EA]/92 dark:text-[#12161E] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Expand</span>
                </button>
              </div>

              {/* Smooth Caption & Curvy Thumbnail Selector */}
              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-2xl text-[13.5px] leading-[1.6] text-[#45423C] dark:text-slate-300">
                  {currentShot.caption}
                </p>

                {totalSlides > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {screenshots.map((shot, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Show ${shot.title}`}
                          className={`relative h-13 w-22 shrink-0 overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'scale-[1.03] border-[#1E1D1A] ring-2 ring-[#1E1D1A]/25 shadow-sm dark:border-[#F4F1EA] dark:ring-white/25'
                              : 'border-black/10 opacity-65 hover:opacity-95 dark:border-white/10'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Problem & Solution (Golden Ratio 1 : 1.618 on desktop) */}
      <section className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.618fr]">
        <div className="rounded-2xl border border-black/[0.06] bg-[#FCFBF8]/88 p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(40,32,20,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm dark:border-white/[0.08] dark:bg-[#191F2B]/85 dark:shadow-none">
          <p className="font-archivo text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6C685F] dark:text-slate-400">
            The Problem
          </p>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#2F2D29] dark:text-slate-300">
            {project.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-[#FCFBF8]/88 p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(40,32,20,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm dark:border-white/[0.08] dark:bg-[#191F2B]/85 dark:shadow-none">
          <p className="font-archivo text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6C685F] dark:text-slate-400">
            The Solution
          </p>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#2F2D29] dark:text-slate-300">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Core / Key Features */}
      <section className="mt-8">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#5E5A52] dark:text-slate-400" />
          <h2 className="font-heading text-[19px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]">
            Key Features
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.features.map((feat, idx) => (
            <div
              key={feat.title}
              className="rounded-2xl border border-black/[0.05] bg-[#FCFBF8]/82 p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm transition-colors hover:border-black/[0.1] dark:border-white/[0.07] dark:bg-[#191F2B]/78 dark:shadow-none dark:hover:border-white/[0.14]"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-archivo flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E3DED2] text-[11.5px] font-semibold text-[#1E1D1A] dark:bg-[#252D3D] dark:text-[#F4F1EA]">
                  {idx + 1}
                </span>
                <h3 className="font-heading text-[15px] font-semibold tracking-[-0.01em] text-[#1A1917] dark:text-[#F4F1EA]">
                  {feat.title}
                </h3>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#45423C] dark:text-slate-300">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture, Database, Auth & Engineering Decisions */}
      <section className="mt-8">
        <h2 className="font-heading text-[19px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]">
          Architecture & Engineering Decisions
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.deepDive.map((block) => (
            <div
              key={block.title}
              className="rounded-2xl border border-black/[0.05] bg-[#FCFBF8]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm transition-colors hover:border-black/[0.1] dark:border-white/[0.07] dark:bg-[#191F2B]/78 dark:shadow-none dark:hover:border-white/[0.14]"
            >
              <h3 className="font-heading text-[15px] font-semibold tracking-[-0.01em] text-[#1A1917] dark:text-[#F4F1EA]">
                {block.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[#45423C] dark:text-slate-300">
                {block.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Back CTA */}
      <div className="mt-10 border-t border-[#2A2825]/10 pt-6 dark:border-white/10">
        <button
          type="button"
          onClick={onBack}
          className="group font-heading inline-flex items-center gap-2 text-[14px] font-semibold text-[#1A1917] hover:text-black dark:text-[#F4F1EA] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Back to all projects & technical skills</span>
        </button>
      </div>

      {/* Lightbox Overlay */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            className="relative max-w-5xl w-full overflow-hidden rounded-3xl border border-white/15 bg-[#12161E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close expanded screenshot"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/70 p-2 text-white ring-1 ring-white/25 hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.title}
              className="w-full max-h-[80vh] object-contain bg-black"
            />
            <div className="border-t border-white/10 px-6 py-4 text-white">
              <p className="font-heading text-[15px] font-semibold">{lightboxSrc.title}</p>
              <p className="mt-1 text-[13px] text-slate-300">{lightboxSrc.caption}</p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
