import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  calculateCartTotals,
  formatTry,
  validateOrderForm,
  type CartItem,
  type OrderFormErrors,
  type OrderFormInput,
} from '../utils/mouseSpecs';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (
    editionId: CartItem['editionId'],
    finishId: CartItem['finishId'],
    delta: number
  ) => void;
  onRemoveItem: (
    editionId: CartItem['editionId'],
    finishId: CartItem['finishId']
  ) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: OrderFormInput = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  address: '',
  paymentMethod: 'card',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [form, setForm] = useState<OrderFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    totalTry: number;
    customerName: string;
    paymentMethod: 'card' | 'cod';
  } | null>(null);

  const totals = calculateCartTotals(items);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateOrderForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const orderNum = `KM-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      totalTry: totals.totalTry,
      customerName: form.fullName.trim(),
      paymentMethod: form.paymentMethod,
    });
    setErrors({});
    setForm(INITIAL_FORM);
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sipariş Sepeti"
        className="relative z-10 w-full max-w-md bg-[#0E1015] text-[#F5F5F7] h-full shadow-2xl border-l border-white/12 flex flex-col"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-white">
            {confirmedOrder ? 'Sipariş Onayı' : `Sepetiniz (${totals.itemCount})`}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Sepeti kapat"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#A3A8B4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="py-6 space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#102A1E] text-[#34D399] flex items-center justify-center border border-[#34D399]/30">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#EF233C]">
                  Sipariş #{confirmedOrder.orderNumber} Onaylandı
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  Teşekkürler, {confirmedOrder.customerName}
                </h3>
                <p className="text-sm text-[#A3A8B4] leading-relaxed">
                  Krono M1 siparişiniz hazırlık aşamasına alındı. Kargo takip
                  bilgileriniz e-posta adresinize iletilecektir.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#151820] border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#8D929B]">Ödeme Yöntemi</span>
                  <span className="font-medium text-white">
                    {confirmedOrder.paymentMethod === 'card'
                      ? 'Kredi / Banka Kartı'
                      : 'Kapıda Ödeme'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8D929B]">Toplam Tutar</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    {formatTry(confirmedOrder.totalTry)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-4 rounded-lg bg-[#EF233C] text-white text-sm font-semibold hover:bg-[#D91E36] transition-colors cursor-pointer"
              >
                Tanıtım Sayfasına Dön
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-base font-semibold text-white">
                Sepetinizde henüz ürün yok
              </p>
              <p className="text-sm text-[#8D929B]">
                Krono M1 kaplama ve donanım sürümünü seçerek sipariş oluşturabilirsiniz.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <ul className="divide-y divide-white/10">
                {items.map((item) => (
                  <li
                    key={`${item.editionId}-${item.finishId}`}
                    className="py-4 first:pt-0 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-sm font-semibold text-white">
                        {item.editionName}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">{item.finishName}</p>
                      <p className="font-mono text-xs font-medium text-[#EF233C] tabular-nums">
                        {formatTry(item.unitPriceTry)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-white/15 rounded-lg bg-[#151820]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.editionId, item.finishId, -1)
                          }
                          aria-label={`${item.editionName} adetini azalt`}
                          className="w-8 h-8 flex items-center justify-center text-[#A3A8B4] hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          data-testid={`cart-qty-${item.editionId}-${item.finishId}`}
                          className="w-7 text-center font-mono text-xs font-medium text-white tabular-nums"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.editionId, item.finishId, 1)
                          }
                          aria-label={`${item.editionName} adetini artır`}
                          className="w-8 h-8 flex items-center justify-center text-[#A3A8B4] hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.editionId, item.finishId)}
                        aria-label={`${item.editionName} ürününü kaldır`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#8D929B] hover:text-[#EF233C] hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals summary */}
              <div className="p-4 rounded-xl bg-[#151820] border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#8D929B]">Ara Toplam</span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-mono font-medium text-white tabular-nums"
                  >
                    {formatTry(totals.subtotalTry)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8D929B]">Hızlı Kargo</span>
                  <span className="font-mono font-medium text-[#34D399] tabular-nums">
                    {totals.shippingTry === 0 ? 'Ücretsiz' : formatTry(totals.shippingTry)}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between text-sm">
                  <span className="font-semibold text-white">Genel Toplam</span>
                  <span
                    data-testid="cart-total"
                    className="font-mono font-bold text-white tabular-nums"
                  >
                    {formatTry(totals.totalTry)}
                  </span>
                </div>
              </div>

              {/* Order Checkout Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="font-display text-sm font-bold text-white">
                  Teslimat ve Sipariş Bilgileri
                </h3>

                <div className="space-y-1">
                  <label
                    htmlFor="order-fullname"
                    className="block text-xs font-medium text-[#B8BDC7]"
                  >
                    Ad Soyad
                  </label>
                  <input
                    id="order-fullname"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Örn. Deniz Yılmaz"
                    className="w-full px-3 py-2 rounded-lg bg-[#151820] border border-white/15 text-sm text-white placeholder:text-[#646872] focus:outline-none focus:border-[#EF233C]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#F87171]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="order-email"
                      className="block text-xs font-medium text-[#B8BDC7]"
                    >
                      E-posta
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="ad@ornek.com"
                      className="w-full px-3 py-2 rounded-lg bg-[#151820] border border-white/15 text-sm text-white placeholder:text-[#646872] focus:outline-none focus:border-[#EF233C]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#F87171]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-medium text-[#B8BDC7]"
                    >
                      Telefon
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="0532 000 00 00"
                      className="w-full px-3 py-2 rounded-lg bg-[#151820] border border-white/15 text-sm text-white placeholder:text-[#646872] focus:outline-none focus:border-[#EF233C]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#F87171]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="order-city"
                    className="block text-xs font-medium text-[#B8BDC7]"
                  >
                    İl / İlçe
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => {
                      setForm({ ...form, city: e.target.value });
                      if (errors.city) setErrors({ ...errors, city: undefined });
                    }}
                    placeholder="Örn. İstanbul / Kadıköy"
                    className="w-full px-3 py-2 rounded-lg bg-[#151820] border border-white/15 text-sm text-white placeholder:text-[#646872] focus:outline-none focus:border-[#EF233C]"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#F87171]" role="alert">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-medium text-[#B8BDC7]"
                  >
                    Açık Teslimat Adresi
                  </label>
                  <textarea
                    id="order-address"
                    rows={2}
                    value={form.address}
                    onChange={(e) => {
                      setForm({ ...form, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: undefined });
                    }}
                    placeholder="Mahalle, sokak, bina ve daire numarası"
                    className="w-full px-3 py-2 rounded-lg bg-[#151820] border border-white/15 text-sm text-white placeholder:text-[#646872] focus:outline-none focus:border-[#EF233C]"
                  />
                  {errors.address && (
                    <p className="text-xs text-[#F87171]" role="alert">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#B8BDC7]">
                    Ödeme Yöntemi
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, paymentMethod: 'card' })}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                        form.paymentMethod === 'card'
                          ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                          : 'border-white/12 bg-[#151820] text-[#A3A8B4]'
                      }`}
                    >
                      Kredi / Banka Kartı
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, paymentMethod: 'cod' })}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                        form.paymentMethod === 'cod'
                          ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                          : 'border-white/12 bg-[#151820] text-[#A3A8B4]'
                      }`}
                    >
                      Kapıda Ödeme
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-lg bg-[#EF233C] text-white text-sm font-semibold hover:bg-[#D91E36] transition-colors shadow-[0_8px_24px_rgba(239,35,60,0.3)] cursor-pointer"
                >
                  Siparişi Onayla — {formatTry(totals.totalTry)}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
