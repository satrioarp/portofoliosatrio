import { useEffect, useState } from 'react';
import RefineFrame, { type RefineStatus } from './RefineFrame';

interface EntryPreloaderProps {
  onDone: () => void;
}

export function EntryPreloader({ onDone }: EntryPreloaderProps) {
  const [status, setStatus] = useState<RefineStatus>('queued');
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStatus('generating'), 180);
    const t2 = window.setTimeout(() => setStatus('refining'), 950);
    const t3 = window.setTimeout(() => setStatus('complete'), 1750);
    const t4 = window.setTimeout(() => setFadingOut(true), 2650);
    const t5 = window.setTimeout(() => onDone(), 3250);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [onDone]);

  const handleSkip = () => {
    setFadingOut(true);
    window.setTimeout(onDone, 350);
  };

  return (
    <div
      className={`fixed inset-0 z-[2147483647] bg-[#000000] text-[#ffffff] transition-opacity duration-600 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-viewport RefineFrame WebGL2 mist-to-focus loading gate */}
      <RefineFrame
        status={status}
        radius={0}
        background="#0a1615"
        color="#f5f5f5"
        stageDuration={380}
        sweep
        showStatus
        hideAfter={700}
        className="entry-gate-frame"
        labels={{
          queued: 'Initializing',
          generating: 'Loading Experience',
          refining: 'Refining Motion',
          complete: 'Ready',
        }}
      >
        <img
          src="/previews/hero-gate.jpg"
          alt="Satrio Portfolio Hero Preview"
          className="object-cover object-center"
        />
      </RefineFrame>

      {/* Skip button in top-right */}
      <div className="pointer-events-none fixed inset-0 z-10 flex items-start justify-end px-4 py-5 sm:px-6">
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto font-ui text-[#000000] opacity-70 hover:opacity-100 transition-opacity border-0 bg-transparent p-0"
        >
          SKIP INTRO [ × ]
        </button>
      </div>
    </div>
  );
}
