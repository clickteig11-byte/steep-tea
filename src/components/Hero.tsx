import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const HERO_LETTERS = ['S', 'T', 'E', 'E', 'P', '.'];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax transforms for editorial headline & CTA
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const ctaOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0]);
  const ctaY = useTransform(scrollYProgress, [0, 0.42], ['0px', '22px']);

  // Staggered depth parallax for the 5 separated tea boxes
  // Center box (Lavender) lifts fastest; outer boxes fan outward
  const sageY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const sageX = useTransform(scrollYProgress, [0, 1], ['0px', '-32px']);
  const sageRotate = useTransform(scrollYProgress, [0, 1], [0, -2.5]);
  const sageScale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);

  const clayY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const clayX = useTransform(scrollYProgress, [0, 1], ['0px', '-14px']);
  const clayRotate = useTransform(scrollYProgress, [0, 1], [0, -1.2]);
  const clayScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const lavenderY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);
  const lavenderRotate = useTransform(scrollYProgress, [0, 1], [0, -3.5]);
  const lavenderScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const ochreY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const ochreX = useTransform(scrollYProgress, [0, 1], ['0px', '14px']);
  const ochreRotate = useTransform(scrollYProgress, [0, 1], [0, 1.2]);
  const ochreScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const cobaltY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const cobaltX = useTransform(scrollYProgress, [0, 1], ['0px', '32px']);
  const cobaltRotate = useTransform(scrollYProgress, [0, 1], [0, 2.5]);
  const cobaltScale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);

  // Subtle mouse parallax & tilt
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const mouseY = useSpring(rawMouseY, { stiffness: 90, damping: 24 });

  const textParallaxX = useTransform(mouseX, [-0.5, 0.5], [6, -6]);
  const outerMouseX = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const outerMouseY = useTransform(mouseY, [-0.5, 0.5], [-5, 5]);
  const innerMouseX = useTransform(mouseX, [-0.5, 0.5], [-13, 13]);
  const innerMouseY = useTransform(mouseY, [-0.5, 0.5], [-7, 7]);
  const centerMouseX = useTransform(mouseX, [-0.5, 0.5], [-18, 18]);
  const centerMouseY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);
  const stageRotateY = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);
  const stageRotateX = useTransform(mouseY, [-0.5, 0.5], [2, -2]);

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

  const boxes = [
    {
      id: 'sage-spring',
      src: '/assets/box-sage.png',
      alt: '01 // Sage & Spring loose-leaf tea box',
      widthClass: 'w-[17.5%]',
      offsetClass: '',
      scrollY: sageY,
      scrollX: sageX,
      scrollRotate: sageRotate,
      scrollScale: sageScale,
      mX: outerMouseX,
      mY: outerMouseY,
      delay: 0.05,
      zIndex: 'z-10',
    },
    {
      id: 'clay-spice',
      src: '/assets/box-clay.png',
      alt: '02 // Clay & Spice loose-leaf tea box',
      widthClass: 'w-[16.3%]',
      offsetClass: '',
      scrollY: clayY,
      scrollX: clayX,
      scrollRotate: clayRotate,
      scrollScale: clayScale,
      mX: innerMouseX,
      mY: innerMouseY,
      delay: 0.12,
      zIndex: 'z-20',
    },
    {
      id: 'wild-lavender',
      src: '/assets/box-lavender.png',
      alt: '03 // Wild Lavender brew guide tea box',
      widthClass: 'w-[21.9%]',
      offsetClass: '-translate-y-[8%]',
      scrollY: lavenderY,
      scrollX: 0,
      scrollRotate: lavenderRotate,
      scrollScale: lavenderScale,
      mX: centerMouseX,
      mY: centerMouseY,
      delay: 0.18,
      zIndex: 'z-30',
    },
    {
      id: 'ochre-sun',
      src: '/assets/box-ochre.png',
      alt: '04 // Ochre Sun loose-leaf tea box',
      widthClass: 'w-[16.0%]',
      offsetClass: '',
      scrollY: ochreY,
      scrollX: ochreX,
      scrollRotate: ochreRotate,
      scrollScale: ochreScale,
      mX: innerMouseX,
      mY: innerMouseY,
      delay: 0.12,
      zIndex: 'z-20',
    },
    {
      id: 'cobalt-night',
      src: '/assets/box-cobalt.png',
      alt: '05 // Cobalt Night loose-leaf tea box',
      widthClass: 'w-[17.2%]',
      offsetClass: '',
      scrollY: cobaltY,
      scrollX: cobaltX,
      scrollRotate: cobaltRotate,
      scrollScale: cobaltScale,
      mX: outerMouseX,
      mY: outerMouseY,
      delay: 0.05,
      zIndex: 'z-10',
    },
  ];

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

        {/* z-20: 5 independently animated transparent PNG tea box layers */}
        <motion.div
          style={{
            rotateY: stageRotateY,
            rotateX: stageRotateX,
            transformPerspective: 1400,
          }}
          className="pointer-events-none select-none absolute inset-x-0 bottom-[5.2rem] sm:bottom-[5.5rem] md:bottom-[5.5rem] z-20 flex justify-center"
        >
          <div className="w-[104vw] sm:w-[90vw] md:w-[82vw] max-w-[1220px] flex items-end justify-center gap-[1.2%] sm:gap-[1.5%]">
            {boxes.map((box) => (
              <motion.div
                key={box.id}
                style={{
                  y: box.scrollY,
                  x: box.scrollX,
                  rotate: box.scrollRotate,
                  scale: box.scrollScale,
                  translateX: box.mX,
                  translateY: box.mY,
                }}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: box.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -14,
                  scale: 1.05,
                  transition: { type: 'spring', stiffness: 300, damping: 22 },
                }}
                className={`pointer-events-auto cursor-pointer ${box.widthClass} ${box.offsetClass} ${box.zIndex}`}
              >
                <img
                  src={box.src}
                  alt={box.alt}
                  className="w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(19,42,31,0.16)]"
                  draggable={false}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* z-30: Bottom serif tagline + primary CTA */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
