import { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrambleText } from '../utils/scramble';

interface EmailCopyProps {
  className?: string;
}

export function EmailCopy({ className = '' }: EmailCopyProps) {
  const btnTextRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    window.requestAnimationFrame(() => {
      scrambleText(tooltipRef.current, '[ CLICK TO COPY ]', 320);
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }

    scrambleText(btnTextRef.current, 'EMAIL COPIED!', 320);
    window.setTimeout(() => {
      scrambleText(btnTextRef.current, PROFILE.email, 360);
    }, 1800);
  };

  return (
    <div className={`relative inline-block leading-[18px] ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="block h-[18px] leading-[18px] font-ui text-left border-0 bg-transparent p-0 focus:outline-1 focus:outline-offset-4"
      >
        <span ref={btnTextRef}>{PROFILE.email}</span>
      </button>

      {hovered && (
        <span
          ref={tooltipRef}
          className="pointer-events-none absolute left-1/2 top-full mt-[0.25em] -translate-x-1/2 whitespace-nowrap font-ui"
        >
          [ CLICK TO COPY ]
        </span>
      )}
    </div>
  );
}
