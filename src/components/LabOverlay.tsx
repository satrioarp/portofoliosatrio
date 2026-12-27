import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import FlexCarousel, { type FlexCarouselItem } from './FlexCarousel';
import MoltenMetal from './MoltenMetal';
import { HoloCard } from './HoloCard';
import Strands from './Strands';

interface LabOverlayProps {
  open: boolean;
  onClose: () => void;
}

const LAB_PHOTOS: FlexCarouselItem[] = [
  {
    src: '/lab/01.jpg',
    alt: 'Satrio among stone cliffs',
    title: 'Stone Passage',
    subtitle: 'Archive 01',
  },
  {
    src: '/lab/02.jpg',
    alt: 'Satrio by the sea wall',
    title: 'Coastal Horizon',
    subtitle: 'Archive 02',
  },
  {
    src: '/lab/03.jpg',
    alt: 'Satrio on a ferry deck at sunset',
    title: 'Golden Crossing',
    subtitle: 'Archive 03',
  },
  {
    src: '/lab/04.jpg',
    alt: 'Satrio in a vinyl cafe wearing Loyalty Is Royalty',
    title: 'Vinyl & Coffee',
    subtitle: 'Archive 04',
  },
  {
    src: '/lab/05.jpg',
    alt: 'Satrio high-angle portrait in courtyard',
    title: 'Courtyard Study',
    subtitle: 'Archive 05',
  },
];

export function LabOverlay({ open, onClose }: LabOverlayProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const carouselWrapRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [selectedPhoto, setSelectedPhoto] = useState<FlexCarouselItem | null>(null);
  const selectedRef = useRef<FlexCarouselItem | null>(null);
  selectedRef.current = selectedPhoto;

  useEffect(() => {
    if (!open) {
      setSelectedPhoto(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedRef.current) {
          setSelectedPhoto(null);
        } else {
          onCloseRef.current();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.55, ease: 'power3.out' }
      );
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleCloseSelected = () => {
    setSelectedPhoto(null);
    const region = carouselWrapRef.current?.querySelector<HTMLElement>('[role="region"]');
    region?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    );
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Lab"
      className="fixed inset-0 z-[950] overflow-hidden bg-[#080205] text-[#ffffff]"
    >
      {/* MoltenMetal WebGL2 plasma filament background */}
      <div className="pointer-events-none fixed inset-0">
        <MoltenMetal
          colors={['#ff0000', '#FF9FFC']}
          coreColor="#FFFFFF"
          speed={0.35}
          scale={4}
          detail={3}
          glow={1.6}
          thickness={1}
          haze={0.75}
          mouseInteraction
          flareOnClick
        />
      </div>

      <div
        ref={contentRef}
        className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-4 sm:px-6 pt-16 pb-6"
      >
        {/* Top Header Row */}
        <div className="pointer-events-none relative z-20 flex items-center">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="pointer-events-auto h-12 w-12 sm:h-14 sm:w-14 shrink-0">
              <Strands
                colors={[
                  '#d95b56',
                  '#ba5046',
                  '#ffa24c',
                  '#ffe0b3',
                  '#000000',
                  '#a20f0f',
                  '#500909',
                ]}
                energy={0.65}
                interactive
                clickPulse
              />
            </div>
            <div>
              <div className="font-ui opacity-70">THE LAB — VISUAL ARCHIVE</div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal uppercase tracking-[-0.03em] leading-none mt-0.5">
                THE LAB
              </h2>
            </div>
          </div>
        </div>

        {/* Dead-center FlexCarousel Container */}
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center px-4 sm:px-6">
          <div
            ref={carouselWrapRef}
            className="pointer-events-auto transition-opacity duration-300"
            style={{
              width: '100%',
              maxWidth: '1440px',
              height: '560px',
              position: 'relative',
              opacity: selectedPhoto ? 0 : 1,
            }}
          >
            <FlexCarousel
              items={LAB_PHOTOS}
              preset="liquid"
              intro="rise"
              cardHeight={0.5}
              gap={12}
              squeeze={0.2}
              focusOnClick
              captions
              onFocusChange={(focused, _idx, item) => {
                setSelectedPhoto(focused ? item : null);
              }}
            />
          </div>
        </div>

        {/* HoloCard Focus View when a photo is selected */}
        {selectedPhoto && (
          <div
            onClick={handleCloseSelected}
            className="fixed inset-0 z-30 flex flex-col items-center justify-center px-4 cursor-zoom-out"
          >
            <div onClick={(e) => e.stopPropagation()} className="cursor-default">
              <div onClick={handleCloseSelected} className="cursor-zoom-out">
                <HoloCard
                  image={selectedPhoto.src}
                  alt={selectedPhoto.alt || selectedPhoto.title}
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
                  width={300}
                  objectPosition="center"
                  idle
                  shadow
                />
              </div>
            </div>
            <div className="mt-5 text-center pointer-events-none">
              <div className="text-[15px] font-medium leading-snug text-white">
                {selectedPhoto.title}
              </div>
              {selectedPhoto.subtitle && (
                <div className="text-[13px] text-white/60 mt-0.5">
                  {selectedPhoto.subtitle}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom hint */}
        <div className="pointer-events-none relative z-20 flex items-center justify-between font-ui opacity-65">
          <span>
            {selectedPhoto
              ? 'MOVE CURSOR TO TILT · CLICK TO CLOSE'
              : 'DRAG, SCROLL, OR CLICK TO INSPECT'}
          </span>
          <span>ESC TO RETURN</span>
        </div>
      </div>
    </div>
  );
}
