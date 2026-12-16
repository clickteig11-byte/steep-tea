import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none">
      <nav
        aria-label="Primary"
        className="w-full px-5 sm:px-10 md:px-14 pt-6 sm:pt-8 flex items-center justify-between bg-transparent"
      >
        <a
          href="#top"
          className="pointer-events-auto font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#132A1F] hover:opacity-70 transition-opacity"
        >
          STEEP // INFUSIONS
        </a>

        <div className="pointer-events-auto flex items-center gap-5 sm:gap-8">
          <a
            href="#blends"
            className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#132A1F] hover:opacity-65 transition-opacity"
          >
            TEAS
          </a>
          <a
            href="#ritual"
            className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#132A1F] hover:opacity-65 transition-opacity"
          >
            BREW GUIDE
          </a>
          <button
            type="button"
            onClick={onOpenCart}
            className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#132A1F] hover:opacity-65 transition-opacity"
          >
            CART{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>
        </div>
      </nav>
    </header>
  );
};
