import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioProject } from './data/portfolio';
import { DynamicBackdrop } from './components/DynamicBackdrop';
import { EntryPreloader } from './components/EntryPreloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { VisitorNotesSection } from './components/VisitorNotesSection';
import { Footer } from './components/Footer';
import { FullWorkOverlay } from './components/FullWorkOverlay';
import { LabOverlay } from './components/LabOverlay';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [sectionTheme, setSectionTheme] = useState<'hero' | 'aqua' | 'outro'>('hero');
  const [outroProgress, setOutroProgress] = useState(0);
  const [labOpen, setLabOpen] = useState(false);
  const [labCharge, setLabCharge] = useState(0);
  const [activeWork, setActiveWork] = useState<PortfolioProject | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Deterministic scroll-driven theme & HomeOutro progress (0..1)
  useEffect(() => {
    const updateOnScroll = () => {
      const outroEl = document.getElementById('outro');
      const aboutEl = document.getElementById('about');
      const vh = window.innerHeight;

      if (outroEl) {
        const rect = outroEl.getBoundingClientRect();
        if (rect.top <= vh * 0.25) {
          setSectionTheme('outro');
          const scrollable = Math.max(1, outroEl.offsetHeight - vh);
          const prog = Math.max(0, Math.min(1, -rect.top / scrollable));
          setOutroProgress(prog);
          return;
        }
      }

      setOutroProgress(0);
      if (aboutEl && aboutEl.getBoundingClientRect().top <= vh * 0.65) {
        setSectionTheme('aqua');
      } else {
        setSectionTheme('hero');
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateOnScroll);
  }, []);

  // Sync <html data-theme>
  useEffect(() => {
    const isDark = labOpen || sectionTheme === 'outro';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [sectionTheme, labOpen]);

  // Pause Lenis when an overlay is open
  useEffect(() => {
    if (labOpen || activeWork) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [labOpen, activeWork]);

  const handleGoIndex = useCallback(() => {
    setLabOpen(false);
    setActiveWork(null);
    window.requestAnimationFrame(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const handleGoLab = useCallback(() => {
    setActiveWork(null);
    setLabOpen(true);
  }, []);

  const handleCloseLab = useCallback(() => {
    setLabOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen">
      {!loadingDone && <EntryPreloader onDone={() => setLoadingDone(true)} />}

      <DynamicBackdrop
        sectionTheme={sectionTheme}
        outroProgress={outroProgress}
        labOpen={labOpen}
        labCharge={labCharge}
      />
      <div className="film-grain" aria-hidden="true" />

      <Navbar
        labOpen={labOpen}
        onGoIndex={handleGoIndex}
        onGoLab={handleGoLab}
      />

      <main
        className={`relative z-[6] transition-opacity duration-300 ${
          labOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <HeroSection />
        <AboutSection />
        <SelectedWorkSection onSelectProject={setActiveWork} />
        <VisitorNotesSection />
        <Footer
          outroProgress={outroProgress}
          labCharge={labCharge}
          onChargeChange={setLabCharge}
          onOpenLab={handleGoLab}
        />
      </main>

      <FullWorkOverlay
        project={activeWork}
        onClose={() => setActiveWork(null)}
        onSwitchProject={setActiveWork}
      />

      <LabOverlay open={labOpen} onClose={handleCloseLab} />
    </div>
  );
}
