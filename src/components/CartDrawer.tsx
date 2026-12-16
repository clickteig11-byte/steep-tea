import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { DISCOVERY_SET } from '../data/blends';

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onAddDiscoverySet: () => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onAddDiscoverySet,
  onClearCart,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 75;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const hasDiscoverySet = items.some((i) => i.id === DISCOVERY_SET.id);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#132A1F]/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            aria-label="Shopping Cart"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#EFECE4] text-[#132A1F] shadow-2xl flex flex-col border-l border-[#132A1F]/15"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#132A1F]/12 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  Your Ritual Bag
                </h2>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#132A1F]/65 mt-0.5">
                  STEEP // INFUSIONS
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 hover:bg-[#132A1F]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3.5 bg-[#DFD8C8]/60 border-b border-[#132A1F]/10">
              <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#132A1F]/80 mb-2">
                {remainingForFreeShipping === 0
                  ? 'Complimentary express shipping unlocked'
                  : `Add $${remainingForFreeShipping} more for complimentary shipping`}
              </p>
              <div className="w-full h-1 bg-[#132A1F]/15 overflow-hidden">
                <div
                  className="h-full bg-[#132A1F] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-12 h-12 text-[#132A1F] mb-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-3xl font-bold mb-2">
                    Ritual Confirmed
                  </h3>
                  <p className="font-sans text-xs text-[#132A1F]/70 max-w-xs leading-relaxed">
                    Your loose-leaf infusions are being packed in matte UV-sealed
                    cartons. Steep slowly.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif italic text-2xl text-[#132A1F]/80 mb-2">
                    Your kettle is waiting.
                  </p>
                  <p className="font-sans text-xs text-[#132A1F]/65 max-w-xs mb-6">
                    Explore our five single-origin blends or start with the complete
                    5-box discovery set.
                  </p>
                  <button
                    type="button"
                    onClick={onAddDiscoverySet}
                    className="px-5 py-3 bg-[#132A1F] text-[#EFECE4] font-sans text-[11px] font-medium uppercase tracking-[0.14em]"
                  >
                    ADD FIVE LEAVES SET — ${DISCOVERY_SET.price}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 pb-5 border-b border-[#132A1F]/12"
                    >
                      <div
                        className="w-14 h-16 rounded-[2px] shrink-0 flex items-center justify-center shadow-sm"
                        style={{ backgroundColor: item.color }}
                      >
                        <span
                          className="font-serif text-[11px] font-bold"
                          style={{
                            color:
                              item.color === '#345787' || item.color === '#132A1F'
                                ? '#EFECE4'
                                : '#132A1F',
                          }}
                        >
                          STEEP
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.08em]">
                              {item.name}
                            </h4>
                            <p className="font-sans text-[11px] text-[#132A1F]/65 mt-0.5 truncate">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="font-serif text-base font-bold">
                            ${item.price * item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#132A1F]/20">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="p-1.5 hover:bg-[#132A1F]/10"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 font-sans text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="p-1.5 hover:bg-[#132A1F]/10"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#132A1F]/50 hover:text-[#132A1F] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {!hasDiscoverySet && (
                    <div className="p-4 bg-[#DFD8C8]/65 border border-[#132A1F]/12">
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#132A1F]/70 mb-1">
                        COMPLETE THE RITUAL
                      </p>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-base font-bold">
                          Five Leaves Set (Save $14)
                        </span>
                        <button
                          type="button"
                          onClick={onAddDiscoverySet}
                          className="px-3 py-1.5 bg-[#132A1F] text-[#EFECE4] font-sans text-[10px] font-medium uppercase tracking-[0.12em]"
                        >
                          + ADD ${DISCOVERY_SET.price}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="p-6 border-t border-[#132A1F]/12 bg-[#EFECE4]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-xs uppercase tracking-[0.14em] text-[#132A1F]/70">
                    SUBTOTAL
                  </span>
                  <span className="font-serif text-2xl font-bold">
                    ${subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#132A1F] text-[#EFECE4] font-sans text-[11px] font-medium uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
                >
                  COMPLETE ORDER — ${subtotal}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
