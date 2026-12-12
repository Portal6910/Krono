export type FinishId = 'obsidian' | 'titanium' | 'copper';
export type EditionId = 'standard' | 'pro8k' | 'studio';
export type GripStyle = 'claw' | 'palm' | 'fingertip';
export type PollingRateHz = 1000 | 2000 | 4000 | 8000;

export interface FinishOption {
  id: FinishId;
  name: string;
  surfaceNote: string;
  swatchHex: string;
  accentHex: string;
  image: string;
  imageAlt: string;
}

export interface EngineeringLayer {
  id: string;
  index: string;
  title: string;
  componentName: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  hotspotPosition: { x: number; y: number };
}

export interface MouseEdition {
  id: EditionId;
  name: string;
  subtitle: string;
  priceTry: number;
  weightGrams: number;
  maxPollingHz: number;
  sensor: string;
  switchType: string;
  batteryHours: string;
  receiverIncluded: string;
  coating: string;
}

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'obsidian',
    name: 'Karbon Kırmızı',
    surfaceNote: 'Karbon siyah gövde, kızıl optik tekerlek ve yan şerit aydınlatma',
    swatchHex: '#15161A',
    accentHex: '#EF233C',
    image: '/src/assets/images/gamer_hero_crimson_mouse_1797083046279.jpg',
    imageAlt: 'Krono M1 Karbon Kırmızı oyuncu mouse karanlık stüdyo çekimi',
  },
  {
    id: 'titanium',
    name: 'Kızıl Alaşım',
    surfaceNote: 'Mat kan kırmızısı magnezyum kabuk ve dokulu karbon yan paneller',
    swatchHex: '#C81E32',
    accentHex: '#EF233C',
    image: '/src/assets/images/gamer_finish_bloodred_1797083047171.jpg',
    imageAlt: 'Krono M1 Kızıl Alaşım oyuncu mouse stüdyo çekimi',
  },
  {
    id: 'copper',
    name: 'Gölge Bakır',
    surfaceNote: 'Fırçalanmış bakır alaşımlı tetik panelleri ve grafit iskelet',
    swatchHex: '#9C5B3C',
    accentHex: '#D97757',
    image: '/src/assets/images/mouse_finish_copper_1797082646982.jpg',
    imageAlt: 'Krono M1 Gölge Bakır oyuncu mouse stüdyo çekimi',
  },
];

export const ENGINEERING_EXPLODED_IMAGE =
  '/src/assets/images/mouse_exploded_engineering_1797082646733.jpg';

export const DESK_EDITORIAL_IMAGE =
  '/src/assets/images/gamer_setup_crimson_1797083045653.jpg';

export const HERO_METRICS = [
  { value: '44 g', label: 'Magnezyum Gövde', detail: 'Deliksiz CNC monokok şasi' },
  { value: '30.000 DPI', label: 'PAW3950 Sensör', detail: '750 IPS optik takip hassasiyeti' },
  { value: '8000 Hz', label: 'Kablosuz Yoklama', detail: '0.125 ms paket iletim süresi' },
  { value: '95 Saat', label: 'Kesintisiz Pil', detail: '1000 Hz modunda tek şarjla' },
];

