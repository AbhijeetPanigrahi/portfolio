import React from 'react';
import { SKILLS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-heading" className="mt-8">
      <div className="flex items-baseline justify-between">
        <h2
          id="skills-heading"
          className="font-heading text-[20px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]"
        >
          Technical Skills
        </h2>
        <span className="font-archivo text-[12px] font-medium text-[#6C685F] dark:text-slate-400">
          Core Stack
        </span>
      </div>

      <div className="mt-4 rounded-2xl border border-black/[0.06] bg-[#FCFBF8]/82 p-4 sm:p-5 shadow-[0_10px_28px_-14px_rgba(40,32,20,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm dark:border-white/[0.08] dark:bg-[#191F2B]/78 dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div className="divide-y divide-[#2A2825]/8 dark:divide-white/[0.07]">
          {SKILLS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-2 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[172px_1fr] sm:items-center sm:gap-4"
            >
              <span className="font-heading text-[12.5px] font-semibold tracking-[-0.01em] text-[#57534B] dark:text-slate-400">
                {group.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="font-archivo rounded-md border border-black/[0.05] bg-[#EFEAE0]/90 px-2.5 py-0.5 text-[12px] font-medium text-[#2A2825] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-all duration-150 hover:-translate-y-0.5 hover:border-black/[0.12] hover:bg-white dark:border-white/[0.07] dark:bg-[#232A36] dark:text-slate-200 dark:shadow-none dark:hover:border-white/[0.16] dark:hover:bg-[#2C3545]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
