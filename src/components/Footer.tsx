import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { EmailCopy } from './EmailCopy';
import Hyperspeed from './Hyperspeed';

interface FooterProps {
  outroProgress: number; // 0..1 across HomeOutro scroll
  labCharge: number; // 0..100
  onChargeChange: React.Dispatch<React.SetStateAction<number>>;
  onOpenLab: () => void;
}

const VOID_WORDS = [
  { text: 'PERFORMANCE', top: '42%', left: '16%', start: 0.04, end: 0.24 },
  { text: 'MOTION', top: '48%', left: '62%', start: 0.08, end: 0.28 },
  { text: 'DETAILS', top: '26%', left: '18%', start: 0.14, end: 0.34 },
  { text: 'CODE', top: '62%', left: '37%', start: 0.18, end: 0.38 },
  { text: 'NICHE DEV', top: '34%', left: '74%', start: 0.22, end: 0.42 },
  { text: 'CRAFT OBSESSED', top: '25%', left: '39%', start: 0.26, end: 0.46 },
  { text: 'ART IN DISGUISE', top: '46%', left: '5%', start: 0.30, end: 0.50 },
  { text: 'EXPERIMENTS', top: '60%', left: '15%', start: 0.34, end: 0.53 },
  { text: 'IMMERSIVE EXPERIENCES', top: '65%', left: '46%', start: 0.38, end: 0.56 },
];

export function Footer({
  outroProgress,
  labCharge,
  onChargeChange,
  onOpenLab,
}: FooterProps) {
  const outroRef = useRef<HTMLDivElement>(null);
  const triggeredRef = useRef(false);
  const lastInputRef = useRef<number>(0);

  // Slower, deliberate overscroll / bottom-scroll charging for 0% -> 100%
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (triggeredRef.current) return;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom && e.deltaY > 0) {
        lastInputRef.current = Date.now();
        onChargeChange((prev) => Math.min(100, +(prev + 0.5).toFixed(2)));
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [onChargeChange]);

  // Smoothly glide back down to 0% when the user stops scrolling/tapping
  useEffect(() => {
    if (labCharge <= 0 || labCharge >= 100) return;
    const timer = window.setInterval(() => {
      if (Date.now() - lastInputRef.current < 500) return;
      onChargeChange((prev) => {
        if (prev >= 100 || prev <= 0) return prev;
        return Math.max(0, +(prev - 0.6).toFixed(2));
      });
    }, 55);
    return () => window.clearInterval(timer);
  }, [labCharge, onChargeChange]);

  // Open The Lab once 100% completes
  useEffect(() => {
    if (labCharge >= 100 && !triggeredRef.current) {
      triggeredRef.current = true;
      const t = window.setTimeout(() => {
        onOpenLab();
        window.setTimeout(() => {
          triggeredRef.current = false;
          onChargeChange(0);
        }, 650);
      }, 220);
      return () => window.clearTimeout(t);
    }
  }, [labCharge, onOpenLab, onChargeChange]);

  const handleTap = () => {
    lastInputRef.current = Date.now();
    onChargeChange((prev) => Math.min(100, +(prev + 3).toFixed(2)));
  };

  const showLabPrompt = outroProgress >= 0.52;
  const promptOpacity = Math.max(0, Math.min(1, (outroProgress - 0.52) / 0.18));

  return (
    <div id="outro" ref={outroRef} className="relative min-h-[380vh] text-[#ffffff]">
      <footer className="sticky top-0 flex h-screen flex-col justify-end overflow-hidden px-4 sm:px-6 pb-[18px]">
        {/* Hyperspeed WebGL highway replacing the crimson box during SCROLL TO LAB */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: promptOpacity,
            pointerEvents: showLabPrompt ? 'auto' : 'none',
          }}
        >
          <Hyperspeed
            curve="winding"
            curvature={1}
            speed={1 + (labCharge / 100) * 1.4}
            boost={3}
            fov={90}
            boostFov={130}
            lanes={3}
            roadWidth={10}
            medianWidth={2}
            density={40}
            trailLength={1}
            lightSize={1}
            poles={20}
            dust={100}
            glow={0.6}
            reflections={0.5}
            roadOpacity={0.1}
            steer={0.35}
            tailColors={['#d856bf', '#d92040', '#c247ac']}
            headColors={['#a20f0f', '#d90969', '#500909']}
            poleColors={['#500909']}
            interactive
            boosting={labCharge > 30}
          />
        </div>

        {/* Phase A: Scattered floating uppercase words drifting through black starburst tunnel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {VOID_WORDS.map((word) => {
            const active =
              outroProgress >= word.start && outroProgress <= word.end;
            const localRatio = active
              ? (outroProgress - word.start) / (word.end - word.start)
              : outroProgress > word.end
                ? 1
                : 0;
            const opacity = active ? Math.sin(localRatio * Math.PI) : 0;
            const translateY = (0.5 - localRatio) * 32;

            return (
              <span
                key={word.text}
                className="absolute font-ui text-white transition-opacity duration-150"
                style={{
                  top: word.top,
                  left: word.left,
                  opacity,
                  transform: `translateY(${translateY}px)`,
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>

        {/* Phase B: Center SCROLL TO LAB + 0% counter */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-300"
          style={{ opacity: promptOpacity }}
        >
          <button
            type="button"
            onClick={handleTap}
            style={{ pointerEvents: showLabPrompt ? 'auto' : 'none' }}
            className="border-0 bg-transparent p-2 text-center font-ui leading-[1.4em] focus:outline-1 focus:outline-offset-4"
          >
            <span className="block">SCROLL TO LAB</span>
            <span className="block">{Math.round(labCharge)}%</span>
          </button>
        </div>

        {/* Bottom single horizontal baseline */}
        <div
          className="relative z-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between transition-opacity duration-300"
          style={{ opacity: promptOpacity }}
        >
          <div className="h-[18px] leading-[18px]">
            <EmailCopy />
          </div>

          <ul className="flex items-center gap-[32px] h-[18px] leading-[18px] sm:absolute sm:left-1/2 sm:bottom-0 sm:-translate-x-1/2">
            {PROFILE.socials.map((social) => (
              <li key={social.label} className="h-[18px] leading-[18px]">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-block h-[18px] leading-[18px] font-ui pr-[1em] hover:opacity-65 transition-opacity"
                >
                  <span>{social.label}</span>
                  <span className="absolute top-0 ml-[0.35em] text-[10px] leading-none">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="h-[18px] leading-[18px] font-ui">
            CODED WITH PASSION AND LOVE.
          </div>
        </div>
      </footer>
    </div>
  );
}
