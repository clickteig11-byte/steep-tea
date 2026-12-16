import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax transforms (60fps GPU-accelerated)
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const boxesY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const boxesScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const ctaOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const ctaY = useTransform(scrollYProgress, [0, 0.45], ['0px', '20px']);

  // Subtle mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const mouseY = useSpring(rawMouseY, { stiffness: 90, damping: 24 });

  const boxParallaxX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const boxParallaxY = useTransform(mouseY, [-0.5, 0.5], [-6, 6]);
  const textParallaxX = useTransform(mouseX, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end"
    >
      {/* z-0: Warm sunlit studio plaster gradient + diagonal window-shadow overlay */}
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
      {/* Diagonal window shadow rays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(124deg, rgba(19, 42, 31, 0.07) 0%, rgba(19, 42, 31, 0.02) 18%, rgba(255, 253, 248, 0.35) 32%, rgba(19, 42, 31, 0.065) 48%, rgba(255, 253, 248, 0.25) 66%, rgba(19, 42, 31, 0.09) 100%)',
        }}
      />
      {/* Soft sunlit linen table surface along bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[28%] sm:h-[26%] z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(223, 216, 200, 0) 0%, rgba(223, 216, 200, 0.55) 28%, rgba(235, 229, 216, 0.92) 100%)',
        }}
      />

      {/* Main compositional stage */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-end pb-7 sm:pb-10 md:pb-12 pt-24">
        {/* z-10: Massive deep-forest-green 'STEEP.' editorial serif spanning 92vw */}
        <motion.div
          style={{
            y: textY,
            scale: textScale,
            opacity: textOpacity,
            x: textParallaxX,
          }}
          className="relative z-10 w-full flex justify-center items-center pointer-events-none select-none mb-[16vw] sm:mb-[12vw] md:mb-[10vw]"
        >
          <h1
            className="font-serif font-extrabold text-[#132A1F] text-center leading-[0.82] tracking-[-0.04em] w-[92vw]"
            style={{
              fontSize: 'clamp(4.8rem, 23.5vw, 24rem)',
            }}
          >
            STEEP.
          </h1>
        </motion.div>

        {/* z-20: Transparent PNG cutout overlapping the lower third of STEEP. */}
        <motion.div
          style={{
            y: boxesY,
            scale: boxesScale,
            x: boxParallaxX,
            translateY: boxParallaxY,
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none absolute inset-x-0 bottom-[5.2rem] sm:bottom-[5.5rem] md:bottom-[5.5rem] z-20 flex justify-center"
        >
          <img
            src="/assets/fg-tea-boxes.png"
            alt="Five STEEP loose-leaf tea boxes: Sage & Spring, Clay & Spice, Wild Lavender, Ochre Sun, and Cobalt Night"
            className="w-[108vw] sm:w-[95vw] md:w-[90vw] max-w-[1400px] h-auto object-contain drop-shadow-[0_18px_24px_rgba(19,42,31,0.14)]"
            draggable={false}
          />
        </motion.div>

        {/* z-30: Bottom serif tagline + primary CTA */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="relative z-30 flex flex-col items-center text-center px-5 mt-2"
        >
          <p className="font-serif text-xl sm:text-2xl md:text-[1.85rem] text-[#132A1F] tracking-[-0.01em] leading-snug">
            Five leaves. Infinite ritual.
          </p>
          <a
            href="#blends"
            className="mt-3 inline-flex items-center gap-2 font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#132A1F] border-b border-[#132A1F]/40 pb-1 hover:border-[#132A1F] hover:gap-3 transition-all"
          >
            <span>EXPLORE BLENDS</span>
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
