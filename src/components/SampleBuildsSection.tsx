import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ParallaxPhoto, WordRevealHeading } from './MotionPrimitives';
import { SETUP_MODULES } from '../data/siteContent';

export function SampleBuildsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="sample-builds"
      className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 border-t border-[#0F2A22]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <WordRevealHeading
            as="h2"
            text="See what we set up for your centre"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
          />
          <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
            Every piece of The Fee Reminder Fix works on the WhatsApp you already use with
            parents.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 space-y-14 sm:space-y-20 lg:space-y-24">
          {SETUP_MODULES.map((mod, index) => {
            const photoFirstOnDesktop = index % 2 === 1;

            return (
              <motion.div
                key={mod.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Text column */}
                <div
                  className={`lg:col-span-5 ${
                    photoFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="inline-block rounded-full bg-[#C8F26B] text-[#0F2A22] px-3.5 py-1 text-xs font-bold tracking-wide">
                    Sample build
                  </span>

                  <h3 className="mt-4 font-display font-bold text-2xl sm:text-3xl leading-[1.14] tracking-[-0.025em] text-[#0F2A22]">
                    {mod.sampleTitle}
                  </h3>

                  <div className="mt-6 space-y-5">
                    <div className="rounded-[24px] bg-white p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[#0F2A22]">
                        What you get
                      </h4>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#0F2A22]/78">
                        {mod.whatYouGet}
                      </p>
                    </div>

                    <div className="rounded-[24px] bg-white p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[#0F2A22]">
                        What changes for you
                      </h4>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#0F2A22]/78">
                        {mod.whatChanges}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Photo column with overlapping coded notification */}
                <div
                  className={`lg:col-span-7 relative pb-8 sm:pb-6 ${
                    photoFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ParallaxPhoto
                    src={mod.imageSrc}
                    alt={mod.imageAlt}
                    width={1264}
                    height={848}
                    curtainColor="#0F2A22"
                  />

                  {/* Coded WhatsApp phone notification overlapping photo corner safely inside viewport */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.48, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute bottom-0 z-20 max-w-[calc(100%-24px)] sm:max-w-[310px] rounded-[20px] bg-[#0F2A22] text-[#F4F2EC] p-4 shadow-xl border border-[#F4F2EC]/15 ${
                      photoFirstOnDesktop ? 'left-3 sm:left-5' : 'right-3 sm:right-5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0 mt-0.5">
                        <MessageCircle className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#C8F26B] truncate">
                            {mod.notificationTitle}
                          </p>
                          <span className="text-[11px] text-[#F4F2EC]/60 whitespace-nowrap shrink-0">
                            {mod.notificationTag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#F4F2EC]/88">
                          {mod.notificationBody}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
