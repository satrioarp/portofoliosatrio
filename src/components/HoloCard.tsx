import { useEffect, useRef, useState } from 'react';

export interface HoloCardProps {
  image: string;
  alt?: string;
  preset?: 'bursts' | 'holo' | 'foil';
  foilColor?: string;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  tiltMax?: number;
  hoverScale?: number;
  radius?: number;
  width?: number | string;
  idle?: boolean;
  shadow?: boolean;
  objectPosition?: string;
  className?: string;
}

export function HoloCard({
  image,
  alt = 'Holo Card',
  preset = 'bursts',
  foilColor = '#e2e6ec',
  intensity = 0.85,
  scale = 1,
  edgeSparkle = 0.8,
  frame = 4,
  glare = 0.5,
  tiltMax = 14,
  hoverScale = 1.04,
  radius = 14,
  width = 320,
  idle = true,
  shadow = true,
  objectPosition = 'center',
  className = '',
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50, rx: 0, ry: 0 });
  const [idleTilt, setIdleTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50 });

  useEffect(() => {
    if (!idle || hovered) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      setIdleTilt({
        rx: Math.sin(t * 1.1) * 3.5,
        ry: Math.cos(t * 0.85) * 4.5,
        x: 50 + Math.cos(t * 0.9) * 18,
        y: 50 + Math.sin(t * 1.15) * 18,
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [idle, hovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    const ry = ((px - 50) / 50) * tiltMax;
    const rx = -((py - 50) / 50) * tiltMax;

    setPointer({ x: px, y: py, rx, ry });
  };

  const active = hovered ? pointer : idleTilt;
  const currentScale = hovered ? scale * hoverScale : scale;

  return (
    <div
      className={`holo-card-perspective inline-block ${className}`}
      style={{
        perspective: '1000px',
        width: typeof width === 'number' ? `${width}px` : width,
        maxWidth: '100%',
      }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setPointer({ x: 50, y: 50, rx: 0, ry: 0 });
        }}
        onMouseMove={handleMouseMove}
        className="holo-card relative aspect-[3/4] w-full overflow-hidden transition-transform duration-200 ease-out will-change-transform"
        style={{
          borderRadius: `${radius}px`,
          padding: `${frame}px`,
          background: `linear-gradient(135deg, ${foilColor}, #9aa3b2 45%, ${foilColor} 75%, #7c8594)`,
          transform: `rotateX(${active.rx.toFixed(2)}deg) rotateY(${active.ry.toFixed(
            2
          )}deg) scale(${currentScale})`,
          boxShadow: shadow
            ? hovered
              ? '0 28px 60px -14px rgba(0, 0, 0, 0.52), 0 0 28px -6px rgba(226, 230, 236, 0.35)'
              : '0 18px 40px -16px rgba(0, 0, 0, 0.4)'
            : 'none',
        }}
      >
        {/* Inner framed image & foil layers */}
        <div
          className="holo-card-inner relative h-full w-full overflow-hidden bg-[#111]"
          style={{ borderRadius: `${Math.max(0, radius - frame)}px` }}
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            draggable={false}
            style={{ objectPosition }}
            className="h-full w-full object-cover select-none"
          />

          {/* Holographic bursts / rainbow foil layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-color-dodge transition-opacity duration-300"
            style={{
              opacity: hovered ? intensity : intensity * 0.45,
              backgroundImage:
                preset === 'bursts'
                  ? `repeating-conic-gradient(from ${
                      active.x * 1.8
                    }deg at ${active.x}% ${active.y}%, rgba(255,0,128,0.32) 0deg, rgba(0,255,213,0.28) 24deg, rgba(255,230,0,0.26) 48deg, rgba(120,115,255,0.32) 72deg, rgba(255,0,128,0.32) 90deg), linear-gradient(125deg, transparent 15%, rgba(255,255,255,0.35) 50%, transparent 85%)`
                  : `linear-gradient(115deg, rgba(255,0,128,0.3), rgba(0,255,213,0.3), rgba(255,230,0,0.3))`,
              backgroundPosition: `${active.x}% ${active.y}%`,
              backgroundSize: '150% 150%',
            }}
          />

          {/* Edge sparkle / metallic glitter rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
            style={{
              opacity: hovered ? edgeSparkle : edgeSparkle * 0.35,
              borderRadius: `${Math.max(0, radius - frame)}px`,
              boxShadow: `inset 0 0 18px rgba(255,255,255,0.65), inset 0 0 4px ${foilColor}`,
              backgroundImage: `radial-gradient(circle at ${active.x}% ${active.y}%, rgba(255,255,255,0.32) 0%, transparent 55%)`,
            }}
          />

          {/* Dynamic specular glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-200"
            style={{
              opacity: hovered ? glare : glare * 0.3,
              background: `radial-gradient(circle at ${active.x}% ${active.y}%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.25) 28%, transparent 62%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
