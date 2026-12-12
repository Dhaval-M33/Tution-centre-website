import { useRef } from 'react';
import { CalendarCheck2, ClipboardList, Send } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { WordRevealHeading } from './MotionPrimitives';
import { HOW_IT_WORKS_STEPS } from '../data/siteContent';

const STEP_ICONS = [CalendarCheck2, ClipboardList, Send];

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 62%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 border-t border-[#0F2A22]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <WordRevealHeading
            as="h2"
            text="How it works for you"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
          />
          <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
            You answer a few questions once and check everything before it goes live. We take
            care of the setup.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 relative">
          {/* Desktop horizontal connecting highlight track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[26px] left-[44px] right-[44px] h-3 rounded-full bg-[#0F2A22] p-0.5 overflow-hidden"
          >
            <motion.div
              style={{
                scaleX: prefersReducedMotion ? 1 : lineProgress,
                originX: 0,
              }}
              className="w-full h-full rounded-full bg-[#C8F26B]"
            />
          </div>

          {/* Mobile vertical connecting highlight track */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-[28px] bottom-[28px] left-[22px] w-3 rounded-full bg-[#0F2A22] p-0.5 overflow-hidden"
          >
            <motion.div
              style={{
                scaleY: prefersReducedMotion ? 1 : lineProgress,
                originY: 0,
              }}
              className="w-full h-full rounded-full bg-[#C8F26B]"
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <motion.li
                  key={step.stepLabel}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pl-12 md:pl-0 flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-5 -ml-12 md:ml-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] border-[3px] border-[#0F2A22] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" strokeWidth={2.1} aria-hidden="true" />
                    </div>
                    <span className="inline-block rounded-full bg-[#C8F26B] text-[#0F2A22] px-3 py-1 text-xs font-bold md:hidden">
                      {step.stepLabel}
                    </span>
                  </div>

                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-[24px] bg-white p-6 sm:p-7 border border-[#0F2A22]/8 flex-1"
                  >
                    <p className="hidden md:inline-block rounded-full bg-[#C8F26B] text-[#0F2A22] px-3 py-1 text-xs font-bold mb-4">
                      {step.stepLabel}
                    </p>
                    <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug tracking-[-0.02em] text-[#0F2A22]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#0F2A22]/76">
                      {step.body}
                    </p>
                  </motion.div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
