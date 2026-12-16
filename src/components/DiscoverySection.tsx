import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { DISCOVERY_SET, TEA_BLENDS } from '../data/blends';

interface DiscoverySectionProps {
  onAddDiscoverySet: () => void;
}

export const DiscoverySection: React.FC<DiscoverySectionProps> = ({
  onAddDiscoverySet,
}) => {
  return (
    <section className="relative z-20 bg-[#EAE4D8] px-5 sm:px-10 md:px-14 py-20 sm:py-28 border-t border-[#132A1F]/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#EFECE4] border border-[#132A1F]/12 p-7 sm:p-12 md:p-14">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-3">
              03 // COMPLETE COLLECTION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.04] mb-4">
              {DISCOVERY_SET.name}
            </h2>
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

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#DFD8C8]/65 p-6 sm:p-8 flex items-center justify-center"
            >
              <img
                src="/assets/fg-tea-boxes.png"
                alt="Complete STEEP Five Leaves Tea Set"
                className="w-full h-auto object-contain drop-shadow-[0_14px_20px_rgba(19,42,31,0.12)]"
              />
            </motion.div>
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
