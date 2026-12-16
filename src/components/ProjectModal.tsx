import { ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustration';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-[#1D2B44] dark:bg-[#132240]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#1D2B44] dark:bg-[#132240]/95 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        <ProjectIllustration variant={project.illustration} title={project.title} />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.technologies.join(' · ')}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {project.fullDescription}
          </p>

          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-[#1D2B44]">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Key Deliverables &amp; Implementation
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 whitespace-nowrap"
            >
              <Github className="h-4 w-4" />
              View Repository
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#1D2B44] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" />
              Back to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
