import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/siteContent';

interface InfiniteRowProps {
  items: string[];
  direction: 'left' | 'right';
  baseSpeed: number;
  variant: 'primary' | 'secondary';
}

function InfiniteRow({ items, direction, baseSpeed, variant }: InfiniteRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const firstCopy = firstCopyRef.current;
    if (!track || !firstCopy) return;

    if (prefersReducedMotion) {
      track.style.transform = 'translate3d(0px, 0, 0)';
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let offset = 0;
    let currentFactor = 1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetFactor = hoveredRef.current ? 0.25 : 1;
      currentFactor += (targetFactor - currentFactor) * Math.min(1, dt * 6);

      const copyWidth = firstCopy.offsetWidth;
      if (copyWidth > 0) {
        const delta = baseSpeed * currentFactor * dt;
        if (direction === 'left') {
          offset -= delta;
          if (offset <= -copyWidth) offset += copyWidth;
        } else {
          offset += delta;
          if (offset >= 0) offset -= copyWidth;
        }
        track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    // Start right-moving row shifted by one copy so it seamlessly scrolls rightward
    if (direction === 'right') {
      offset = -(firstCopy.offsetWidth || 600);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, baseSpeed, prefersReducedMotion]);

  const repeatedItems = [...items, ...items];

  const renderGroup = (isDuplicate: boolean) => (
    <div
      ref={isDuplicate ? undefined : firstCopyRef}
      aria-hidden={isDuplicate}
      className="flex items-center shrink-0"
    >
      {repeatedItems.map((item, idx) => (
        <div key={`${item}-${idx}`} className="flex items-center shrink-0">
          {variant === 'primary' ? (
            <span className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.03em] text-white whitespace-nowrap px-4 sm:px-6">
              {item}
            </span>
          ) : (
            <span className="font-sans font-medium text-xs sm:text-base lg:text-lg uppercase tracking-[0.2em] text-[#F4F2EC]/60 whitespace-nowrap px-4 sm:px-6">
              {item}
            </span>
          )}
          <span
            aria-hidden="true"
            className={`rounded-full bg-[#C8F26B] shrink-0 ${
              variant === 'primary' ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5'
            }`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="w-full overflow-hidden py-2.5 sm:py-3"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className={`flex w-max will-change-transform ${
          prefersReducedMotion ? 'flex-wrap justify-center w-full gap-y-2' : ''
        }`}
      >
        {prefersReducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-y-2 px-4">
            {items.map((item, idx) => (
              <div key={item} className="flex items-center">
                {variant === 'primary' ? (
                  <span className="font-display font-bold text-xl sm:text-3xl tracking-[-0.03em] text-white px-3">
                    {item}
                  </span>
                ) : (
                  <span className="font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.18em] text-[#F4F2EC]/60 px-3">
                    {item}
                  </span>
                )}
                {idx < items.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`rounded-full bg-[#C8F26B] shrink-0 ${
                      variant === 'primary' ? 'w-2 h-2' : 'w-1.5 h-1.5'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <>
            {renderGroup(false)}
            {renderGroup(true)}
          </>
        )}
      </div>
    </div>
  );
}

export function MarqueeBand() {
  return (
    <section
      aria-label="What we set up"
      className="w-full overflow-hidden bg-[#081914] border-y border-[#F4F2EC]/10 py-5 sm:py-7"
    >
      <InfiniteRow
        items={MARQUEE_ROW_ONE}
        direction="left"
        baseSpeed={52}
        variant="primary"
      />
      <div className="mt-1 sm:mt-2">
        <InfiniteRow
          items={MARQUEE_ROW_TWO}
          direction="right"
          baseSpeed={36}
          variant="secondary"
        />
      </div>
    </section>
  );
}
