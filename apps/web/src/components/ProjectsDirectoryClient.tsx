'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import type { ProjectItem } from '@/lib/types';

export default function ProjectsDirectoryClient({ projects }: { projects: ProjectItem[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.project_type)))];
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.project_type === selected);

  return (
    <div>
      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
              selected === cat
                ? 'border-[#111110] bg-[#111110] text-white'
                : 'border-[#e7e5df] bg-white text-[#5f5e59] hover:border-[#111110] hover:text-[#111110]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} headingLevel="h2" />
        ))}
      </div>
    </div>
  );
}
