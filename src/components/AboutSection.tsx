import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, TECH_STACK } from '../data/portfolio';
import { EmailCopy } from './EmailCopy';
import { HoloCard } from './HoloCard';
import { scrambleText } from '../utils/scramble';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: introRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          scrambleText(introRef.current, "HELLO, I'M...", 480);
        },
      });

      gsap.from('.about-block', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="px-5">
      {/* Centered intro scramble phrase */}
      <div className="py-[28vh] sm:py-[37vh] text-center">
        <div ref={introRef} className="font-ui">
          HELLO, I&apos;M...
        </div>
      </div>

      {/* Centered 3:4 Portrait HoloCard */}
      <div className="flex justify-center pb-[5vw]">
        <HoloCard
          image="/portrait.jpg"
          alt={PROFILE.fullName}
          preset="bursts"
          foilColor="#e2e6ec"
          intensity={0.18}
          scale={1}
          edgeSparkle={0.3}
          frame={4}
          glare={0.28}
          tiltMax={14}
          hoverScale={1.04}
          radius={14}
          width={240}
          objectPosition="65% 65%"
          idle
          shadow
        />
      </div>

      {/* 12-column staggered editorial layout: each block on its own full-width grid row */}
      <div className="about-grid mx-auto max-w-[1440px] grid grid-cols-12 gap-x-[2.5ch] pt-8">
        {/* 1. cols 7/-1, mb-[7ch], justified */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mb-[7ch]">
          <div className="col-span-12 md:col-start-7 md:col-end-13 max-w-[40ch] text-justify font-ui">
            HI I&apos;M {PROFILE.fullName}. A FULL-STACK DEVELOPER SHAPING THOUGHTFUL INTERFACES AND
            SCALABLE SYSTEMS FROM END TO END.
          </div>
        </div>

        {/* 2. cols 8/-1, mb-[7ch], justified */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mb-[7ch]">
          <div className="col-span-12 md:col-start-8 md:col-end-13 max-w-[40ch] text-justify font-ui">
            BEYOND INTERACTIVE MOTION AND MINIMALIST UI, I ENGINEER CUSTOM MANAGEMENT PLATFORMS,
            E-GOVERNMENT PORTALS, AND DATA-DRIVEN WEB APPLICATIONS.
          </div>
        </div>

        {/* 3. cols 8/-1, mb-0, justified */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mb-0">
          <div className="col-span-12 md:col-start-8 md:col-end-13 max-w-[40ch] text-justify font-ui">
            EVERY LAYER MATTERS—FROM CLEAN DATABASE ARCHITECTURE AND FAST APIS TO FLUID FRONTEND
            DETAILS THAT FEEL EFFORTLESS TO USE.
          </div>
        </div>

        {/* 4. cols 1/8, right-aligned, mb-[7ch] */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mt-[7ch] mb-[7ch]">
          <div className="col-span-12 md:col-start-1 md:col-end-8 md:justify-self-end md:text-right max-w-[40ch] font-ui">
            CURRENTLY WORKING FREELANCE, BUT ALSO OPEN TO FULL-TIME OPPORTUNITIES.
          </div>
        </div>

        {/* 5. Tech stack (cols 8/-1, plain vertical list, mb-[7ch]) */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mb-[7ch]">
          <div className="col-span-12 md:col-start-8 md:col-end-13 flex flex-col gap-[3ch] font-ui">
            <div>USUALLY USING</div>
            <ul className="flex flex-col gap-[1ch]">
              {TECH_STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6. Location (cols 1/8, right-aligned, mb-0) */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mb-0">
          <div className="col-span-12 md:col-start-1 md:col-end-8 md:justify-self-end md:text-right max-w-[40ch] font-ui">
            CURRENTLY BASED IN GMT +7 (INDONESIA). AVAILABLE WORLDWIDE.
          </div>
        </div>

        {/* 7. Email CTA (cols 8/-1, mb-[7ch]) */}
        <div className="about-block col-span-12 grid grid-cols-12 gap-x-[2.5ch] mt-[3ch] mb-[7ch]">
          <div className="col-span-12 md:col-start-8 md:col-end-13">
            <EmailCopy />
          </div>
        </div>
      </div>
    </section>
  );
}
