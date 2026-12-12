import type { GripStyle, PollingRateHz } from '../data/mouseCatalog';

export interface PollingMetrics {
  hz: PollingRateHz;
  intervalMs: number;
  packetsPerSecond: number;
  estimatedBatteryHours: number;
  recommendedDisplayHz: string;
}

export interface GripFitEvaluation {
  scoreLabel: 'Mükemmel Uyum' | 'İyi Uyum' | 'Sınırlı Uyum';
  isIdeal: boolean;
  summary: string;
  contactZone: string;
  recommendedEditionId: 'pro8k' | 'studio' | 'standard';
}

export interface CartItem {
  editionId: 'standard' | 'pro8k' | 'studio';
  editionName: string;
  finishId: 'obsidian' | 'titanium' | 'copper';
  finishName: string;
  unitPriceTry: number;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotalTry: number;
  shippingTry: number;
  freeShippingQualified: boolean;
  remainingForFreeShippingTry: number;
  totalTry: number;
}

export interface OrderFormInput {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'card' | 'cod';
}

export type OrderFormErrors = Partial<Record<keyof OrderFormInput, string>>;

const FREE_SHIPPING_THRESHOLD_TRY = 3000;
const STANDARD_SHIPPING_TRY = 149;

export function calculatePollingMetrics(hz: PollingRateHz): PollingMetrics {
  const intervalMs = Number((1000 / hz).toFixed(3));
  const batteryByRate: Record<PollingRateHz, number> = {
    1000: 95,
    2000: 62,
    4000: 38,
    8000: 26,
  };
  const displayByRate: Record<PollingRateHz, string> = {
    1000: '60 – 144 Hz Monitörler',
    2000: '144 – 240 Hz Monitörler',
    4000: '240 – 360 Hz Monitörler',
    8000: '360 – 540 Hz Espor Panelleri',
  };

  return {
    hz,
    intervalMs,
    packetsPerSecond: hz,
    estimatedBatteryHours: batteryByRate[hz],
    recommendedDisplayHz: displayByRate[hz],
  };
}

export function evaluateGripFit(
  grip: GripStyle,
  handLengthCm: number
): GripFitEvaluation {
  const clamped = Math.min(22, Math.max(15, handLengthCm));

  if (grip === 'claw') {
    if (clamped >= 17 && clamped <= 20.5) {
      return {
        scoreLabel: 'Mükemmel Uyum',
        isIdeal: true,
        summary:
          'Krono M1’in orta-arka kambur geometrisi avuç kökünü tam desteklerken tetik parmaklarına keskin açı bırakır.',
        contactZone: 'Arka avuç kökü ve yan başparmak kavisi',
        recommendedEditionId: 'pro8k',
      };
    }
    return {
      scoreLabel: 'İyi Uyum',
      isIdeal: false,
      summary:
        clamped < 17
          ? 'Küçük ellerde pençe tutuşu hafifçe rahat avuç içi (relaxed claw) formuna yaklaşır.'
          : '20.5 cm üzeri ellerde agresif pençe tutuşunda parmak uçları ön kenara yaklaşır.',
      contactZone: 'Orta sırt destek bölgesi',
      recommendedEditionId: 'pro8k',
    };
  }

  if (grip === 'fingertip') {
    if (clamped >= 17.5 && clamped <= 21.5) {
      return {
        scoreLabel: 'Mükemmel Uyum',
        isIdeal: true,
        summary:
          '44 gram hafiflik ve daraltılmış bel profili, bileği yormadan parmak uçlarıyla mikro düzeltme yapmayı kolaylaştırır.',
        contactZone: 'Yalnızca parmak uçları (avuç teması serbest)',
        recommendedEditionId: 'pro8k',
      };
    }
    return {
      scoreLabel: 'İyi Uyum',
      isIdeal: false,
      summary:
        '17.5 cm altındaki ellerde parmak ucu tutuşu doğal olarak hafif pençe tutuşuna kayabilir.',
      contactZone: 'Başparmak ve yüzük parmağı yan yüzeyi',
      recommendedEditionId: 'standard',
    };
  }

  // palm grip
  if (clamped >= 15.5 && clamped <= 18.5) {
    return {
      scoreLabel: 'Mükemmel Uyum',
      isIdeal: true,
      summary:
        '119 mm gövde uzunluğu, küçük ve orta boy ellerde tam avuç içi teması için doğal bir yatak oluşturur.',
      contactZone: 'Tam avuç içi ve uzatılmış tuş kanalları',
      recommendedEditionId: 'studio',
    };
  }

  return {
    scoreLabel: 'Sınırlı Uyum',
    isIdeal: false,
    summary:
      '18.5 cm üzerindeki ellerde tam avuç içi tutuşu için gövde kompakt kalabilir; gevşek pençe tutuşu önerilir.',
    contactZone: 'Orta avuç içi (parmak uçları ön kenarda)',
    recommendedEditionId: 'studio',
  };
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotalTry = items.reduce(
    (sum, item) => sum + Math.max(0, item.unitPriceTry) * Math.max(0, item.quantity),
    0
  );
  const freeShippingQualified =
    subtotalTry === 0 || subtotalTry >= FREE_SHIPPING_THRESHOLD_TRY;
  const shippingTry =
    subtotalTry === 0 || freeShippingQualified ? 0 : STANDARD_SHIPPING_TRY;
  const remainingForFreeShippingTry =
    subtotalTry >= FREE_SHIPPING_THRESHOLD_TRY
      ? 0
      : FREE_SHIPPING_THRESHOLD_TRY - subtotalTry;

  return {
    itemCount,
    subtotalTry,
    shippingTry,
    freeShippingQualified,
    remainingForFreeShippingTry,
    totalTry: subtotalTry + shippingTry,
  };
}

export function validateOrderForm(input: OrderFormInput): OrderFormErrors {
  const errors: OrderFormErrors = {};

  const trimmedName = input.fullName.trim();
  if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
    errors.fullName = 'Lütfen adınızı ve soyadınızı eksiksiz girin.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = '10 haneli telefon numaranızı girin (örn. 532 000 00 00).';
  }

  if (input.city.trim().length < 2) {
    errors.city = 'Lütfen teslimat ilini belirtin.';
  }

  if (input.address.trim().length < 10) {
    errors.address = 'Mahalle, sokak ve kapı numarasını içeren açık adres girin.';
  }

  return errors;
}

export function formatTry(amount: number): string {
  return `₺${new Intl.NumberFormat('tr-TR').format(amount)}`;
}
