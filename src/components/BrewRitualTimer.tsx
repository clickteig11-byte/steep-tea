import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { TEA_BLENDS } from '../data/blends';

interface BrewRitualTimerProps {
  selectedBlendId: string;
  onSelectBlend: (id: string) => void;
}

export const BrewRitualTimer: React.FC<BrewRitualTimerProps> = ({
  selectedBlendId,
  onSelectBlend,
}) => {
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
      className="relative z-20 bg-[#DFD8C8]/55 px-5 sm:px-10 md:px-14 py-20 sm:py-28 border-t border-[#132A1F]/10"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Controls & Ratio Calculator */}
        <div className="lg:col-span-7">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-3">
            02 // INTERACTIVE BREW GUIDE
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.04] mb-4">
            Precision steeping, calibrated to the leaf.
          </h2>
          <p className="font-sans text-sm text-[#132A1F]/75 max-w-xl leading-relaxed mb-8">
            Select your blend and serving size below. Water temperature, leaf weight,
            and steep duration adjust automatically for a balanced infusion.
          </p>

          {/* Blend Selector Pills */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {TEA_BLENDS.map((blend) => {
              const isSelected = blend.id === activeBlend.id;
              return (
                <button
                  key={blend.id}
                  type="button"
                  onClick={() => onSelectBlend(blend.id)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] border transition-all ${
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
                </button>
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
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCups(num)}
                    className={`w-8 h-8 font-sans text-xs font-medium transition-colors ${
                      cups === num
                        ? 'bg-[#132A1F] text-[#EFECE4]'
                        : 'text-[#132A1F] hover:bg-[#132A1F]/10'
                    }`}
                  >
                    {num}
                  </button>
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
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#EFECE4] border border-[#132A1F]/12 p-8 sm:p-10 rounded-sm shadow-[0_14px_34px_rgba(19,42,31,0.06)]">
          <span
            className="px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] mb-6"
            style={{
              backgroundColor: activeBlend.color,
              color: activeBlend.textColor,
            }}
          >
            {activeBlend.number} // {activeBlend.name}
          </span>

          <div className="relative w-52 h-52 flex items-center justify-center mb-6">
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
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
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
            </button>

            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(totalSeconds);
              }}
              aria-label="Reset steep timer"
              className="p-3 border border-[#132A1F]/25 text-[#132A1F] hover:bg-[#132A1F]/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
