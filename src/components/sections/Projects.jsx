'use client';

import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { useScene } from '@/context/SceneContext';
import { projects } from '@/data/projects';
import { profile } from '@/data/profile';
import { GithubIcon } from '@/components/ui/PixelIcons';

function ProjectCard({ project, active }) {
  const { hoverProject } = useScene();
  const select = () => hoverProject(project.id);

  return (
    <article
      data-project={project.id}
      onMouseEnter={select}
      onMouseLeave={() => hoverProject(null)}
      onFocus={select}
      onClick={select}
      className="pixel-panel flex w-[84vw] max-w-sm shrink-0 snap-center flex-col p-4 transition-[transform,border-color] duration-150 wide:w-auto wide:max-w-none"
      style={active ? { borderColor: project.color, transform: 'translate(-2px, -2px)' } : undefined}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-mono text-base font-bold text-white">{project.name}</h3>
        <span aria-hidden className="mt-1 h-3 w-3 shrink-0" style={{ background: project.color }} />
      </div>
      <p className="font-pixel text-lg leading-tight" style={{ color: project.color }}>
        {project.kind}
      </p>
      <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-slate-300">{project.description}</p>
      <ul className="mt-2 flex flex-wrap gap-1">
        {project.tags.map((tag) => (
          <li key={tag} className="border border-slate-600 bg-slate-900/80 px-1.5 font-mono text-[10px] leading-5 text-cyan-100">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex gap-3 pt-3">
        <a href={project.github} target="_blank" rel="noreferrer" className="pixel-btn px-3! py-1.5! text-xs!">
          <GithubIcon size={14} /> GitHub
          <span className="sr-only"> của {project.name}</span>
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-solid px-3! py-1.5! text-xs!">
            <ExternalLink size={14} /> Live Demo
            <span className="sr-only"> của {project.name}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { previewProject, hoverProject } = useScene();
  const frame = useRef(0);

  // Điện thoại không có hover: thẻ nằm giữa dải cuộn ngang sẽ được chiếu lên màn hình.
  const onScroll = (event) => {
    const list = event.currentTarget;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (list.scrollWidth <= list.clientWidth) return;
      const center = list.getBoundingClientRect().left + list.clientWidth / 2;
      let best = null;
      let bestDistance = Infinity;
      for (const card of list.children) {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < bestDistance) {
          best = card.dataset.project;
          bestDistance = distance;
        }
      }
      if (best) hoverProject(best);
    });
  };

  return (
    <section id="projects" className="flex min-h-svh flex-col justify-end py-4 wide:justify-center wide:px-10 wide:pb-3 wide:pt-16 xl:px-16">
      <div className="w-full wide:w-[47%]">
        <div className="pixel-panel mx-4 inline-block px-4 py-2 wide:mx-0">
          <p className="section-label">./projects --featured</p>
          <h2 className="text-xl font-bold text-white wide:text-2xl">Dự án trên GitHub</h2>
          <p className="font-mono text-[11px] text-slate-400">
            <span className="hidden wide:inline">Rê chuột vào thẻ để chiếu lên màn hình 3D.</span>
            <span className="wide:hidden">Vuốt ngang để chiếu lên màn hình 3D.</span>
          </p>
        </div>

        <div
          onScroll={onScroll}
          className="no-scrollbar pointer-events-auto mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[8vw] pb-2 wide:pointer-events-none wide:mt-4 wide:grid wide:overflow-visible wide:px-0 xl:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} active={previewProject === project.id} />
          ))}
        </div>

        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="pointer-events-auto mx-4 mt-3 inline-block bg-slate-950/80 px-2 py-1 font-mono text-xs text-cyan-300 underline-offset-4 hover:underline wide:mx-0"
        >
          Xem tất cả repository →
        </a>
      </div>
    </section>
  );
}
