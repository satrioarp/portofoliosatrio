import { useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrambleText } from '../utils/scramble';

interface NavbarProps {
  labOpen: boolean;
  onGoIndex: () => void;
  onGoLab: () => void;
}

export function Navbar({ labOpen, onGoIndex, onGoLab }: NavbarProps) {
  const indexRef = useRef<HTMLSpanElement>(null);
  const labRef = useRef<HTMLSpanElement>(null);

  const indexLabel = labOpen ? 'INDEX' : '__INDEX';
  const labLabel = labOpen ? '__THE LAB' : 'THE LAB';

  return (
    <header className="fixed left-0 top-0 z-[999] w-full px-4 pt-[15px] sm:px-6 sm:pt-[20px] pointer-events-none">
      <div className="grid grid-cols-12 gap-x-[16px] items-start">
        {/* Col 1/2: Brand */}
        <div className="col-start-1 col-end-5 sm:col-end-2 pointer-events-auto">
          <button
            type="button"
            onClick={onGoIndex}
            className="block h-[18px] leading-[18px] font-ui whitespace-nowrap border-0 bg-transparent p-0 text-left focus:outline-1 focus:outline-offset-4"
          >
            {PROFILE.brand}
          </button>
        </div>

        {/* Col 2/4: PORTFOLIO V04 right-aligned at col 3 end (x ≈ 356px) */}
        <div className="hidden sm:block col-start-2 col-end-4 justify-self-end pointer-events-auto">
          <span className="block h-[18px] leading-[18px] font-ui whitespace-nowrap">
            {PROFILE.version}
          </span>
        </div>

        {/* Col 7/-1: Right-aligned vertical nav stack */}
        <nav
          aria-label="Primary Navigation"
          className="col-start-7 col-end-13 justify-self-end flex flex-col items-end gap-[4px] pointer-events-auto"
        >
          <button
            type="button"
            onClick={onGoIndex}
            onMouseEnter={() => {
              if (labOpen) scrambleText(indexRef.current, 'GO TO INDEX', 260);
            }}
            onMouseLeave={() => {
              if (indexRef.current) indexRef.current.textContent = indexLabel;
            }}
            className="block h-[18px] leading-[18px] font-ui border-0 bg-transparent p-0 text-right focus:outline-1 focus:outline-offset-4"
          >
            <span ref={indexRef}>{indexLabel}</span>
          </button>

          <button
            type="button"
            onClick={onGoLab}
            onMouseEnter={() => {
              if (!labOpen) scrambleText(labRef.current, 'GO TO THE LAB', 260);
            }}
            onMouseLeave={() => {
              if (labRef.current) labRef.current.textContent = labLabel;
            }}
            className="block h-[18px] leading-[18px] font-ui border-0 bg-transparent p-0 text-right focus:outline-1 focus:outline-offset-4"
          >
            <span ref={labRef}>{labLabel}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
