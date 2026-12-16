import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { TEA_BLENDS } from '../data/blends';

interface BrewRitualTimerProps {
  selectedBlendId: string;
  onSelectBlend: (id: string) => void;
}

const RITUAL_STEPS = [
  {
    step: '01',
    title: 'MEASURE',
    detail: 'Weigh whole unbroken leaves to the half-gram for clean extraction.',
  },
  {
    step: '02',
    title: 'HEAT',
    detail: 'Bring filtered spring water to exact cultivar temperature—never scorched.',
  },
  {
    step: '03',
    title: 'INFUSE',
    detail: 'Allow leaves to unfurl freely in a wide ceramic vessel.',
  },
  {
    step: '04',
    title: 'POUR',
    detail: 'Decant to the final drop and reserve leaves for second & third steeps.',
  },
];

export const BrewRitualTimer: React.FC<BrewRitualTimerProps> = ({
  selectedBlendId,
  onSelectBlend,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 35%'],
  });

  // Scroll-scrubbed ritual timeline progress
  const timelineScaleX = useTransform(scrollYProgress, [0.05, 0.75], [0, 1]);
  const leafParallaxY = useTransform(scrollYProgress, [0, 1], ['40px', '-60px']);
  const leafParallaxRotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  const activeBlend =
    TEA_BLENDS.find((b) => b.id === selectedBlendId) ?? TEA_BLENDS[2];

  const [cups, setCups] = useState<number>(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    activeBlend.brewGuide.seconds
  );
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Sync timer duration when blend changes
  useEffect(() => {
    setIsRunning(false);
    setSecondsLeft(activeBlend.brewGuide.seconds);
  }, [activeBlend]);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const interval = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const totalSeconds = activeBlend.brewGuide.seconds;
  const progress = 1 - secondsLeft / totalSeconds;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <section
      id="ritual"
      ref={sectionRef}
      className="relative z-20 bg-[#DFD8C8]/55 px-5 sm:px-10 md:px-14 py-20 sm:py-28 border-t border-[#132A1F]/10 overflow-hidden"
    >
      {/* Floating tea-leaf macro parallax accent */}
      <motion.img
        src="/assets/tea-leaves-macro.png"
        alt=""
        aria-hidden="true"
        style={{ y: leafParallaxY, rotate: leafParallaxRotate }}
        className="pointer-events-none select-none hidden lg:block absolute top-10 -right-24 w-[320px] opacity-25 mix-blend-multiply z-0"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Controls & Ratio Calculator */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-3"
            >
              02 // INTERACTIVE BREW GUIDE
            </motion.p>
            <div className="overflow-hidden mb-4">
              <motion.h2
                initial={{ opacity: 0, y: '100%' }}
                whileInView={{ opacity: 1, y: '0%' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-5xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.04]"
              >
                Precision steeping, calibrated to the leaf.
              </motion.h2>
            </div>
            <p className="font-sans text-sm text-[#132A1F]/75 max-w-xl leading-relaxed mb-8">
              Select your blend and serving size below. Water temperature, leaf weight,
              and steep duration adjust automatically for a balanced infusion.
            </p>

            {/* Blend Selector Pills */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {TEA_BLENDS.map((blend) => {
                const isSelected = blend.id === activeBlend.id;
                return (
                  <motion.button
                    key={blend.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    onClick={() => onSelectBlend(blend.id)}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] border transition-colors ${
                      isSelected
                        ? 'bg-[#132A1F] text-[#EFECE4] border-[#132A1F]'
                        : 'bg-transparent text-[#132A1F] border-[#132A1F]/20 hover:border-[#132A1F]/60'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: blend.color }}
                    />
                    <span>{blend.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Cup Count & Dynamic Ratio Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#132A1F]/15 py-6">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/60 mb-2">
                  SERVINGS
                </p>
                <div className="inline-flex items-center border border-[#132A1F]/25">
                  {[1, 2, 3, 4].map((num) => (
                    <motion.button
                      key={num}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setCups(num)}
                      className={`w-8 h-8 font-sans text-xs font-medium transition-colors ${
                        cups === num
                          ? 'bg-[#132A1F] text-[#EFECE4]'
                          : 'text-[#132A1F] hover:bg-[#132A1F]/10'
                      }`}
                    >
                      {num}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/60 mb-1.5">
                  LEAF WEIGHT
                </p>
                <p className="font-serif text-3xl font-bold text-[#132A1F]">
                  {(activeBlend.brewGuide.grams * cups).toFixed(1)}
                  <span className="text-base font-sans font-medium ml-0.5">g</span>
                </p>
              </div>

              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/60 mb-1.5">
                  WATER VOLUME
                </p>
                <p className="font-serif text-3xl font-bold text-[#132A1F]">
                  {activeBlend.brewGuide.waterMl * cups}
                  <span className="text-base font-sans font-medium ml-0.5">ml</span>
                </p>
              </div>

              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/60 mb-1.5">
                  TEMPERATURE
                </p>
                <p className="font-serif text-3xl font-bold text-[#132A1F]">
                  {activeBlend.brewGuide.tempC}°
                  <span className="text-base font-sans font-medium">C</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Live Steep Countdown Ring */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center bg-[#EFECE4] border border-[#132A1F]/12 p-8 sm:p-10 rounded-sm shadow-[0_14px_34px_rgba(19,42,31,0.06)]"
          >
            <span
              className="px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] mb-6"
              style={{
                backgroundColor: activeBlend.color,
                color: activeBlend.textColor,
              }}
            >
              {activeBlend.number} // {activeBlend.name}
            </span>

            <motion.div
              animate={isRunning ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={
                isRunning
                  ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.3 }
              }
              className="relative w-52 h-52 flex items-center justify-center mb-6"
            >
              <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="rgba(19, 42, 31, 0.1)"
                  strokeWidth="5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke={activeBlend.color}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-500 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-serif text-5xl font-bold text-[#132A1F] tabular-nums tracking-tight">
                  {formattedTime}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/60 mt-1.5">
                  {secondsLeft === 0
                    ? 'READY TO POUR'
                    : isRunning
                    ? 'STEEPING...'
                    : activeBlend.brewGuide.infusions}
                </span>
              </div>
            </motion.div>

            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  if (secondsLeft === 0) {
                    setSecondsLeft(totalSeconds);
                  }
                  setIsRunning((r) => !r);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#132A1F] text-[#EFECE4] font-sans text-[11px] font-medium uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>PAUSE</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{secondsLeft === 0 ? 'STEEP AGAIN' : 'START TIMER'}</span>
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92, rotate: -20 }}
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(totalSeconds);
                }}
                aria-label="Reset steep timer"
                className="p-3 border border-[#132A1F]/25 text-[#132A1F] hover:bg-[#132A1F]/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Scrubbed Ritual Timeline */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-[#132A1F]/12">
          <div className="flex items-center justify-between mb-6">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65">
              THE FOUR-STEP INFUSION SEQUENCE
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#132A1F]/50">
              SCROLL-SYNCED RITUAL
            </span>
          </div>

          {/* Scrubbed horizontal progress track */}
          <div className="relative h-[2px] w-full bg-[#132A1F]/12 mb-8 overflow-hidden">
            <motion.div
              style={{ scaleX: timelineScaleX, transformOrigin: 'left center' }}
              className="absolute inset-0 bg-[#132A1F]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RITUAL_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-5 bg-[#EFECE4]/70 border border-[#132A1F]/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#132A1F]/55">
                    {item.step} //
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: activeBlend.color }}
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#132A1F] mb-1.5">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-[#132A1F]/72 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
