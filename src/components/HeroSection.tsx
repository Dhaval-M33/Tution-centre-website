import { useEffect, useState } from 'react';
import { CheckCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookingButton } from './BrandMark';
import { WordRevealHeading } from './MotionPrimitives';
import { SETUP_MODULES, SITE } from '../data/siteContent';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userTookControl, setUserTookControl] = useState(false);
  const [visibleCount, setVisibleCount] = useState(prefersReducedMotion ? 3 : 0);
  const [isTyping, setIsTyping] = useState(!prefersReducedMotion);

  const activeModule = SETUP_MODULES[activeIndex];
  const totalMessages = activeModule.chatMessages.length;

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(totalMessages);
      setIsTyping(false);
      return;
    }

    setVisibleCount(0);
    setIsTyping(true);

    const timers: number[] = [];

    for (let i = 0; i < totalMessages; i++) {
      const typingStart = i * 1150;
      const revealTime = typingStart + 520;

      timers.push(
        window.setTimeout(() => {
          setIsTyping(true);
        }, typingStart),
      );

      timers.push(
        window.setTimeout(() => {
          setVisibleCount(i + 1);
          setIsTyping(i + 1 < totalMessages);
        }, revealTime),
      );
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [activeIndex, totalMessages, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || userTookControl) return;

    const cycleTimer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SETUP_MODULES.length);
    }, 5200);

    return () => window.clearInterval(cycleTimer);
  }, [prefersReducedMotion, userTookControl]);

  const handleSelectTab = (index: number) => {
    setUserTookControl(true);
    setActiveIndex(index);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Drifting highlight glow behind hero */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [-28, 36, -18, -28],
                y: [-20, 26, 12, -20],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200,242,107,0.75) 0%, rgba(200,242,107,0.18) 45%, rgba(15,42,34,0) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center rounded-full bg-[#173D32] border border-[#F4F2EC]/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#F4F2EC] mb-6"
            >
              For {SITE.whoWeHelp} in {SITE.city}
            </motion.div>

            <WordRevealHeading
              as="h1"
              text="Stop chasing fee dues from parents by hand."
              className="font-display font-bold text-[2.45rem] sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.03em] text-[#F4F2EC] max-w-xl"
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#F4F2EC]/82 max-w-xl"
            >
              We set up The Fee Reminder Fix on your WhatsApp so each parent gets the right
              amount and how to pay before the fee date.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 w-full sm:w-auto flex flex-col items-start gap-3.5"
            >
              <BookingButton size="lg" className="w-full sm:w-auto" />
              <p className="text-sm text-[#F4F2EC]/72 leading-relaxed">
                Free 1:1 call. You leave with a plan to grow your {SITE.businessWord} with AI.
              </p>
            </motion.div>
          </div>

          {/* Right column: Interactive WhatsApp Phone Demo */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[360px]">
              {/* Tabs per thing we set up */}
              <div
                role="tablist"
                aria-label="Choose a setup example"
                className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full bg-[#081914] border border-[#F4F2EC]/12 mb-4"
              >
                {SETUP_MODULES.map((mod, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectTab(idx)}
                      className={`rounded-full px-2.5 py-2 text-xs font-semibold whitespace-nowrap truncate transition-colors cursor-pointer min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${
                        selected
                          ? 'bg-[#C8F26B] text-[#0F2A22]'
                          : 'text-[#F4F2EC]/75 hover:text-[#F4F2EC]'
                      }`}
                    >
                      {mod.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Phone shell */}
              <div className="rounded-[28px] bg-[#081914] p-2.5 border border-[#F4F2EC]/15 shadow-2xl">
                <div className="rounded-[22px] overflow-hidden bg-[#173D32]">
                  {/* WhatsApp header bar */}
                  <div className="bg-[#0F2A22] px-4 py-3.5 border-b border-[#F4F2EC]/10 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center font-display font-bold text-sm shrink-0">
                      YC
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F4F2EC] truncate">
                        Your Tuition Centre
                      </p>
                      <p className="text-xs text-[#F4F2EC]/65 truncate">
                        {activeModule.chatHeader}
                      </p>
                    </div>
                  </div>

                  {/* Chat viewport with fixed min-height to prevent layout shift */}
                  <div className="p-4 min-h-[310px] flex flex-col justify-end gap-2.5 bg-[#0D241D]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {activeModule.chatMessages.slice(0, visibleCount).map((msg) => {
                        const isCentre = msg.sender === 'centre';
                        return (
                          <motion.div
                            key={`${activeModule.id}-${msg.id}`}
                            initial={
                              prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-[13.5px] leading-snug ${
                              isCentre
                                ? 'self-end bg-[#C8F26B] text-[#0F2A22] rounded-br-sm'
                                : 'self-start bg-[#F4F2EC] text-[#0F2A22] rounded-bl-sm'
                            }`}
                          >
                            <p>{msg.text}</p>
                            {isCentre && (
                              <span className="mt-1 flex justify-end text-[#0F2A22]/70">
                                <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>

                    {/* Typing indicator */}
                    <div className="h-7 flex items-center">
                      {isTyping && !prefersReducedMotion && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#173D32] px-3 py-1.5"
                          aria-label="Typing message"
                        >
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                              transition={{
                                duration: 0.75,
                                repeat: Infinity,
                                delay: dot * 0.14,
                              }}
                              className="w-1.5 h-1.5 rounded-full bg-[#C8F26B]"
                            />
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#F4F2EC]/65">
                Example chat
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
