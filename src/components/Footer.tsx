import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 bg-[#132A1F] text-[#EFECE4] px-5 sm:px-10 md:px-14 py-14 sm:py-16">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-serif text-5xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-none mb-4">
            STEEP.
          </p>
          <p className="font-serif italic text-lg text-[#EFECE4]/80">
            Five leaves. Infinite ritual.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-sans text-[11px] uppercase tracking-[0.15em] text-[#EFECE4]/75">
          <a href="#top" className="hover:text-[#EFECE4] transition-colors">
            BACK TO TOP
          </a>
          <a href="#blends" className="hover:text-[#EFECE4] transition-colors">
            THE BLENDS
          </a>
          <a href="#ritual" className="hover:text-[#EFECE4] transition-colors">
            BREW GUIDE
          </a>
          <span className="text-[#EFECE4]/45">STEEP // INFUSIONS © 2026</span>
        </div>
      </div>
    </footer>
  );
};
