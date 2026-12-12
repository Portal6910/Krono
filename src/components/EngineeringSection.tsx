import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ENGINEERING_EXPLODED_IMAGE,
  ENGINEERING_LAYERS,
  type PollingRateHz,
} from '../data/mouseCatalog';
import { calculatePollingMetrics } from '../utils/mouseSpecs';

const POLLING_RATES: PollingRateHz[] = [1000, 2000, 4000, 8000];

export function EngineeringSection() {
  const [activeLayerId, setActiveLayerId] = useState<string>(ENGINEERING_LAYERS[1].id);
  const [selectedPollingHz, setSelectedPollingHz] = useState<PollingRateHz>(8000);
  const [explodedImageError, setExplodedImageError] = useState(false);

  const activeLayer =
    ENGINEERING_LAYERS.find((layer) => layer.id === activeLayerId) ??
    ENGINEERING_LAYERS[0];

  const pollingMetrics = calculatePollingMetrics(selectedPollingHz);
  const latencyBarWidthPct = Math.max(8, Math.round((1000 / selectedPollingHz) * 100));

  return (
    <section
      id="muhendislik"
      className="bg-[#0B0C10] text-[#F5F5F7] py-16 sm:py-24 border-y border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono text-[#EF233C] tracking-wide">
              Katmanlı Donanım Mimarisi
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight [text-wrap:balance]">
              Her gramın hesabının yapıldığı iç mimari
            </h2>
          </div>
          <p className="text-sm text-[#A3A8B4] max-w-[44ch] leading-relaxed">
            Dört ana donanım katmanını inceleyerek magnezyum şasi, optik tetik ve
            PAW3950 sensörün nasıl tek gövdede bütünleştiğini görün.
          </p>
        </motion.div>

        {/* Exploded diagram + Layer details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left: Interactive Exploded Render */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-white/12 bg-[#111319] min-h-[280px] sm:min-h-[380px] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            {!explodedImageError ? (
              <img
                src={ENGINEERING_EXPLODED_IMAGE}
                alt="Krono M1 patlatılmış iç donanım görünümü"
                referrerPolicy="no-referrer"
                onError={() => setExplodedImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  Krono M1 İç Mimari Diyagramı
                </p>
                <p className="text-sm text-[#A3A8B4] mt-1">
                  Katmanları sağdaki menüden seçerek teknik değerleri inceleyin.
                </p>
              </div>
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none"
              aria-hidden="true"
            />

            {/* Interactive numbered crimson hotspot pins */}
            {ENGINEERING_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  aria-label={`${layer.title} katmanını incele`}
                  aria-pressed={isSelected}
                  style={{
                    left: `${layer.hotspotPosition.x}%`,
                    top: `${layer.hotspotPosition.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isSelected
                      ? 'bg-[#EF233C] text-white scale-115 ring-4 ring-[#EF233C]/35 shadow-[0_0_20px_rgba(239,35,60,0.65)]'
                      : 'bg-[#0B0C10]/90 text-[#F5F5F7] border border-white/30 hover:border-[#EF233C] hover:scale-105'
                  }`}
                >
                  {layer.index}
                </button>
              );
            })}
          </div>

          {/* Right: Layer selector + Active spec card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-2" role="tablist" aria-label="Donanım katmanları">
              {ENGINEERING_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF233C] ${
                      isSelected
                        ? 'bg-[#171922] border-[#EF233C] text-white shadow-[0_0_24px_rgba(239,35,60,0.14)]'
                        : 'bg-[#101218] border-white/10 text-[#A3A8B4] hover:bg-[#151820] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-semibold">
                        {layer.title}
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#EF233C]' : 'text-[#7B808C]'
                        }`}
                      >
                        {isSelected ? 'Seçili' : 'İncele'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active layer detail */}
            <motion.div
              key={activeLayer.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="bg-[#12141B] border border-white/12 rounded-xl p-5 space-y-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-[#EF233C]">
                  {activeLayer.componentName}
                </p>
                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  {activeLayer.summary}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
                {activeLayer.specs.map((spec) => (
                  <div key={spec.label} className="space-y-0.5">
                    <dt className="text-[11px] text-[#8D929B]">{spec.label}</dt>
                    <dd className="font-mono text-xs font-medium text-white tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </motion.div>

        {/* Polling Rate & Latency Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-5 space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-white">
              Kablosuz Yoklama Hızı Simülatörü
            </h3>
            <p className="text-sm text-[#A3A8B4]">
              Frekans seçerek sinyal iletim aralığını ve tahmini pil ömrünü
              karşılaştırın.
            </p>
            <div
              className="flex flex-wrap items-center gap-2 pt-2"
              role="radiogroup"
              aria-label="Yoklama hızı seçimi"
            >
              {POLLING_RATES.map((hz) => {
                const active = hz === selectedPollingHz;
                return (
                  <button
                    key={hz}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedPollingHz(hz)}
                    className={`px-3.5 py-2 rounded-lg font-mono text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EF233C] ${
                      active
                        ? 'bg-[#EF233C] text-white shadow-[0_0_16px_rgba(239,35,60,0.35)]'
                        : 'bg-[#14161E] border border-white/12 text-[#D1D5DB] hover:border-[#EF233C]/50'
                    }`}
                  >
                    {hz} Hz
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#12141B] border border-white/12 rounded-xl p-4 space-y-2">
              <span className="text-xs text-[#9CA3AF]">Paket İletim Aralığı</span>
              <div
                data-testid="polling-interval-value"
                className="font-mono text-2xl font-bold text-white tabular-nums"
              >
                {pollingMetrics.intervalMs} ms
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#EF233C] transition-all duration-200"
                  style={{ width: `${latencyBarWidthPct}%` }}
                />
              </div>
              <span className="block text-xs text-[#8D929B] font-mono tabular-nums">
                {pollingMetrics.packetsPerSecond.toLocaleString('tr-TR')} paket/sn
              </span>
            </div>

            <div className="bg-[#12141B] border border-white/12 rounded-xl p-4 space-y-1">
              <span className="text-xs text-[#9CA3AF]">Kesintisiz Pil Ömrü</span>
              <div
                data-testid="polling-battery-value"
                className="font-mono text-2xl font-bold text-white tabular-nums"
              >
                {pollingMetrics.estimatedBatteryHours} Saat
              </div>
              <span className="text-xs text-[#8D929B]">
                Pro 8K modeli baz alınmıştır
              </span>
            </div>

            <div className="bg-[#12141B] border border-white/12 rounded-xl p-4 space-y-1">
              <span className="text-xs text-[#9CA3AF]">Uyumlu Monitör Sınıfı</span>
              <div className="font-display text-base font-semibold text-white pt-1">
                {pollingMetrics.recommendedDisplayHz}
              </div>
              <span className="text-xs text-[#8D929B]">
                Akıcı imleç adımı eşleşmesi
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
