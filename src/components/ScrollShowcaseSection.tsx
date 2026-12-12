import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  DESK_EDITORIAL_IMAGE,
  ENGINEERING_EXPLODED_IMAGE,
  FINISH_OPTIONS,
} from '../data/mouseCatalog';

interface ScrollStage {
  index: string;
  kicker: string;
  title: string;
  description: string;
  statValue: string;
  statLabel: string;
  image: string;
  imageAlt: string;
}

const SCROLL_STAGES: ScrollStage[] = [
  {
    index: '01',
    kicker: 'Magnezyum Kafes',
    title: '44 gramda sıfır esneme',
    description:
      'Deliksiz veya mikro-balpeteği yapılı CNC magnezyum alaşım şasi, en sert bilek darbelerinde bile gıcırdamadan tek parça tepki verir.',
    statValue: '44.0 g',
    statLabel: 'Merkezlenmiş Kütle',
    image: FINISH_OPTIONS[0].image,
    imageAlt: 'Krono M1 Karbon Kırmızı magnezyum şasi detayı',
  },
  {
    index: '02',
    kicker: '8000 Hz Çift Çekirdek',
    title: 'Ekranınızdan daha hızlı sinyal',
    description:
      'Her 0.125 milisaniyede bir konum paketi gönderen harici 8K alıcı, 360–540 Hz espor monitörleriyle birebir kare senkronizasyonu kurar.',
    statValue: '0.125 ms',
    statLabel: 'Kablosuz İletim Aralığı',
    image: ENGINEERING_EXPLODED_IMAGE,
    imageAlt: 'Krono M1 patlatılmış iç PCB ve sensör katmanları',
  },
  {
    index: '03',
    kicker: 'PAW3950 Optik Kilit',
    title: '750 IPS hızda piksel kilidi',
    description:
      'Cam mousepad üzerinde dahi takip kaybetmeyen özel kalibreli PAW3950 sensör ve %100 saf PTFE ayaklar ile mutlak nişan kararlılığı.',
    statValue: '30.000 DPI',
    statLabel: 'Cam Yüzey Destekli Takip',
    image: DESK_EDITORIAL_IMAGE,
    imageAlt: 'Krono M1 espor masaüstü kurulumu ve kırmızı arka aydınlatma',
  },
];

