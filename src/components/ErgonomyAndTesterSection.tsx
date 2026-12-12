import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  DESK_EDITORIAL_IMAGE,
  MOUSE_EDITIONS,
  type EditionId,
  type GripStyle,
} from '../data/mouseCatalog';
import { evaluateGripFit } from '../utils/mouseSpecs';

interface ErgonomyAndTesterSectionProps {
  onSelectEditionAndScroll: (editionId: EditionId) => void;
}

const GRIP_OPTIONS: Array<{ id: GripStyle; label: string; desc: string }> = [
  { id: 'claw', label: 'Pençe (Claw)', desc: 'Kavisli parmaklar, arka avuç desteği' },
  { id: 'palm', label: 'Avuç İçi (Palm)', desc: 'Tam avuç teması, rahat bilek açısı' },
  { id: 'fingertip', label: 'Parmak Ucu', desc: 'Avuç temasız, en hızlı mikro kontrol' },
];

export function ErgonomyAndTesterSection({
  onSelectEditionAndScroll,
}: ErgonomyAndTesterSectionProps) {
  const [gripStyle, setGripStyle] = useState<GripStyle>('claw');
  const [handLengthCm, setHandLengthCm] = useState<number>(18.5);
  const [editorialImgError, setEditorialImgError] = useState(false);

  // Interactive Mouse Test Pad state
  const [clickCount, setClickCount] = useState(0);
  const [lastIntervalMs, setLastIntervalMs] = useState<number | null>(null);
  const [peakSpeedPx, setPeakSpeedPx] = useState(0);
  const [doubleBounceDetected, setDoubleBounceDetected] = useState(false);
  const [flashPulse, setFlashPulse] = useState(false);
  const lastClickTimeRef = useRef<number | null>(null);
  const lastMoveRef = useRef<{ x: number; y: number; t: number } | null>(null);

  const gripEval = evaluateGripFit(gripStyle, handLengthCm);
  const recommendedEdition =
    MOUSE_EDITIONS.find((e) => e.id === gripEval.recommendedEditionId) ??
    MOUSE_EDITIONS[1];

  const handlePadPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const now = performance.now();
    const prev = lastMoveRef.current;
    if (prev) {
      const dt = (now - prev.t) / 1000;
      if (dt > 0.004) {
        const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
        const speed = Math.round(dist / dt);
        setPeakSpeedPx((curr) => (speed > curr ? speed : curr));
      }
    }
    lastMoveRef.current = { x: e.clientX, y: e.clientY, t: now };
  };

  const handlePadClick = () => {
    const now = performance.now();
    setClickCount((c) => c + 1);
    setFlashPulse(true);
    setTimeout(() => setFlashPulse(false), 140);
    if (lastClickTimeRef.current !== null) {
      const diff = Math.round(now - lastClickTimeRef.current);
      setLastIntervalMs(diff);
      if (diff < 25) {
        setDoubleBounceDetected(true);
      }
    }
    lastClickTimeRef.current = now;
  };

  const resetTester = () => {
    setClickCount(0);
    setLastIntervalMs(null);
    setPeakSpeedPx(0);
    setDoubleBounceDetected(false);
    lastClickTimeRef.current = null;
    lastMoveRef.current = null;
  };

  return (
    <section id="ergonomi" className="py-16 sm:py-24 bg-[#070709] gamer-grid-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#EF233C] tracking-wide">
              Ergonomi ve Gerçek Zamanlı Test
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-white [text-wrap:balance]">
              Elinize göre kalibre edilen simetrik form
            </h2>
          </div>
          <p className="text-sm text-[#A3A8B4] max-w-[42ch]">
            El ölçünüze ve tutuş biçiminize göre Krono M1 uyumunu hemen
            hesaplayın veya kendi farenizi test alanında deneyin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left col-span-7: Battle Station Setup + Grip Fit Tool */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#101218] border border-white/12 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/9] bg-[#0B0C10] overflow-hidden relative">
              {!editorialImgError ? (
                <img
                  src={DESK_EDITORIAL_IMAGE}
                  alt="Krono M1 siyah kırmızı espor masaüstü çalışma düzeni"
                  referrerPolicy="no-referrer"
                  onError={() => setEditorialImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#A3A8B4]">
                  Krono M1 Espor Masaüstü Görünümü
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent"
              />
            </div>

            <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Tutuş ve El Boyutu Uyumu Hesaplayıcı
                  </h3>
                  <span
                    data-testid="grip-score-label"
                    className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                      gripEval.isIdeal ? 'text-[#34D399]' : 'text-[#FBBF24]'
                    }`}
                  >
                    {gripEval.isIdeal ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{gripEval.scoreLabel}</span>
                  </span>
                </div>

                {/* Grip style buttons */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                  role="radiogroup"
                  aria-label="Tutuş tipi"
                >
                  {GRIP_OPTIONS.map((option) => {
                    const active = option.id === gripStyle;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setGripStyle(option.id)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF233C] ${
                          active
                            ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                            : 'border-white/10 bg-[#151820] text-[#A3A8B4] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-semibold text-white">
                          {option.label}
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                          {option.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Hand length slider */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="hand-length-slider"
                      className="text-xs font-medium text-[#A3A8B4]"
                    >
                      El Uzunluğu (Bilek çizgisinden orta parmak ucuna)
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#EF233C] tabular-nums">
                      {handLengthCm.toFixed(1)} cm
                    </span>
                  </div>
                  <input
                    id="hand-length-slider"
                    type="range"
                    min={15.5}
                    max={21.5}
                    step={0.5}
                    value={handLengthCm}
                    onChange={(e) => setHandLengthCm(parseFloat(e.target.value))}
                    className="w-full accent-[#EF233C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#7B808C]">
                    <span>15.5 cm</span>
                    <span>18.5 cm</span>
                    <span>21.5 cm</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-white">
                    Temas Bölgesi: {gripEval.contactZone}
                  </p>
                  <p className="text-xs text-[#A3A8B4] leading-relaxed">
                    {gripEval.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectEditionAndScroll(recommendedEdition.id)}
                  className="px-4 py-2.5 rounded-lg bg-[#EF233C] text-white text-xs font-semibold hover:bg-[#D91E36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {recommendedEdition.name.replace('Krono M1 ', '')} Seç
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right col-span-5: Interactive Click & Velocity Test Pad */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 bg-[#101218] border border-white/12 rounded-xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-white">
                  Canlı Tıklama ve Hız Test Alanı
                </h3>
                <button
                  type="button"
                  onClick={resetTester}
                  aria-label="Test verilerini sıfırla"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/15 text-xs font-medium text-[#A3A8B4] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sıfırla</span>
                </button>
              </div>
              <p className="text-xs text-[#A3A8B4] leading-relaxed">
                Mevcut farenizin çift tıklama (debounce) hatasını ve imleç hızını
                aşağıdaki yüzeyde test edin. Krono M1 optik anahtarları 25 ms altı
                istenmeyen sıçramaları tamamen engeller.
              </p>
            </div>

            {/* Interactive Pad */}
            <button
              type="button"
              data-testid="mouse-test-pad"
              onPointerMove={handlePadPointerMove}
              onClick={handlePadClick}
              className={`flex-1 min-h-[210px] rounded-xl border border-dashed transition-all duration-150 flex flex-col items-center justify-center p-6 text-center cursor-crosshair focus-visible:outline-2 focus-visible:outline-[#EF233C] ${
                flashPulse
                  ? 'border-[#EF233C] bg-[#EF233C]/18 shadow-[inset_0_0_40px_rgba(239,35,60,0.3)]'
                  : 'border-white/20 bg-[#0A0B0F] hover:border-[#EF233C]/70 hover:bg-[#12141B]'
              }`}
            >
              <span className="font-display text-base font-semibold text-white">
                Test için bu alana tıklayın ve imleci gezdirin
              </span>
              <span className="text-xs text-[#9CA3AF] mt-1">
                Her tıklama aralığı milisaniye hassasiyetinde ölçülür
              </span>
            </button>

            {/* Telemetry Readout Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
              <div>
                <span className="block text-[11px] text-[#8D929B]">Toplam Tık</span>
                <span
                  data-testid="tester-click-count"
                  className="font-mono text-lg font-semibold text-white tabular-nums"
                >
                  {clickCount}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#8D929B]">Son Aralık</span>
                <span className="font-mono text-lg font-semibold text-white tabular-nums">
                  {lastIntervalMs !== null ? `${lastIntervalMs} ms` : '—'}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#8D929B]">Tepe Hız</span>
                <span className="font-mono text-lg font-semibold text-[#EF233C] tabular-nums">
                  {peakSpeedPx > 0 ? `${peakSpeedPx} px/s` : '—'}
                </span>
              </div>
            </div>

            <div className="text-xs text-[#A3A8B4] pt-1">
              {doubleBounceDetected
                ? 'Uyarı: Mevcut farenizde 25 ms altında çift tıklama sıçraması algılandı.'
                : 'Durum: İstenmeyen çift tıklama sıçraması tespit edilmedi.'}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
