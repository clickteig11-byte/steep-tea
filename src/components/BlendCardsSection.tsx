import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Thermometer, Scale, CupSoda, RotateCw, Plus, Check } from 'lucide-react';
import { TEA_BLENDS, TeaBlend } from '../data/blends';

interface BlendCardsSectionProps {
  onAddToCart: (blend: TeaBlend) => void;
  onSelectForTimer: (blendId: string) => void;
}

export const BlendCardsSection: React.FC<BlendCardsSectionProps> = ({
  onAddToCart,
  onSelectForTimer,
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({
    'wild-lavender': true, // Start with Wild Lavender flipped to echo the hero box
  });
  const [addedId, setAddedId] = useState<string | null>(null);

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
      id="blends"
      className="relative z-20 bg-[#EAE4D8] px-5 sm:px-10 md:px-14 py-20 sm:py-28 border-t border-[#132A1F]/10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#132A1F]/65 mb-3">
              01 // THE COLLECTION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#132A1F] tracking-[-0.02em] leading-[1.02]">
              Five leaves, steeped to order.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="font-sans text-xs text-[#132A1F]/70 max-w-xs leading-relaxed">
              Click any matte tin card to flip between tasting notes and its exact brew guide.
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#132A1F]/25 text-[#132A1F] font-sans text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-[#132A1F] hover:text-[#EFECE4] transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{allFlipped ? 'SHOW FRONT FACES' : 'FLIP ALL TO BREW GUIDE'}</span>
            </button>
          </div>
        </div>

        {/* 5 Blend Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {TEA_BLENDS.map((blend, index) => {
            const isFlipped = !!flippedIds[blend.id];
            const isAdded = addedId === blend.id;

            return (
              <motion.div
                key={blend.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="perspective-1200 h-[430px] sm:h-[450px] cursor-pointer group"
                onClick={() => toggleFlip(blend.id)}
                role="button"
                tabIndex={0}
                aria-label={`${blend.name} — click to ${isFlipped ? 'view front' : 'flip to brew guide'}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(blend.id);
                  }
                }}
              >
                <div
                  className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT FACE — Matte Tea Box Aesthetic */}
                  <div
                    className="absolute inset-0 backface-hidden rounded-sm p-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(19,42,31,0.08)] group-hover:shadow-[0_20px_38px_rgba(19,42,31,0.14)] transition-shadow"
                    style={{
                      backgroundColor: blend.color,
                      color: blend.textColor,
                    }}
                  >
                    {/* Top: Wordmark + Flip Hint */}
                    <div className="flex items-start justify-between">
                      <span className="font-serif text-3xl font-extrabold tracking-[-0.03em] leading-none">
                        STEEP
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-[0.14em] opacity-75 group-hover:opacity-100 transition-opacity"
                        style={{ color: blend.textColor }}
                      >
                        <RotateCw className="w-3 h-3" />
                        <span>GUIDE</span>
                      </span>
                    </div>

                    {/* Middle: Origin & Tasting Notes */}
                    <div className="my-auto py-4">
                      <p
                        className="font-sans text-[10px] uppercase tracking-[0.16em] mb-2"
                        style={{ color: blend.mutedTextColor }}
                      >
                        {blend.origin}
                      </p>
                      <p className="font-serif italic text-lg leading-snug mb-4">
                        {blend.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {blend.notes.map((note) => (
                          <span
                            key={note}
                            className="font-sans text-[10px] uppercase tracking-[0.1em] px-2 py-1 border"
                            style={{
                              borderColor: blend.borderColor,
                              color: blend.textColor,
                            }}
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: Box Index, Name, Price & Add Button */}
                    <div>
                      <div
                        className="pt-4 border-t flex items-end justify-between gap-2 mb-4"
                        style={{ borderColor: blend.borderColor }}
                      >
                        <div>
                          <p className="font-sans text-[11px] font-medium tracking-[0.12em]">
                            {blend.number} //
                          </p>
                          <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.06em] mt-0.5">
                            {blend.name}
                          </h3>
                        </div>
                        <span className="font-serif text-xl font-bold">
                          ${blend.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleAdd(e, blend)}
                        className="w-full py-2.5 px-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: blend.textColor,
                          color: blend.color === '#345787' ? '#132A1F' : '#EFECE4',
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

                  {/* BACK FACE — Brew Guide (mirrors tilted Lavender box) */}
                  <div
                    className="absolute inset-0 backface-hidden rotate-y-180 rounded-sm p-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(19,42,31,0.1)]"
                    style={{
                      backgroundColor: blend.color,
                      color: blend.textColor,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em]">
                          BREW GUIDE
                        </span>
                        <span
                          className="font-sans text-[10px] uppercase tracking-[0.14em] opacity-75"
                          style={{ color: blend.textColor }}
                        >
                          {blend.number} // {blend.name}
                        </span>
                      </div>

                      {/* 4 Brew Specs */}
                      <div
                        className="space-y-3 py-3 border-y"
                        style={{ borderColor: blend.borderColor }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-sans text-xs opacity-80">
                            <Clock className="w-3.5 h-3.5" />
                            <span>STEEP TIME</span>
                          </span>
                          <span className="font-sans text-xs font-semibold tracking-[0.08em]">
                            {blend.brewGuide.timeLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-sans text-xs opacity-80">
                            <Thermometer className="w-3.5 h-3.5" />
                            <span>WATER TEMP</span>
                          </span>
                          <span className="font-sans text-xs font-semibold tracking-[0.08em]">
                            {blend.brewGuide.tempC}°C
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-sans text-xs opacity-80">
                            <Scale className="w-3.5 h-3.5" />
                            <span>LEAF DOSE</span>
                          </span>
                          <span className="font-sans text-xs font-semibold tracking-[0.08em]">
                            {blend.brewGuide.grams}g
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-sans text-xs opacity-80">
                            <CupSoda className="w-3.5 h-3.5" />
                            <span>WATER VOL</span>
                          </span>
                          <span className="font-sans text-xs font-semibold tracking-[0.08em]">
                            {blend.brewGuide.waterMl}ML
                          </span>
                        </div>
                      </div>

                      <p
                        className="mt-4 font-sans text-xs leading-relaxed"
                        style={{ color: blend.mutedTextColor }}
                      >
                        {blend.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3">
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
                        className="w-full py-2.5 px-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: blend.textColor,
                          color: blend.color === '#345787' ? '#132A1F' : '#EFECE4',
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
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
