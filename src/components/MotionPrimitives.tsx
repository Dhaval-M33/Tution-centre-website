import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ImageOff } from 'lucide-react';

interface WordRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}

export function WordRevealHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
}: WordRevealHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    if (as === 'h1') return <h1 className={className}>{text}</h1>;
    if (as === 'h3') return <h3 className={className}>{text}</h3>;
    return <h2 className={className}>{text}</h2>;
  }

  const MotionTag = as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '100%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  curtainColor?: string;
}

export function ParallaxPhoto({
  src,
  alt,
  width = 1264,
  height = 848,
  className = '',
  curtainColor = '#0F2A22',
}: ParallaxPhotoProps) {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={frameRef}
      className={`relative overflow-hidden rounded-[24px] bg-[#173D32] aspect-[3/2] ${className}`}
    >
      {failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-[#F4F2EC]/80 bg-gradient-to-br from-[#0F2A22] to-[#173D32]">
          <ImageOff className="w-8 h-8 text-[#C8F26B]" aria-hidden="true" />
          <p className="text-sm text-center max-w-xs">{alt}</p>
        </div>
      ) : (
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className="w-full h-[112%] -mt-[6%]"
        >
          <motion.img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.85 }}
            whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}

      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 1, backgroundColor: curtainColor }}
          className="pointer-events-none absolute inset-0 z-10"
        />
      )}
    </div>
  );
}

interface AnimatedRupeeProps {
  value: number;
  className?: string;
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function AnimatedRupee({ value, className = '' }: AnimatedRupeeProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);
  const previousRef = useRef(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      previousRef.current = value;
      return;
    }

    if (!isInView) return;

    const from = previousRef.current;
    const controls = animate(from, value, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
      onComplete: () => {
        previousRef.current = value;
      },
    });

    return () => controls.stop();
  }, [value, isInView, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      ₹{inrFormatter.format(displayValue)}
    </span>
  );
}
