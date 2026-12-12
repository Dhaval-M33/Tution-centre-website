import { BellRing, CheckCircle2, MessageSquareText } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WordRevealHeading } from './MotionPrimitives';
import { SETUP_MODULES, type SetupModule } from '../data/siteContent';

function ModuleIcon({ name }: { name: SetupModule['iconName'] }) {
  if (name === 'bell') return <BellRing className="w-7 h-7" strokeWidth={2} aria-hidden="true" />;
  if (name === 'message')
    return <MessageSquareText className="w-7 h-7" strokeWidth={2} aria-hidden="true" />;
  return <CheckCircle2 className="w-7 h-7" strokeWidth={2} aria-hidden="true" />;
}

export function WhatChangesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="what-changes"
      className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <WordRevealHeading
            as="h2"
            text="What changes for you"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
          />
          <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
            Built around how Mumbai tuition and coaching centres actually collect fees from
            parents each month.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SETUP_MODULES.map((mod, index) => (
            <motion.article
              key={mod.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              className="rounded-[24px] bg-white p-7 sm:p-8 border border-[#0F2A22]/8 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center mb-6">
                  <ModuleIcon name={mod.iconName} />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug tracking-[-0.02em] text-[#0F2A22]">
                  {mod.changeHeading}
                </h3>
                <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-[#0F2A22]/76">
                  {mod.changeBody}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
