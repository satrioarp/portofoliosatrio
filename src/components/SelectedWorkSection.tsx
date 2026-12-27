import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type PortfolioProject } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { scrambleText } from '../utils/scramble';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

// 14 cards arranged in a 3D spherical carousel ring
const RING_CARDS = Array.from({ length: 14 }, (_, i) => {
  const angleDeg = (i / 14) * 360;
  const yOffset = ((i % 3) - 1) * 115 + (i % 2 === 0 ? -18 : 22);
  return {
    id: i,
    projectIdx: i % 2,
    angleDeg,
    yOffset,
    radius: 360 + (i % 2) * 55,
    tiltX: ((i % 5) - 2) * 4,
  };
});

export function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [ringLit, setRingLit] = useState(false);
  const titleRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.selected-work-heading', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.selected-work-heading',
          start: 'top 82%',
          once: true,
        },
      });

      // Continuous slow 3D orbital spin on the cylindrical card ring
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotateY: 360,
          duration: 38,
          repeat: -1,
          ease: 'none',
        });
      }

      // 3-phase lifecycle: silhouettes in cloud -> full-color ring at project rows -> silhouettes out
      ScrollTrigger.create({
        trigger: '.work-list-anchor',
        start: 'top 78%',
        end: 'bottom 22%',
        onEnter: () => setRingLit(true),
        onLeave: () => setRingLit(false),
        onEnterBack: () => setRingLit(true),
        onLeaveBack: () => setRingLit(false),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative px-6 pt-[70vh] pb-[40vh]"
    >
      {/* Phase 1: SELECTED WORK heading with scattered silhouette echoes */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="selected-work-heading relative z-10 mx-auto w-full md:w-[60%] pb-[28vh]">
          <h2 className="selected-work-headline">
            SELECTED
            <br />
            WORK
          </h2>
        </div>
      </div>

      {/* Phase 2 & 3: Sticky 3D Spherical Carousel Ring + Project List Rows */}
      <div className="relative min-h-[220vh]">
        {/* Sticky 3D Orbital Ring Viewport */}
        <div
          aria-hidden="true"
          className="pointer-events-none sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
          style={{ perspective: '1150px' }}
        >
          <div
            ref={ringRef}
            className="relative h-[220px] w-[220px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {RING_CARDS.map((card) => {
              const cardProject = PROJECTS[card.projectIdx];
              // When list is active: all cards reveal in color unless hovering a specific row
              const showColor = hoveredId
                ? hoveredId === cardProject.id
                : ringLit;

              return (
                <div
                  key={card.id}
                  className="absolute left-1/2 top-1/2 -ml-[78px] -mt-[49px] w-[156px]"
                  style={{
                    transform: `rotateY(${card.angleDeg}deg) translateZ(${card.radius}px) translateY(${card.yOffset}px) rotateX(${card.tiltX}deg)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="relative overflow-hidden shadow-md">
                    <div
                      className={`transition-opacity duration-500 ${
                        showColor ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <ProjectMockup project={cardProject} compact />
                    </div>
                    <div
                      className={`absolute inset-0 bg-[#2B756F] transition-opacity duration-500 ${
                        showColor ? 'opacity-0' : 'opacity-72'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Project List positioned cleanly inside the orbital scroll window */}
        <div className="work-list-anchor relative z-20 mx-auto -mt-[42vh] max-w-[1376px] pb-[70vh]">
          {PROJECTS.map((project) => {
            const dimmed = hoveredId !== null && hoveredId !== project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => {
                  setHoveredId(project.id);
                  scrambleText(titleRefs.current[project.id], project.title, 340);
                }}
                onMouseLeave={() => {
                  setHoveredId(null);
                }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className={`group cursor-pointer flex flex-col justify-center sm:h-[58.67px] sm:flex-row sm:items-center sm:justify-between transition-opacity duration-200 focus:outline-1 focus:outline-offset-4 ${
                  dimmed ? 'opacity-35' : 'opacity-100'
                }`}
              >
                <span
                  ref={(el) => {
                    titleRefs.current[project.id] = el;
                  }}
                  className="work-row-title text-[var(--text)] transition-colors duration-300"
                >
                  {project.title}
                </span>

                <span className="font-ui text-[var(--text)] transition-colors duration-300">
                  {project.tagsLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