export const ENGINEERING_LAYERS: EngineeringLayer[] = [
  {
    id: 'shell',
    index: '01',
    title: '01. Magnezyum Unibody Gövde',
    componentName: '0.7 mm CNC Magnezyum Alaşım İskelet',
    summary:
      'Geleneksel plastik gövdelerin aksine esneme ve gıcırdama yapmayan 0.7 mm et kalınlığına sahip magnezyum alaşımlı yapı, ağırlık merkezini tam avuç ortasında sabitler.',
    specs: [
      { label: 'Toplam Kütle', value: '44.0 g (±0.5 g)' },
      { label: 'Duvar Kalınlığı', value: '0.70 mm CNC' },
      { label: 'Boyutlar', value: '119 × 61 × 38 mm' },
    ],
    hotspotPosition: { x: 52, y: 18 },
  },
  {
    id: 'switches',
    index: '02',
    title: '02. Optik Tetik Anahtarları',
    componentName: 'Omron Optik Mikro Anahtar + Alüminyum Tekerlek',
    summary:
      'Mekanik kontak sıçramasını ortadan kaldıran kızılötesi ışık bariyerli tetikler, 0.2 ms sinyal tepkisiyle çift tıklama hatasını kalıcı olarak sıfırlar.',
    specs: [
      { label: 'Tepki Süresi', value: '0.20 ms' },
      { label: 'Ömür Derecesi', value: '90 Milyon Tıklama' },
      { label: 'Kodlayıcı', value: 'TTC Gold Toz Korumalı' },
    ],
    hotspotPosition: { x: 40, y: 46 },
  },
  {
    id: 'sensor',
    index: '03',
    title: '03. PAW3950 Pro Optik Sensör',
    componentName: 'Cam Yüzey Destekli Özel Kalibrasyonlu Sensör',
    summary:
      'Yüksek hızlı ani dönüşlerde dahi piksel atlamayan PAW3950 sensör, 1 mm ile 2 mm arasında ayarlanabilen kalkış mesafesiyle cam mousepadlerde bile tam kararlılık sunar.',
    specs: [
      { label: 'Çözünürlük', value: '50 – 30.000 DPI' },
      { label: 'Maks. Hız / İvme', value: '750 IPS / 50G' },
      { label: 'Kalkış Mesafesi', value: '0.7 / 1.0 / 2.0 mm' },
    ],
    hotspotPosition: { x: 50, y: 55 },
  },
  {
    id: 'skates',
    index: '04',
    title: '04. 8K Alıcı ve Saf PTFE Taban',
    componentName: 'Nordic 52840 MCU + %100 İşlenmemiş PTFE',
    summary:
      'Kutu içeriğine dahil harici 8000 Hz masaüstü alıcısı sinyali doğrudan fareye odaklar. Yuvarlatılmış kenarlı saf PTFE ayaklar sürtünme katsayısını minimuma indirir.',
    specs: [
      { label: 'Kablosuz Aralık', value: '0.125 ms (8K Hz)' },
      { label: 'Taban Malzemesi', value: '%100 Virgin PTFE (0.8 mm)' },
      { label: 'Şarj Bağlantısı', value: 'USB-C Örgü Kablo (1.8 m)' },
    ],
    hotspotPosition: { x: 48, y: 84 },
  },
];

export const MOUSE_EDITIONS: MouseEdition[] = [
  {
    id: 'standard',
    name: 'Krono M1 Standart',
    subtitle: 'Günlük yüksek hassasiyet ve 1K kablosuz denge',
    priceTry: 3490,
    weightGrams: 46,
    maxPollingHz: 1000,
    sensor: 'PAW3395 (26.000 DPI)',
    switchType: 'Kailh GM 8.0 Mekanik',
    batteryHours: '110 Saat (1000 Hz)',
    receiverIncluded: 'USB-C Kompakt 1K Alıcı',
    coating: 'Mat Polimer-Magnezyum Kompozit',
  },
  {
    id: 'pro8k',
    name: 'Krono M1 Pro 8K',
    subtitle: 'Turnuva sınıfı 8000 Hz kablosuz performans',
    priceTry: 4290,
    weightGrams: 44,
    maxPollingHz: 8000,
    sensor: 'PAW3950 (30.000 DPI)',
    switchType: 'Omron Optik (0.2 ms)',
    batteryHours: '95 Saat (1K) · 26 Saat (8K)',
    receiverIncluded: 'Masaüstü 8K Şarj ve Alıcı İstasyonu',
    coating: 'Mikro-Dokulu Saf Magnezyum',
  },
  {
    id: 'studio',
    name: 'Krono M1 Stüdyo',
    subtitle: 'Sessiz anahtarlar ve CAD / tasarım iş akışları',
    priceTry: 4590,
    weightGrams: 45,
    maxPollingHz: 4000,
    sensor: 'PAW3950 (30.000 DPI)',
    switchType: 'Huano Sessiz Optik',
    batteryHours: '105 Saat (1K) · 42 Saat (4K)',
    receiverIncluded: 'Çift Cihaz Bluetooth + 4K Alıcı',
    coating: 'Seramik Dokulu Anodize Magnezyum',
  },
];
