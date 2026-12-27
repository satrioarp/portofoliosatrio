import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { EmailCopy } from './EmailCopy';
import RippleDistortion from './RippleDistortion';
import { scrambleText } from '../utils/scramble';

const ROLE_PAIRS: [string, string][] = [
  ['FULL-STACK DEVELOPER', 'SYSTEM ARCHITECT'],
  ['FULL-STACK ENGINEER', 'PRODUCT BUILDER'],
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const roleLine1Ref = useRef<HTMLSpanElement>(null);
  const roleLine2Ref = useRef<HTMLSpanElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const burstLayerRef = useRef<HTMLDivElement>(null);

  const [roleIdx, setRoleIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.1,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIdx((prev) => {
        const next = (prev + 1) % ROLE_PAIRS.length;
        scrambleText(roleLine1Ref.current, ROLE_PAIRS[next][0], 450);
        scrambleText(roleLine2Ref.current, ROLE_PAIRS[next][1], 450);
        return next;
      });
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  // Signature Glimpses radial light-streak & stepped ghost-trail burst on slide transition
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (previewCardRef.current) {
      gsap.fromTo(
        previewCardRef.current,
        {
          scale: 1.12,
          filter: 'blur(7px) brightness(1.35)',
          skewX: -6,
        },
        {
          scale: 1,
          filter: 'blur(0px) brightness(1)',
          skewX: 0,
          duration: 0.62,
          ease: 'power3.out',
        }
      );
    }

    if (burstLayerRef.current) {
      const rings = burstLayerRef.current.querySelectorAll('.burst-echo');
      gsap.fromTo(
        rings,
        { opacity: 0.85, scale: 1.02 },
        {
          opacity: 0,
          scale: 1.48,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power2.out',
        }
      );
    }
  }, [slideIdx]);

  const activeProject = PROJECTS[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % PROJECTS.length);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between px-4 sm:px-6 overflow-hidden"
    >
      <div className="grid flex-1 grid-cols-12 gap-x-[16px]">
        {/* Left Column Cluster (cols 1/6) with exact 6-row alternating stagger */}
        <div className="col-span-12 lg:col-start-1 lg:col-end-6 grid content-between h-full pt-[73px] pb-[3vw] gap-y-6 lg:gap-y-0">
          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-4 col-end-7 font-ui">{PROFILE.fullName}</div>
          </div>

          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-1 col-end-4 text-right font-ui">
              <span ref={roleLine1Ref} className="block">
                {ROLE_PAIRS[roleIdx][0]}
              </span>
              <span ref={roleLine2Ref} className="block">
                {ROLE_PAIRS[roleIdx][1]}
              </span>
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-4 col-end-7 font-ui">
              <span className="block">DESIGNING CLEAN INTERFACES</span>
              <span className="block">BUILDING RELIABLE BACKENDS</span>
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-1 col-end-4 text-right font-ui">
              <span className="block">FROM DATABASE TO PIXEL</span>
              <span className="block">END-TO-END WEB BUILDS</span>
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-4 col-end-7 font-ui">
              <span className="block">TURNING COMPLEX</span>
              <span className="block">IDEAS INTO</span>
              <span className="block">SIMPLE</span>
              <span className="block">FAST, THOUGHTFUL</span>
              <span className="block">AND SEAMLESS</span>
              <span className="block">DIGITAL PRODUCTS</span>
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-6 gap-x-[16px]">
            <div className="col-start-4 col-end-7 font-ui">
              <span className="block">AVAILABLE FOR WORK</span>
              <span className="block">{PROFILE.monthYear}</span>
            </div>
            <div className="col-start-1 col-end-4 row-start-2 text-right self-end pt-4">
              <EmailCopy />
            </div>
          </div>
        </div>

        {/* Right Column: Glimpses of Work Slider (cols 7/13) */}
        <div className="hero-stagger relative col-span-12 lg:col-start-7 lg:col-end-13 flex flex-col justify-end pb-8 lg:pb-[3vw]">
          <div className="relative grid grid-cols-4 gap-x-[16px]">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous project glimpse"
              className="absolute inset-y-0 left-0 z-10 w-1/2 bg-transparent border-0 cursor-w-resize"
            />
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next project glimpse"
              className="absolute inset-y-0 right-0 z-10 w-1/2 bg-transparent border-0 cursor-e-resize"
            />

            {/* Row 1: 16:10 Preview Card Slot with radial burst echoes */}
            <div className="relative col-start-2 col-end-4 mb-6 sm:mb-[5vw] w-[216px]">
              {/* Radial burst echoes triggered on slide switch */}
              <div
                ref={burstLayerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
              >
                <div className="burst-echo absolute inset-0 opacity-0 bg-white/60 blur-md" />
                <div className="burst-echo absolute inset-0 opacity-0 border-2 border-white/80 blur-[2px]" />
                <div className="burst-echo absolute inset-0 opacity-0 bg-[#e89fb5]/40 blur-lg" />
              </div>

              <div
                ref={previewCardRef}
                className="relative z-20"
                style={{
                  transform: 'perspective(650px) rotateY(-8deg) rotateX(3deg)',
                }}
              >
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-[112px] shadow-md overflow-hidden"
                  title={`Open ${activeProject.title}`}
                >
                  <RippleDistortion
                    src={activeProject.previewImage}
                    brushSize={85}
                    strength={0.18}
                    swirl={1}
                    rings={4}
                    grayscale={false}
                    tint="#35afa5"
                    tintAmount={0.08}
                    trigger="both"
                    quality="medium"
                  />
                </a>
              </div>
            </div>

            <div className="col-start-1 col-end-3 row-start-2 text-right font-ui">
              GLIMPSES OF WORK
            </div>

            <div className="col-start-3 col-end-5 row-start-3 text-left font-ui">
              {String(slideIdx + 1).padStart(2, '0')} OF{' '}
              {String(PROJECTS.length).padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom full-width single-line display headline */}
      <div className="w-full overflow-hidden pb-1">
        <h1 className="hero-display-headline">FULL-STACK DEVELOPER</h1>
      </div>
    </section>
  );
}
