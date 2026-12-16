import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BlendCardsSection } from './components/BlendCardsSection';
import { BrewRitualTimer } from './components/BrewRitualTimer';
import { DiscoverySection } from './components/DiscoverySection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { DISCOVERY_SET, TeaBlend } from './data/blends';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedTimerBlendId, setSelectedTimerBlendId] =
    useState<string>('wild-lavender');

  const addBlendToCart = (blend: TeaBlend) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === blend.id);
      if (existing) {
        return prev.map((i) =>
          i.id === blend.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: blend.id,
          name: `${blend.number} // ${blend.name}`,
          subtitle: `${blend.weightGrams}g Loose-Leaf Box`,
          color: blend.color,
          price: blend.price,
          quantity: 1,
        },
      ];
    });
  };

  const addDiscoverySetToCart = () => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === DISCOVERY_SET.id);
      if (existing) {
        return prev.map((i) =>
          i.id === DISCOVERY_SET.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: DISCOVERY_SET.id,
          name: DISCOVERY_SET.name,
          subtitle: DISCOVERY_SET.subtitle,
          color: DISCOVERY_SET.color,
          price: DISCOVERY_SET.price,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#EAE4D8] text-[#132A1F] selection:bg-[#132A1F] selection:text-[#EFECE4]">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <BlendCardsSection
          onAddToCart={addBlendToCart}
          onSelectForTimer={(id) => setSelectedTimerBlendId(id)}
        />
        <BrewRitualTimer
          selectedBlendId={selectedTimerBlendId}
          onSelectBlend={setSelectedTimerBlendId}
        />
        <DiscoverySection onAddDiscoverySet={addDiscoverySetToCart} />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateQuantity}
        onRemoveItem={removeItem}
        onAddDiscoverySet={addDiscoverySetToCart}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
