import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#&%$[]/_+-=';

/**
 * Real ASCII scramble hook for loading lines, project hover states,
 * and the About cover/open transition.
 */
export function useScrambleText(
  target: string,
  trigger: unknown = true,
  durationMs = 420
): string {
  const [text, setText] = useState(target);

  useEffect(() => {
    if (!trigger) {
      setText(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const revealed = Math.floor(progress * target.length);

      let out = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === ' ' || ch === '\n') {
          out += ch;
        } else if (i < revealed) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setText(out);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setText(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, trigger, durationMs]);

  return text;
}
