import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SOCIAL_ICON_MAP } from './SocialIcons';

export function ProfileSidebar({ onOpenResume, onOpenAvatar }) {
  return (
    <aside className="flex flex-col justify-between py-2">
      <div>
        {/* Profile Identity */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenAvatar}
            aria-label={`View ${PROFILE.name}'s profile photo`}
            className="group relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-full ring-2 ring-white/80 shadow-[0_10px_24px_-8px_rgba(30,25,18,0.28)] transition-all duration-200 hover:scale-[1.04] hover:ring-white focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:ring-white/15 dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.65)] dark:hover:ring-white/35 cursor-pointer"
          >
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.03em] leading-[1.12] text-[#181715] dark:text-[#F6F3EC]">
              {PROFILE.name}
            </h1>
            <p className="font-heading mt-1 text-[14px] font-medium tracking-[-0.01em] text-[#6A665D] dark:text-slate-400">
              {PROFILE.role}
            </p>
          </div>
        </div>

        {/* Subtle Availability Pill */}
        {PROFILE.availability && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#2A2825]/10 bg-white/45 px-3 py-1 text-[11.5px] font-medium text-[#46423A] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xs dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:shadow-none">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-archivo">{PROFILE.availability}</span>
          </div>
        )}

        {/* About Me */}
        <section className="mt-7" aria-labelledby="about-heading">
          <h2
            id="about-heading"
            className="font-heading text-[18px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]"
          >
            About Me
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#32302B] dark:text-slate-300 max-w-[39ch]">
            {PROFILE.about}
          </p>
        </section>

        {/* Social Links */}
        <nav aria-label="Social profiles" className="mt-7 flex flex-wrap gap-2.5">
          {PROFILE.socials.map((social) => {
            const Icon = SOCIAL_ICON_MAP[social.id];
            return (
              <a
                key={social.id}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="font-heading inline-flex items-center gap-2 rounded-full border border-[#2A2825]/25 bg-white/40 px-3.5 py-1.5 text-[13px] font-medium text-[#1E1D1A] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2A2825]/55 hover:bg-white/80 hover:shadow-[0_6px_16px_-6px_rgba(32,26,16,0.16)] dark:border-slate-300/20 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-slate-200/45 dark:hover:bg-white/10"
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                <span>{social.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Resume CTA */}
      <div className="mt-9 pt-2">
        <button
          type="button"
          onClick={onOpenResume}
          className="group font-heading inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-[#1A1917] transition-colors hover:text-black dark:text-[#F4F1EA] dark:hover:text-white cursor-pointer"
        >
          <span className="border-b border-[#1A1917]/65 pb-0.5 transition-colors group-hover:border-[#1A1917] dark:border-[#F4F1EA]/60 dark:group-hover:border-[#F4F1EA]">
            Resume
          </span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </aside>
  );
}
