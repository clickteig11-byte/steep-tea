import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { DISCOVERY_SET, TEA_BLENDS } from '../data/blends';

interface DiscoverySectionProps {
  onAddDiscoverySet: () => void;
}

const DISCOVERY_BOXES = [
  { src: '/assets/box-sage.png', alt: 'Sage & Spring', w: 'w-[18%]', yOffset: '0%' },
  { src: '/assets/box-clay.png', alt: 'Clay & Spice', w: 'w-[17%]', yOffset: '0%' },
  { src: '/assets/box-lavender.png', alt: 'Wild Lavender', w: 'w-[22.5%]', yOffset: '-8%' },
  { src: '/assets/box-ochre.png', alt: 'Ochre Sun', w: 'w-[16.8%]', yOffset: '0%' },
  { src: '/assets/box-cobalt.png', alt: 'Cobalt Night', w: 'w-[18%]', yOffset: '0%' },
];

export const DiscoverySection: React.FC<DiscoverySectionProps> = ({
  onAddDiscoverySet,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leafY = useTransform(scrollYProgress, [0, 1], ['50px', '-65px']);
  const leafRotate = useTransform(scrollYProgress, [0, 1], [8, -10]);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-[#EAE4D8] px-5 sm:px-10 md:px-14 py-20 sm:py-28 border-t border-[#132A1F]/10 overflow-hidden"
    >
      {/* Floating tea-leaf macro parallax accent */}
      <motion.img
        src="/assets/tea-leaves-macro.png"
        alt=""
        aria-hidden="true"
        style={{ y: leafY, rotate: leafRotate }}
        className="pointer-events-none select-none hidden lg:block absolute -bottom-16 -right-16 w-[300px] opacity-25 mix-blend-multiply z-0"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#EFECE4] border border-[#132A1F]/12 p-7 sm:p-12 md:p-14">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-3">
              03 // COMPLETE COLLECTION
            </p>
            <div className="overflow-hidden mb-4">
              <motion.h2
                initial={{ opacity: 0, y: '100%' }}
                whileInView={{ opacity: 1, y: '0%' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-5xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.04]"
              >
                {DISCOVERY_SET.name}
              </motion.h2>
            </div>
            <p className="font-sans text-sm sm:text-base text-[#132A1F]/75 max-w-xl leading-relaxed mb-8">
              All five single-origin loose-leaf infusions—from morning Sage &amp; Spring
              to late-night Cobalt Night—housed in UV-sealed matte cartons. 120+ total
              steeps.
            </p>

            {/* 5-color swatch bar */}
            <div className="flex items-center gap-2 mb-8">
              {TEA_BLENDS.map((b) => (
                <div
                  key={b.id}
                  title={b.name}
                  className="h-3 flex-1 max-w-[56px] rounded-[1px]"
                  style={{ backgroundColor: b.color }}
                />
              ))}
              <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#132A1F]/65 ml-2">
                300G TOTAL
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onAddDiscoverySet}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#132A1F] text-[#EFECE4] font-sans text-[11px] font-medium uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
              >
                <span>ADD ALL 5 BOXES — ${DISCOVERY_SET.price}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="font-sans text-xs text-[#132A1F]/65">
                <span className="line-through mr-2">${DISCOVERY_SET.compareAtPrice}</span>
                Save $14 + Free Shipping
              </span>
            </div>
          </div>

          {/* 5 Separated Box Layers with Staggered Hover & Reveal */}
          <div className="lg:col-span-5">
            <div className="bg-[#DFD8C8]/65 p-6 sm:p-8 flex items-end justify-center gap-1.5 min-h-[240px]">
              {DISCOVERY_BOXES.map((box, idx) => (
                <motion.div
                  key={box.alt}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.06,
                    transition: { type: 'spring', stiffness: 320, damping: 22 },
                  }}
                  style={{ translateY: box.yOffset }}
                  className={`${box.w} cursor-pointer`}
                >
                  <img
                    src={box.src}
                    alt={box.alt}
                    className="w-full h-auto object-contain drop-shadow-[0_12px_16px_rgba(19,42,31,0.14)]"
                    draggable={false}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 border border-[#132A1F]/12 bg-[#EFECE4]/55">
            <Leaf className="w-5 h-5 text-[#132A1F] mb-4" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-bold text-[#132A1F] mb-2">
              Whole-Leaf Harvests
            </h3>
            <p className="font-sans text-xs text-[#132A1F]/75 leading-relaxed">
              Unbroken first- and second-flush leaves sourced directly from Uji, Assam,
              Nantou, Yunnan, and Darjeeling.
            </p>
          </div>

          <div className="p-6 border border-[#132A1F]/12 bg-[#EFECE4]/55">
            <ShieldCheck className="w-5 h-5 text-[#132A1F] mb-4" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-bold text-[#132A1F] mb-2">
              Zero Microplastic Sachets
            </h3>
            <p className="font-sans text-xs text-[#132A1F]/75 leading-relaxed">
              Loose-leaf only. Packed in compostable inner pouches inside recyclable
              matte-dyed paperboard cartons.
            </p>
          </div>

          <div className="p-6 border border-[#132A1F]/12 bg-[#EFECE4]/55">
            <Sparkles className="w-5 h-5 text-[#132A1F] mb-4" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-bold text-[#132A1F] mb-2">
              Multi-Steep Longevity
            </h3>
            <p className="font-sans text-xs text-[#132A1F]/75 leading-relaxed">
              Every 2g–3g dose yields 2 to 4 distinct infusions, evolving from bright
              floral top notes to warm mineral depth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
