import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookingButton } from './BrandMark';
import { AnimatedRupee, WordRevealHeading } from './MotionPrimitives';

const rupeeFormat = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

function getTrackBackground(value: number, min: number, max: number) {
  const pct = ((value - min) / (max - min)) * 100;
  return `linear-gradient(to right, #0F2A22 0%, #0F2A22 ${pct}%, rgba(15, 42, 34, 0.16) ${pct}%, rgba(15, 42, 34, 0.16) 100%)`;
}

export function FeeCalculatorSection() {
  const prefersReducedMotion = useReducedMotion();

  const [studentsPerMonth, setStudentsPerMonth] = useState(120);
  const [lateFeePercent, setLateFeePercent] = useState(15);
  const [averageMonthlyFee, setAverageMonthlyFee] = useState(3000);

  const monthlyCost = Math.round(studentsPerMonth * (lateFeePercent / 100) * averageMonthlyFee);
  const yearlyCost = monthlyCost * 12;

  return (
    <section
      id="your-numbers"
      className="bg-[#F4F2EC] text-[#0F2A22] py-16 sm:py-24 lg:py-28 border-t border-[#0F2A22]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <WordRevealHeading
            as="h2"
            text="What late and unpaid fees cost you"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-[#0F2A22]"
          />
          <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
            Slide the bars to match your centre and see how much fee money gets stuck or missed
            each month and year.
          </p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 border border-[#0F2A22]/8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Sliders column */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-7">
              <div>
                <p className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[#0F2A22]">
                  Your numbers
                </p>
              </div>

              {/* Slider 1 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="students-slider"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Your students per month
                  </label>
                  <span className="font-display font-bold text-xl sm:text-2xl text-[#0F2A22] tabular-nums">
                    {studentsPerMonth}
                  </span>
                </div>
                <input
                  id="students-slider"
                  type="range"
                  min={20}
                  max={500}
                  step={10}
                  value={studentsPerMonth}
                  onChange={(e) => setStudentsPerMonth(Number(e.target.value))}
                  className="batchline-slider"
                  style={{ background: getTrackBackground(studentsPerMonth, 20, 500) }}
                />
                <div className="mt-2 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>20</span>
                  <span>500</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="late-share-slider"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Share of fees delayed or missed
                  </label>
                  <span className="font-display font-bold text-xl sm:text-2xl text-[#0F2A22] tabular-nums">
                    {lateFeePercent}%
                  </span>
                </div>
                <input
                  id="late-share-slider"
                  type="range"
                  min={5}
                  max={50}
                  step={5}
                  value={lateFeePercent}
                  onChange={(e) => setLateFeePercent(Number(e.target.value))}
                  className="batchline-slider"
                  style={{ background: getTrackBackground(lateFeePercent, 5, 50) }}
                />
                <div className="mt-2 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>5%</span>
                  <span>50%</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="average-fee-slider"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Your average monthly fee
                  </label>
                  <span className="font-display font-bold text-xl sm:text-2xl text-[#0F2A22] tabular-nums">
                    ₹{rupeeFormat.format(averageMonthlyFee)}
                  </span>
                </div>
                <input
                  id="average-fee-slider"
                  type="range"
                  min={1000}
                  max={15000}
                  step={500}
                  value={averageMonthlyFee}
                  onChange={(e) => setAverageMonthlyFee(Number(e.target.value))}
                  className="batchline-slider"
                  style={{ background: getTrackBackground(averageMonthlyFee, 1000, 15000) }}
                />
                <div className="mt-2 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>₹1,000</span>
                  <span>₹15,000</span>
                </div>
              </div>
            </div>

            {/* Result column on dark green */}
            <div className="lg:col-span-5 rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.12em] text-[#F4F2EC]/65">
                    What you wait on or lose each month
                  </p>
                  <p className="mt-2 font-display font-bold text-4xl sm:text-5xl leading-none tracking-[-0.03em] text-[#C8F26B]">
                    <AnimatedRupee value={monthlyCost} />
                  </p>
                </div>

                <div className="pt-6 border-t border-[#F4F2EC]/14">
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.12em] text-[#F4F2EC]/65">
                    What that adds up to each year
                  </p>
                  <p className="mt-2 font-display font-bold text-3xl sm:text-4xl leading-none tracking-[-0.03em] text-[#F4F2EC]">
                    <AnimatedRupee value={yearlyCost} />
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <p className="text-sm text-[#F4F2EC]/75 leading-relaxed">
                  Your estimate. We go through it on the free audit call.
                </p>
                <BookingButton size="md" fullWidth />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
