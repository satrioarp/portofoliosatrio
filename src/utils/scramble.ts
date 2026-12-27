const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_';

export function scrambleText(
  el: HTMLElement | null,
  targetText: string,
  durationMs = 420
): () => void {
  if (!el) return () => {};
  let frame = 0;
  const totalFrames = Math.max(8, Math.round(durationMs / 24));
  let rafId = 0;

  const step = () => {
    frame += 1;
    const progress = frame / totalFrames;
    const revealed = Math.floor(progress * targetText.length);

    let out = '';
    for (let i = 0; i < targetText.length; i += 1) {
      const ch = targetText[i];
      if (ch === ' ' || ch === '\n') {
        out += ch;
      } else if (i < revealed) {
        out += ch;
      } else {
        out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
    }
    el.textContent = out;

    if (frame < totalFrames) {
      rafId = requestAnimationFrame(step);
    } else {
      el.textContent = targetText;
    }
  };

  rafId = requestAnimationFrame(step);
  return () => cancelAnimationFrame(rafId);
}
