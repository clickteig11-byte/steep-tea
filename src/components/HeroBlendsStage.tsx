import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Clock,
  Thermometer,
  Scale,
  CupSoda,
  RotateCw,
  Plus,
  Check,
} from 'lucide-react';
import { TEA_BLENDS, TeaBlend } from '../data/blends';
import { ThreeTeaStage } from './ThreeTeaStage';

interface HeroBlendsStageProps {
  onAddToCart: (blend: TeaBlend) => void;
  onSelectForTimer: (blendId: string) => void;
}

const HERO_LETTERS = ['S', 'T', 'E', 'E', 'P', '.'];

const BOX_ASSETS: Record<string, string> = {
  'sage-spring': '/assets/box-sage.png',
  'clay-spice': '/assets/box-clay.png',
  'wild-lavender': '/assets/box-lavender.png',
  'ochre-sun': '/assets/box-ochre.png',
  'cobalt-night': '/assets/box-cobalt.png',
};

export const HeroBlendsStage: React.FC<HeroBlendsStageProps> = ({
  onAddToCart,
  onSelectForTimer,
}) => {
  const stageRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Smooth spring-damped scroll progress for fluid scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  // --- 0% to 35% -> 52%: Giant STEEP. & Hero Elements ---
  const steepY = useTransform(smoothProgress, [0, 0.32, 0.54], ['0%', '-6%', '-28%']);
  const steepScale = useTransform(smoothProgress, [0, 0.32, 0.54], [1, 0.96, 0.84]);
  const steepOpacity = useTransform(smoothProgress, [0, 0.28, 0.5], [1, 0.95, 0]);

  const ctaOpacity = useTransform(smoothProgress, [0, 0.2, 0.36], [1, 0.7, 0]);
  const ctaY = useTransform(smoothProgress, [0, 0.36], ['0px', '28px']);

  const linenOpacity = useTransform(smoothProgress, [0, 0.26, 0.48], [1, 0.8, 0]);

  // --- 35% to 70%: Mid-Scroll Editorial Tasting Notes ---
  const editorialOpacity = useTransform(
    smoothProgress,
    [0.28, 0.42, 0.58, 0.68],
    [0, 1, 1, 0]
  );
  const editorialY = useTransform(
    smoothProgress,
    [0.28, 0.42, 0.68],
    ['32px', '0px', '-28px']
  );

  // --- 66% to 100%: Landed Blend Cards Section ---
  const cardsHeaderOpacity = useTransform(smoothProgress, [0.64, 0.78], [0, 1]);
  const cardsHeaderY = useTransform(smoothProgress, [0.64, 0.78], ['24px', '0px']);
  const cardsGridOpacity = useTransform(smoothProgress, [0.68, 0.8], [0, 1]);
  const cardsGridY = useTransform(smoothProgress, [0.68, 0.82], ['38px', '0px']);

  // Subtle mouse parallax for Hero typography
  const rawMouseX = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const textParallaxX = useTransform(mouseX, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    rawMouseX.set(nx);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
  };

  // Interactive Blend Card state
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const [cardsInteractive, setCardsInteractive] = useState(false);

  // Enable card pointer events once scrolled near landing zone
  React.useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setCardsInteractive(v >= 0.66);
    });
  }, [scrollYProgress]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFlipped = TEA_BLENDS.every((b) => flippedIds[b.id]);
  const toggleAll = () => {
    const nextState = !allFlipped;
    const next: Record<string, boolean> = {};
    TEA_BLENDS.forEach((b) => {
      next[b.id] = nextState;
    });
    setFlippedIds(next);
  };

  const handleAdd = (e: React.MouseEvent, blend: TeaBlend) => {
    e.stopPropagation();
    onAddToCart(blend);
    setAddedId(blend.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === blend.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[280vh]"
    >
      {/* Scroll anchor for TEAS nav link & EXPLORE BLENDS CTA */}
      <div
        id="blends"
        className="absolute top-[152vh] left-0 w-px h-px pointer-events-none"
      />

      {/* Sticky 100svh Visual Choreography Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between">
        {/* z-0: Warm sunlit studio plaster gradient + diagonal window-shadow rays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(160deg, #EFECE4 0%, #EAE4D8 52%, #DFD8C8 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 plaster-grain pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(124deg, rgba(19, 42, 31, 0.07) 0%, rgba(19, 42, 31, 0.02) 18%, rgba(255, 253, 248, 0.35) 32%, rgba(19, 42, 31, 0.065) 48%, rgba(255, 253, 248, 0.25) 66%, rgba(19, 42, 31, 0.09) 100%)',
          }}
        />

        {/* Soft sunlit linen table surface along bottom (Hero phase) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: linenOpacity }}
          className="absolute inset-x-0 bottom-0 h-[28%] sm:h-[26%] z-0 pointer-events-none"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(223, 216, 200, 0) 0%, rgba(223, 216, 200, 0.58) 28%, rgba(235, 229, 216, 0.94) 100%)',
            }}
          />
        </motion.div>

        {/* z-10: Giant 'STEEP.' Editorial Serif (0%–35% hero, lifts/fades 35%–55%) */}
        <motion.div
          style={{
            y: steepY,
            scale: steepScale,
            opacity: steepOpacity,
            x: textParallaxX,
          }}
          className="absolute inset-x-0 top-[14vh] sm:top-[12vh] md:top-[10vh] z-10 flex justify-center items-center pointer-events-none select-none"
        >
          <h1
            aria-label="STEEP."
            className="font-serif font-extrabold text-[#132A1F] text-center leading-[0.82] tracking-[-0.04em] w-[92vw] flex justify-center"
            style={{
              fontSize: 'clamp(4.8rem, 23.5vw, 24rem)',
            }}
          >
            {HERO_LETTERS.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                initial={{ opacity: 0, y: 38 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.05 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* z-15: Mid-Scroll Editorial Tasting Notes (35%–68%) */}
        <motion.div
          style={{ opacity: editorialOpacity, y: editorialY }}
          className="absolute inset-x-0 top-[15vh] sm:top-[16vh] z-15 px-5 sm:px-10 md:px-14 pointer-events-none"
        >
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#132A1F]/60 mb-2">
                SINGLE-ORIGIN HARVESTS
              </p>
              <h2 className="font-serif italic text-3xl sm:text-5xl md:text-6xl text-[#132A1F] tracking-[-0.02em] leading-[1.05]">
                Unbroken leaves, steeped to order.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {['UJI', 'ASSAM', 'NANTOU', 'YUNNAN', 'DARJEELING'].map((origin) => (
                <span
                  key={origin}
                  className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] px-2.5 py-1 border border-[#132A1F]/20 bg-[#EFECE4]/60 text-[#132A1F]"
                >
                  {origin}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* z-20: Three.js 3D WebGL Image-Layered Tea Box Stage */}
        <ThreeTeaStage scrollYProgress={scrollYProgress} />

        {/* z-30: Hero Bottom Tagline + Primary CTA (fades out on scroll) */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-7 sm:bottom-9 z-30 flex flex-col items-center text-center px-5 pointer-events-auto"
        >
          <p className="font-serif text-xl sm:text-2xl md:text-[1.85rem] text-[#132A1F] tracking-[-0.01em] leading-snug">
            Five leaves. Infinite ritual.
          </p>
          <a
            href="#blends"
            className="mt-2.5 inline-flex items-center gap-2 font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#132A1F] border-b border-[#132A1F]/40 pb-1 hover:border-[#132A1F] hover:gap-3 transition-all"
          >
            <span>EXPLORE BLENDS</span>
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>

        {/* z-25: LANDED BLEND CARDS SECTION (70%–100% scroll) */}
        <div
          className={`relative z-25 w-full h-full flex flex-col justify-end pb-6 sm:pb-10 md:pb-12 pt-20 sm:pt-24 px-5 sm:px-10 md:px-14 ${
            cardsInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="max-w-[1400px] w-full mx-auto">
            {/* Collection Header */}
            <motion.div
              style={{ opacity: cardsHeaderOpacity, y: cardsHeaderY }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-7"
            >
              <div>
                <p className="font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-1.5">
                  01 // THE COLLECTION
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.02]">
                  Five leaves, steeped to order.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <p className="hidden sm:block font-sans text-xs text-[#132A1F]/70 max-w-[230px] leading-relaxed">
                  Click any card to flip between tasting notes and its exact brew guide.
                </p>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#132A1F]/25 bg-[#EFECE4]/70 backdrop-blur-sm text-[#132A1F] font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-[#132A1F] hover:text-[#EFECE4] transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{allFlipped ? 'SHOW FRONT FACES' : 'FLIP ALL TO BREW GUIDE'}</span>
                </button>
              </div>
            </motion.div>

            {/* 5 Landed Interactive Blend Cards */}
            <motion.div
              style={{ opacity: cardsGridOpacity, y: cardsGridY }}
              className="flex lg:grid lg:grid-cols-5 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0"
            >
              {TEA_BLENDS.map((blend) => {
                const isFlipped = !!flippedIds[blend.id];
                const isAdded = addedId === blend.id;
                const boxSrc = BOX_ASSETS[blend.id];

                return (
                  <motion.div
                    key={blend.id}
                    whileHover={{
                      y: -6,
                      transition: { type: 'spring', stiffness: 340, damping: 24 },
                    }}
                    className="perspective-1200 shrink-0 w-[265px] sm:w-[280px] lg:w-auto h-[410px] sm:h-[435px] snap-center cursor-pointer group"
                    onClick={() => toggleFlip(blend.id)}
                    role="button"
                    tabIndex={cardsInteractive ? 0 : -1}
                    aria-label={`${blend.name} — click to ${
                      isFlipped ? 'view front' : 'flip to brew guide'
                    }`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(blend.id);
                      }
                    }}
                  >
                    <motion.div
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 220,
                        damping: 24,
                        mass: 0.85,
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative w-full h-full"
                    >
                      {/* FRONT FACE — Landed Box Niche + Matte Tin Footer */}
                      <div
                        className="absolute inset-0 backface-hidden rounded-sm flex flex-col justify-between overflow-hidden border border-[#132A1F]/12 shadow-[0_14px_30px_rgba(19,42,31,0.08)] group-hover:shadow-[0_22px_40px_rgba(19,42,31,0.16)] transition-shadow"
                        style={{ backgroundColor: '#EFECE4' }}
                      >
                        {/* Upper Plaster Niche where the Tea Box lands */}
                        <div className="relative flex-1 flex flex-col items-center justify-center p-4 bg-gradient-to-b from-[#EAE4D8]/80 to-[#EFECE4]">
                          <div className="w-full flex items-center justify-between mb-1">
                            <span className="font-sans text-[10px] font-semibold tracking-[0.14em] text-[#132A1F]/65">
                              {blend.number} //
                            </span>
                            <span className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-[0.14em] text-[#132A1F]/65 group-hover:text-[#132A1F] transition-colors">
                              <RotateCw className="w-3 h-3" />
                              <span>GUIDE</span>
                            </span>
                          </div>

                          <img
                            src={boxSrc}
                            alt={`${blend.name} box`}
                            className="h-[138px] sm:h-[152px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(19,42,31,0.16)] group-hover:-translate-y-1.5 group-hover:scale-[1.03] transition-transform duration-300"
                            draggable={false}
                          />

                          <div className="flex flex-wrap justify-center gap-1 mt-2">
                            {blend.notes.slice(0, 2).map((note) => (
                              <span
                                key={note}
                                className="font-sans text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 border border-[#132A1F]/15 text-[#132A1F]/80 bg-[#EAE4D8]/60"
                              >
                                {note}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Lower Colored Matte Tin Band */}
                        <div
                          className="p-4 sm:p-5 flex flex-col gap-3"
                          style={{
                            backgroundColor: blend.color,
                            color: blend.textColor,
                          }}
                        >
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <p
                                className="font-sans text-[9px] uppercase tracking-[0.14em]"
                                style={{ color: blend.mutedTextColor }}
                              >
                                {blend.origin}
                              </p>
                              <h3 className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] mt-0.5">
                                {blend.name}
                              </h3>
                            </div>
                            <span className="font-serif text-lg sm:text-xl font-bold leading-none">
                              ${blend.price}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => handleAdd(e, blend)}
                            className="w-full py-2 px-3 font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: blend.textColor,
                              color:
                                blend.color === '#345787' ? '#132A1F' : '#EFECE4',
                            }}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>ADDED TO CART</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>ADD TIN ({blend.weightGrams}G)</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* BACK FACE — Brew Guide */}
                      <div
                        className="absolute inset-0 backface-hidden rotate-y-180 rounded-sm p-5 flex flex-col justify-between shadow-[0_14px_30px_rgba(19,42,31,0.12)]"
                        style={{
                          backgroundColor: blend.color,
                          color: blend.textColor,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em]">
                              BREW GUIDE
                            </span>
                            <span
                              className="font-sans text-[10px] uppercase tracking-[0.14em] opacity-75"
                              style={{ color: blend.textColor }}
                            >
                              {blend.number} // {blend.name}
                            </span>
                          </div>

                          <div
                            className="space-y-2.5 py-2.5 border-y"
                            style={{ borderColor: blend.borderColor }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 font-sans text-[11px] opacity-80">
                                <Clock className="w-3.5 h-3.5" />
                                <span>STEEP TIME</span>
                              </span>
                              <span className="font-sans text-[11px] font-semibold tracking-[0.08em]">
                                {blend.brewGuide.timeLabel}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 font-sans text-[11px] opacity-80">
                                <Thermometer className="w-3.5 h-3.5" />
                                <span>WATER TEMP</span>
                              </span>
                              <span className="font-sans text-[11px] font-semibold tracking-[0.08em]">
                                {blend.brewGuide.tempC}°C
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 font-sans text-[11px] opacity-80">
                                <Scale className="w-3.5 h-3.5" />
                                <span>LEAF DOSE</span>
                              </span>
                              <span className="font-sans text-[11px] font-semibold tracking-[0.08em]">
                                {blend.brewGuide.grams}g
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 font-sans text-[11px] opacity-80">
                                <CupSoda className="w-3.5 h-3.5" />
                                <span>WATER VOL</span>
                              </span>
                              <span className="font-sans text-[11px] font-semibold tracking-[0.08em]">
                                {blend.brewGuide.waterMl}ML
                              </span>
                            </div>
                          </div>

                          <p
                            className="mt-3 font-sans text-[11px] leading-relaxed"
                            style={{ color: blend.mutedTextColor }}
                          >
                            {blend.description}
                          </p>
                        </div>

                        <div className="space-y-2 pt-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectForTimer(blend.id);
                              document
                                .getElementById('ritual')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full py-2 px-3 border font-sans text-[10px] font-medium uppercase tracking-[0.14em] hover:opacity-80 transition-opacity"
                            style={{ borderColor: blend.borderColor }}
                          >
                            OPEN IN STEEP TIMER →
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleAdd(e, blend)}
                            className="w-full py-2 px-3 font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: blend.textColor,
                              color:
                                blend.color === '#345787' ? '#132A1F' : '#EFECE4',
                            }}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>ADDED — ${blend.price}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>ADD TO RITUAL — ${blend.price}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