export function ScrollShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failedImg, setFailedImg] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Sticky visual transforms (Apple-style scale, subtle rotation & parallax)
  const frameScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.03, 0.99]);
  const frameRotate = useTransform(smoothProgress, [0, 0.5, 1], [-1.2, 0, 1.2]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.22, 0.45, 0.28]);

  // Image crossfade opacities
  const img1Opacity = useTransform(smoothProgress, [0, 0.28, 0.4], [1, 1, 0]);
  const img2Opacity = useTransform(smoothProgress, [0.25, 0.4, 0.65, 0.78], [0, 1, 1, 0]);
  const img3Opacity = useTransform(smoothProgress, [0.64, 0.78, 1], [0, 1, 1]);

  // Narrative beat opacities & Y translations
  const beat1Opacity = useTransform(smoothProgress, [0, 0.26, 0.38], [1, 1, 0.25]);
  const beat2Opacity = useTransform(smoothProgress, [0.24, 0.38, 0.62, 0.76], [0.25, 1, 1, 0.25]);
  const beat3Opacity = useTransform(smoothProgress, [0.62, 0.76, 1], [0.25, 1, 1]);

  const beat1Y = useTransform(smoothProgress, [0, 0.38], [0, -10]);
  const beat2Y = useTransform(smoothProgress, [0.24, 0.45, 0.76], [14, 0, -10]);
  const beat3Y = useTransform(smoothProgress, [0.62, 0.8], [14, 0]);

  const progressBarScaleY = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  const beatTransforms = [
    { opacity: beat1Opacity, y: beat1Y },
    { opacity: beat2Opacity, y: beat2Y },
    { opacity: beat3Opacity, y: beat3Y },
  ];

  const imgOpacities = [img1Opacity, img2Opacity, img3Opacity];

  const jumpToStage = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * (idx * 0.48);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      id="hikaye"
      ref={containerRef}
      className="relative bg-[#070709] border-t border-white/10"
    >
      {/* Desktop: Sticky Scrollytelling Choreography */}
      <div className="hidden lg:block h-[220vh] relative">
        <div className="sticky top-16 h-[calc(100vh-4rem)] flex items-center overflow-hidden">
          <div className="max-w-[1200px] w-full mx-auto px-6 grid grid-cols-12 gap-12 items-center">
            {/* Left: Progressive Narrative Beats + Vertical Crimson Progress Rail */}
            <div className="col-span-5 relative pl-6 space-y-8">
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/10 rounded-full overflow-hidden"
              >
                <motion.div
                  style={{ scaleY: progressBarScaleY }}
                  className="w-full h-full bg-[#EF233C] origin-top"
                />
              </div>

              {SCROLL_STAGES.map((stage, idx) => (
                <motion.button
                  key={stage.index}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  style={{
                    opacity: beatTransforms[idx].opacity,
                    y: beatTransforms[idx].y,
                  }}
                  className="block w-full text-left space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF233C] rounded-lg p-2 -ml-2 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#EF233C] font-semibold">{stage.index}</span>
                    <span className="text-[#9CA3AF]">{stage.kicker}</span>
                    <span className="ml-auto text-white font-semibold tabular-nums">
                      {stage.statValue}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-[#A3A8B4] leading-relaxed">
                    {stage.description}
                  </p>
                </motion.button>
              ))}
            </div>

            {/* Right: Pinned Transforming Visual Stage */}
            <div className="col-span-7 relative flex items-center justify-center">
              <motion.div
                aria-hidden="true"
                style={{ opacity: glowOpacity }}
                className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(239,35,60,0.45),transparent_70%)] blur-2xl"
              />

              <motion.div
                style={{
                  scale: frameScale,
                  rotate: frameRotate,
                }}
                className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#0D0F14] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              >
                {SCROLL_STAGES.map((stage, idx) => (
                  <motion.div
                    key={stage.index}
                    style={{ opacity: imgOpacities[idx] }}
                    className="absolute inset-0"
                  >
                    {!failedImg[stage.index] ? (
                      <img
                        src={stage.image}
                        alt={stage.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImg((prev) => ({ ...prev, [stage.index]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#12141B] text-white font-display text-xl">
                        {stage.title}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"
                    />
                    <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
                      <div>
                        <span className="font-mono text-xs text-[#EF233C]">
                          {stage.index} · {stage.kicker}
                        </span>
                        <p className="font-display text-lg font-bold">{stage.title}</p>
                      </div>
                      <div className="text-right">
                        <span className="block font-mono text-xl font-bold tabular-nums">
                          {stage.statValue}
                        </span>
                        <span className="text-xs text-[#C5C9D3]">{stage.statLabel}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Smooth Scroll-Triggered Reveal Cards */}
      <div className="lg:hidden py-14 px-4 sm:px-6 space-y-10 max-w-[760px] mx-auto">
        {SCROLL_STAGES.map((stage) => (
          <motion.article
            key={stage.index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl overflow-hidden border border-white/12 bg-[#0F1117]"
          >
            <div className="aspect-[16/10] bg-[#0B0C10] overflow-hidden">
              {!failedImg[stage.index] ? (
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImg((prev) => ({ ...prev, [stage.index]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white font-display">
                  {stage.title}
                </div>
              )}
            </div>
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#EF233C]">
                  {stage.index} · {stage.kicker}
                </span>
                <span className="text-white font-semibold tabular-nums">
                  {stage.statValue}
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                {stage.title}
              </h2>
              <p className="text-sm text-[#A3A8B4] leading-relaxed">
                {stage.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
