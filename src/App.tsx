import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollShowcaseSection } from './components/ScrollShowcaseSection';
import { EngineeringSection } from './components/EngineeringSection';
import { ErgonomyAndTesterSection } from './components/ErgonomyAndTesterSection';
import { ComparisonSection } from './components/ComparisonSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  FINISH_OPTIONS,
  MOUSE_EDITIONS,
  type EditionId,
  type FinishId,
} from './data/mouseCatalog';
import { calculateCartTotals, type CartItem } from './utils/mouseSpecs';

const CART_STORAGE_KEY = 'krono_m1_cart_v1';

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedFinishId, setSelectedFinishId] = useState<FinishId>('obsidian');
  const [selectedEditionId, setSelectedEditionId] = useState<EditionId>('pro8k');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const handleAddToCart = (editionId: EditionId, finishId: FinishId) => {
    const edition = MOUSE_EDITIONS.find((e) => e.id === editionId);
    const finish = FINISH_OPTIONS.find((f) => f.id === finishId);
    if (!edition || !finish) return;

    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.editionId === editionId && item.finishId === finishId
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          editionId: edition.id,
          editionName: edition.name,
          finishId: finish.id,
          finishName: finish.name,
          unitPriceTry: edition.priceTry,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (
    editionId: CartItem['editionId'],
    finishId: CartItem['finishId'],
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.editionId === editionId && item.finishId === finishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (
    editionId: CartItem['editionId'],
    finishId: CartItem['finishId']
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.editionId === editionId && item.finishId === finishId)
      )
    );
  };

  const handleSelectEditionAndScroll = (editionId: EditionId) => {
    setSelectedEditionId(editionId);
    const target = document.getElementById('tasarim');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const { itemCount } = calculateCartTotals(cartItems);

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-[#F5F5F7]">
      <Navbar cartCount={itemCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <HeroSection
          selectedFinishId={selectedFinishId}
          selectedEditionId={selectedEditionId}
          onSelectFinish={setSelectedFinishId}
          onSelectEdition={setSelectedEditionId}
          onAddToCart={handleAddToCart}
        />

        <ScrollShowcaseSection />

        <EngineeringSection />

        <ErgonomyAndTesterSection
          onSelectEditionAndScroll={handleSelectEditionAndScroll}
        />

        <ComparisonSection
          selectedEditionId={selectedEditionId}
          selectedFinishId={selectedFinishId}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
