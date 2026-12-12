import { useRef, useState } from 'react';
import { Check, MapPin, Plus } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { BookingButton, BrandLogo, BrandMark } from './BrandMark';
import { WordRevealHeading } from './MotionPrimitives';
import { AUDIT_CALL_TAKEAWAYS, FAQ_ITEMS, SITE } from '../data/siteContent';

export function FounderSection() {
  const prefersReducedMotion = useReducedMotion();
  const [founderPhotoFailed, setFounderPhotoFailed] = useState(false);

  return (
    <section className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 border-t border-[#0F2A22]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-12 border border-[#0F2A22]/8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Founder 4:5 portrait framed in highlight colour */}
            <div className="md:col-span-5 lg:col-span-4 flex justify-center md:justify-start">
              <div className="w-full max-w-[260px] sm:max-w-[288px] aspect-[4/5] rounded-[26px] bg-[#C8F26B] p-1.5 relative">
                <div className="w-full h-full rounded-[20px] overflow-hidden relative bg-[#0F2A22] flex flex-col items-center justify-center">
                  {founderPhotoFailed ? (
                    <div className="w-full h-full bg-[#C8F26B] flex flex-col items-center justify-center p-8">
                      <BrandMark
                        className="w-36 h-36 sm:w-44 sm:h-44"
                        tileBg="#C8F26B"
                        glyphColor="#0F2A22"
                        dotColor="#0F2A22"
                      />
                      <span className="mt-2 font-display font-bold text-lg tracking-[-0.03em] text-[#0F2A22]">
                        {SITE.businessName}
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src="/assets/aistudio/image_b7302007.png"
                        alt={`${SITE.founderName}, Founder of ${SITE.businessName}`}
                        width={373}
                        height={465}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setFounderPhotoFailed(true)}
                        className="w-full h-full object-cover object-[56%_top] scale-[1.04]"
                      />
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-[#0F2A22]/90 backdrop-blur-sm px-3 py-1.5 border border-[#F4F2EC]/15">
                        <BrandMark
                          className="w-5 h-5"
                          tileBg="#C8F26B"
                          glyphColor="#0F2A22"
                          dotColor="#0F2A22"
                        />
                        <span className="font-display font-bold text-xs tracking-[-0.02em] text-[#F4F2EC]">
                          {SITE.businessName}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Founder details */}
            <div className="md:col-span-7 lg:col-span-8 flex flex-col items-start">
              <span className="inline-block rounded-full bg-[#C8F26B] text-[#0F2A22] px-3.5 py-1 text-xs font-bold">
                Your point of contact
              </span>

              <WordRevealHeading
                as="h2"
                text={SITE.founderName}
                className="mt-4 font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
              />

              <p className="mt-2 text-base sm:text-lg font-semibold text-[#0F2A22]/72">
                Founder, {SITE.businessName}
              </p>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#0F2A22]/80 max-w-xl">
                We help tuition and coaching centres in {SITE.city} collect fees on time with
                simple WhatsApp reminders.
              </p>

              <div className="mt-8 w-full sm:w-auto">
                <BookingButton
                  label={`Book a free call with ${SITE.founderFirstName}`}
                  size="lg"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AuditCallSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#F4F2EC] py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-7 sm:p-10 lg:p-14 border border-[#173D32]"
        >
          <div className="max-w-3xl">
            <WordRevealHeading
              as="h2"
              text="Get your AI growth plan in a free 1:1 call"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#F4F2EC]"
            />
            <p className="mt-4 text-base sm:text-lg text-[#F4F2EC]/78 leading-relaxed">
              No pitch deck and no obligation. Here is what you walk away with from your call:
            </p>
          </div>

          <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {AUDIT_CALL_TAKEAWAYS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[24px] bg-[#173D32] p-6 border border-[#F4F2EC]/10 flex flex-col"
              >
                <div className="w-10 h-10 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0 mb-5">
                  <Check className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl leading-snug text-[#F4F2EC]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#F4F2EC]/76">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <BookingButton size="lg" className="w-full sm:w-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="questions"
      className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <WordRevealHeading
            as="h2"
            text="Your questions, answered"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
          />
        </div>

        <div className="mt-10 sm:mt-12 space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;

            return (
              <motion.div
                key={item.question}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[24px] bg-white border border-[#0F2A22]/8 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F2A22]"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-[#0F2A22] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-[#C8F26B] text-[#0F2A22]' : 'bg-[#F4F2EC] text-[#0F2A22]'
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="px-6 sm:px-8 pb-6 sm:pb-7"
                    >
                      <p className="text-[15px] sm:text-base leading-relaxed text-[#0F2A22]/78 max-w-2xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ClosingAndFooter() {
  const prefersReducedMotion = useReducedMotion();
  const closingRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: closingRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <>
      {/* Section 11: Closing panel over place.jpg */}
      <section
        ref={closingRef}
        className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] py-20 sm:py-28 lg:py-36"
      >
        {!imgFailed && (
          <motion.div
            style={prefersReducedMotion ? undefined : { y: bgY }}
            className="absolute inset-0 -top-[8%] h-[116%] w-full pointer-events-none"
          >
            <img
              src="/place.jpg"
              alt="Calm, sunlit classroom inside a tuition and coaching centre in Mumbai"
              width={1264}
              height={848}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        {/* Measured dark green scrim for high legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081914]/92 via-[#0F2A22]/82 to-[#0F2A22]/78"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <WordRevealHeading
            as="h2"
            text="Ready to stop chasing fees by hand?"
            className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-[-0.03em] text-[#F4F2EC] max-w-2xl"
          />
          <p className="mt-5 text-base sm:text-lg text-[#F4F2EC]/82 max-w-xl leading-relaxed">
            Book your free 1:1 audit call and leave with a clear WhatsApp plan for your{' '}
            {SITE.city} centre.
          </p>
          <div className="mt-9 w-full sm:w-auto">
            <BookingButton size="lg" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081914] text-[#F4F2EC] border-t border-[#F4F2EC]/10 pt-10 pb-24 md:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="#top"
            aria-label={SITE.businessName}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
          >
            <BrandLogo tone="light" size="sm" />
          </a>

          <div className="flex items-center gap-2 text-sm font-medium text-[#F4F2EC]/75">
            <MapPin className="w-4 h-4 text-[#C8F26B] shrink-0" aria-hidden="true" />
            <span>{SITE.city}</span>
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F2A22]/95 backdrop-blur-md border-t border-[#F4F2EC]/12 px-4 py-2.5">
        <BookingButton size="sm" fullWidth className="min-h-[44px] text-[15px]" />
      </div>
    </>
  );
}
