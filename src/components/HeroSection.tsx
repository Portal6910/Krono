import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Check } from 'lucide-react';
import {
  FINISH_OPTIONS,
  HERO_METRICS,
  MOUSE_EDITIONS,
  type EditionId,
  type FinishId,
} from '../data/mouseCatalog';
import { formatTry } from '../utils/mouseSpecs';

interface HeroSectionProps {
  selectedFinishId: FinishId;
  selectedEditionId: EditionId;
  onSelectFinish: (id: FinishId) => void;
  onSelectEdition: (id: EditionId) => void;
  onAddToCart: (editionId: EditionId, finishId: FinishId) => void;
}

export function HeroSection({
  selectedFinishId,
  selectedEditionId,
  onSelectFinish,
  onSelectEdition,
  onAddToCart,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState<Record<string, boolean>>({});
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeFinish =
    FINISH_OPTIONS.find((f) => f.id === selectedFinishId) ?? FINISH_OPTIONS[0];
  const activeEdition =
    MOUSE_EDITIONS.find((e) => e.id === selectedEditionId) ?? MOUSE_EDITIONS[1];

  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 6).toFixed(2)), ry: Number((x * 7).toFixed(2)) });
  };

  return (
    <section
      id="tasarim"
      className="relative overflow-hidden gamer-grid-bg pt-6 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Atmospheric crimson radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 crimson-spotlight"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Value proposition + contiguous configurator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between gap-6 lg:gap-8"
          >
            <div className="space-y-4 lg:space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#EF233C] tracking-wide">
                <span>Krono M1 Serisi</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-[#B5BAC5]">44 g Magnezyum</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-[#B5BAC5]">8000 Hz Espor</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                Sıfır gecikme.{' '}
                <span className="text-[#EF233C]">Saf hız.</span>
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#B8BDC7] max-w-[46ch]">
                0.7 mm CNC magnezyum gövde, 30.000 DPI PAW3950 optik sensör ve
                0.125 ms kablosuz yoklama hızıyla en sert flick atışlarında
                imleci rakibin üzerine kilitleyin.
              </p>
            </div>

            {/* Interactive configurator block */}
            <div className="bg-[#101217]/95 border border-white/10 rounded-xl p-5 sm:p-6 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {/* Finish swatches */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#9CA3AF]">
                    Kasa Kaplaması
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {activeFinish.name}
                  </span>
                </div>

                <div
                  className="flex items-center gap-2.5 flex-wrap"
                  role="radiogroup"
                  aria-label="Yüzey kaplaması seçimi"
                >
                  {FINISH_OPTIONS.map((finish) => {
                    const isSelected = finish.id === selectedFinishId;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={`${finish.name} renk seçeneği`}
                        onClick={() => onSelectFinish(finish.id)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF233C] ${
                          isSelected
                            ? 'border-[#EF233C] bg-[#EF233C]/12 text-white shadow-[0_0_16px_rgba(239,35,60,0.22)]'
                            : 'border-white/12 bg-[#161920] text-[#A3A8B4] hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/25 shrink-0 flex items-center justify-center"
                          style={{ backgroundColor: finish.swatchHex }}
                          aria-hidden="true"
                        >
                          {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                        </span>
                        <span>{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#9CA3AF]">{activeFinish.surfaceNote}</p>
              </div>

              {/* Edition segmented selector */}
              <div className="space-y-2.5 pt-4 border-t border-white/10">
                <span className="block text-xs font-medium text-[#9CA3AF]">
                  Donanım Sürümü
                </span>
                <div
                  className="grid grid-cols-3 gap-1.5 p-1 bg-[#090A0D] rounded-lg border border-white/10"
                  role="radiogroup"
                  aria-label="Donanım sürümü seçimi"
                >
                  {MOUSE_EDITIONS.map((edition) => {
                    const active = edition.id === selectedEditionId;
                    const shortLabel =
                      edition.id === 'standard'
                        ? 'Standart'
                        : edition.id === 'pro8k'
                        ? 'Pro 8K'
                        : 'Stüdyo';
                    return (
                      <button
                        key={edition.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onSelectEdition(edition.id)}
                        className={`px-2.5 py-2 rounded-md text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#EF233C] ${
                          active
                            ? 'bg-[#EF233C] text-white shadow-[0_0_14px_rgba(239,35,60,0.35)]'
                            : 'text-[#A3A8B4] hover:text-white'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <span className="text-xs text-[#A3A8B4] font-mono tabular-nums">
                    {activeEdition.maxPollingHz} Hz · {activeEdition.weightGrams} g ·{' '}
                    {activeEdition.sensor}
                  </span>
                  <span className="font-mono text-base font-bold text-white tabular-nums shrink-0">
                    {formatTry(activeEdition.priceTry)}
                  </span>
                </div>
              </div>

              {/* Primary CTA + Secondary anchor */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onAddToCart(selectedEditionId, selectedFinishId)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#EF233C] text-white text-sm font-semibold hover:bg-[#D91E36] transition-all duration-150 shadow-[0_8px_28px_rgba(239,35,60,0.38)] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Sepete Ekle — {formatTry(activeEdition.priceTry)}</span>
                </button>
                <a
                  href="#hikaye"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-white/15 bg-[#161920] text-white text-sm font-medium hover:border-[#EF233C]/60 hover:bg-[#1C2029] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Keşfet</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EF233C]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Interactive 3D-tilt Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-7 flex flex-col"
          >
            <div
              onPointerMove={handleImagePointerMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="relative flex-1 aspect-[16/11] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[450px] lg:h-full rounded-xl overflow-hidden border border-white/12 bg-[#0B0C10] shadow-[0_0_80px_rgba(239,35,60,0.16)] transition-transform duration-200 ease-out"
            >
              {!imageFailed[activeFinish.id] ? (
                <img
                  key={activeFinish.image}
                  src={activeFinish.image}
                  alt={activeFinish.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImageFailed((prev) => ({ ...prev, [activeFinish.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#12141B] to-[#070709]">
                  <p className="font-display text-lg font-semibold text-white">
                    {activeEdition.name} — {activeFinish.name}
                  </p>
                </div>
              )}

              {/* Subtle dark edge vignette + crimson bottom accent rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-transparent to-[#070709]/25"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-display text-sm font-semibold">
                    {activeEdition.name} · {activeFinish.name}
                  </p>
                  <p className="text-xs text-[#C5C9D3]">
                    Kutu içeriği: 8K masaüstü alıcısı, örgü USB-C kablo, saf PTFE ayaklar
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#EF233C] font-semibold shrink-0">
                  STOKTA
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group space-y-1 pt-3 border-t-2 border-transparent hover:border-[#EF233C] transition-colors"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight group-hover:text-[#EF233C] transition-colors">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#F5F5F7]">
                {metric.label}
              </div>
              <div className="text-xs text-[#8D929B]">{metric.detail}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
