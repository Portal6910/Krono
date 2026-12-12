import { motion } from 'motion/react';
import { MOUSE_EDITIONS, type EditionId, type FinishId } from '../data/mouseCatalog';
import { formatTry } from '../utils/mouseSpecs';

interface ComparisonSectionProps {
  selectedEditionId: EditionId;
  selectedFinishId: FinishId;
  onAddToCart: (editionId: EditionId, finishId: FinishId) => void;
}

const TESTIMONIALS = [
  {
    name: 'Emre Karahan',
    role: 'FPS Takım Kaptanı, Anadolu Beşlisi',
    quote:
      'Önceki 68 gram faremden Krono M1 Pro 8K’ya geçtiğimde hızlı 180 derece dönüşlerde bilek yorgunluğum belirgin biçimde azaldı ve ilk ay sonunda takip isabetim %14 arttı.',
  },
  {
    name: 'Selin Demirtaş',
    role: 'Endüstriyel Ürün Tasarımcısı, Stüdyo Galata',
    quote:
      'Krono M1 Stüdyo sürümündeki sessiz optik tetikler ofis ortamında sıfır dikkat dağınıklığı yaratıyor; 4K modunda CAD çizimlerinde tek piksel kayması yaşamıyorum.',
  },
];

export function ComparisonSection({
  selectedEditionId,
  selectedFinishId,
  onAddToCart,
}: ComparisonSectionProps) {
  return (
    <section
      id="karsilastir"
      className="py-16 sm:py-24 bg-[#0B0C10] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#EF233C] tracking-wide">
              Model Karşılaştırması
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-white [text-wrap:balance]">
              Oyun tarzınıza uygun sürümü seçin
            </h2>
          </div>
          <p className="text-sm text-[#A3A8B4]">
            Tüm modeller 2 yıl birebir değişim garantisi ve ücretsiz kargo ile
            gönderilir.
          </p>
        </motion.div>

        {/* 3-Column Edition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOUSE_EDITIONS.map((edition, idx) => {
            const isSelected = edition.id === selectedEditionId;
            const isFlagship = edition.id === 'pro8k';
            return (
              <motion.div
                key={edition.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-xl border p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 ${
                  isFlagship
                    ? 'border-[#EF233C]/70 bg-gradient-to-b from-[#1A1014] to-[#101218] shadow-[0_20px_50px_rgba(239,35,60,0.12)]'
                    : isSelected
                    ? 'border-white/35 bg-[#141720]'
                    : 'border-white/10 bg-[#101218]'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-white">
                        {edition.name}
                      </h3>
                      {isFlagship && (
                        <span className="text-[11px] font-mono font-semibold text-[#EF233C]">
                          Turnuva Sınıfı
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#A3A8B4] leading-relaxed">
                      {edition.subtitle}
                    </p>
                  </div>

                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    {formatTry(edition.priceTry)}
                  </div>

                  <dl className="space-y-3 pt-4 border-t border-white/10 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Ağırlık</dt>
                      <dd className="font-mono font-medium text-white tabular-nums">
                        {edition.weightGrams} g
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Sensör</dt>
                      <dd className="font-mono font-medium text-white text-right">
                        {edition.sensor}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Yoklama Hızı</dt>
                      <dd className="font-mono font-medium text-white tabular-nums">
                        {edition.maxPollingHz} Hz
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Anahtar Tipi</dt>
                      <dd className="font-medium text-white text-right">
                        {edition.switchType}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Pil Ömrü</dt>
                      <dd className="font-mono font-medium text-white text-right tabular-nums">
                        {edition.batteryHours}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8D929B]">Alıcı</dt>
                      <dd className="font-medium text-white text-right">
                        {edition.receiverIncluded}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(edition.id, selectedFinishId)}
                  className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF233C] ${
                    isFlagship
                      ? 'bg-[#EF233C] text-white hover:bg-[#D91E36] shadow-[0_6px_20px_rgba(239,35,60,0.3)]'
                      : 'bg-white/10 text-white hover:bg-white/18 border border-white/15'
                  }`}
                >
                  {edition.name.replace('Krono M1 ', '')} Sepete Ekle
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Attributable Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="space-y-3">
              <blockquote className="text-sm sm:text-base text-[#E5E7EB] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="text-xs text-[#8D929B]">
                <span className="font-semibold text-white">{item.name}</span>
                <span className="mx-1.5 text-[#EF233C]" aria-hidden="true">
                  ·
                </span>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
