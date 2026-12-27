import type { PortfolioProject } from '../data/portfolio';

interface ProjectMockupProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function ProjectMockup({ project, compact = false }: ProjectMockupProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#141414] ${
        compact ? 'shadow-md' : 'shadow-[0_24px_60px_-20px_rgba(14,14,14,0.28)]'
      }`}
    >
      <img
        src={project.previewImage}
        alt={`Tampilan website ${project.title}`}
        loading="lazy"
        className="block w-full h-auto select-none"
        draggable={false}
      />
    </div>
  );
}
