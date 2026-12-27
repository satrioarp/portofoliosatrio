import { useEffect } from 'react';
import { PROJECTS, type PortfolioProject } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface FullWorkOverlayProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSwitchProject: (project: PortfolioProject) => void;
}

export function FullWorkOverlay({
  project,
  onClose,
  onSwitchProject,
}: FullWorkOverlayProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[2147483647] h-[100dvh] w-full bg-[#3DCABE] text-[#000000] overflow-hidden"
    >
      <div className="grid h-full grid-cols-12 gap-x-4 px-4 sm:px-6">
        {/* Left Metadata Column (cols 1/7) with close-x cursor on empty area */}
        <div
          data-igor-cursor="close-x"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="col-span-12 lg:col-span-6 flex flex-col justify-between py-6"
        >
          {/* Top staggered WORK / 01 OF 02 + Close button */}
          <div className="grid grid-cols-2 gap-4 items-start">
            <div className="font-ui">WORK</div>
            <div className="flex items-center justify-between font-ui">
              <span>
                {project.index} OF {String(PROJECTS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                data-igor-cursor="close-x"
                className="font-ui border-0 bg-transparent p-0 underline underline-offset-4"
              >
                CLOSE [ × ]
              </button>
            </div>
          </div>

          {/* Middle Metadata */}
          <div className="my-auto space-y-6 py-8 max-w-[44ch]">
            <div className="grid grid-cols-12 gap-2 font-ui">
              <span className="col-span-4 opacity-60">NAME</span>
              <span className="col-span-8">{project.title.toUpperCase()}</span>
            </div>
            <div className="grid grid-cols-12 gap-2 font-ui">
              <span className="col-span-4 opacity-60">TYPE</span>
              <span className="col-span-8">{project.type}</span>
            </div>
            <div className="grid grid-cols-12 gap-2 font-ui">
              <span className="col-span-4 opacity-60">ABOUT</span>
              <span className="col-span-8">{project.description}</span>
            </div>
            <div className="grid grid-cols-12 gap-2 font-ui">
              <span className="col-span-4 opacity-60">STACK</span>
              <span className="col-span-8">{project.stackList.join(' / ')}</span>
            </div>
            <div className="pt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-ui underline underline-offset-4 hover:opacity-65 transition-opacity"
              >
                OPEN LIVE SITE ↗
              </a>
            </div>
          </div>

          {/* Bottom NEXT WORK switcher */}
          <div className="grid grid-cols-2 gap-4 items-end">
            <div className="font-ui opacity-60">NEXT WORK</div>
            <button
              type="button"
              onClick={() => onSwitchProject(nextProject)}
              className="font-ui text-left border-0 bg-transparent p-0 underline underline-offset-4 hover:opacity-65 transition-opacity"
            >
              {nextProject.title.toUpperCase()}
            </button>
          </div>
        </div>

        {/* Right Scrollable Gallery Column (cols 7/12) */}
        <div
          data-igor-cursor="scroll"
          className="col-span-12 lg:col-span-5 lg:col-start-7 h-full overflow-y-auto py-6 space-y-6 pr-1"
        >
          {[0, 1, 2].map((frame) => (
            <a
              key={frame}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <ProjectMockup project={project} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
