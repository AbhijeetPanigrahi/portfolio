import React from 'react';
import { PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection({ onSelectProject }) {
  return (
    <section aria-labelledby="projects-heading">
      <div className="flex items-baseline justify-between">
        <h2
          id="projects-heading"
          className="font-heading text-[20px] font-semibold tracking-[-0.02em] text-[#1A1917] dark:text-[#F4F1EA]"
        >
          Projects
        </h2>
        <span className="font-archivo text-[12px] font-medium text-[#6C685F] dark:text-slate-400">
          Select to explore case study
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
