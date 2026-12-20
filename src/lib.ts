import type { Car, RankedCar, ScoreKey } from './data';
import { RANKED_CARS, SCORE_LABELS, SCORE_WEIGHTS } from './data';
import { UPGRADE_LABELS, versionsFor } from './versions';

export const cop = (value: number): string =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

export const copCompact = (value: number, decimals = 2): string => {
  const millions = value / 1_000_000;
  return `$${new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(millions)} M`;
};

export const num = (value: number, decimals = 0): string =>
  new Intl.NumberFormat('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: decimals }).format(value);

export const pct = (value: number, decimals = 1): string =>
  `${new Intl.NumberFormat('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: decimals }).format(value)}%`;

export const slugToId = (s: string): string => s;

export function scoreBreakdown(car: Car): { key: ScoreKey; label: string; value: number; weight: number }[] {
  return (Object.keys(SCORE_WEIGHTS) as ScoreKey[]).map((key) => ({
    key,
    label: SCORE_LABELS[key],
    value: car.scores[key],
    weight: SCORE_WEIGHTS[key],
  }));
}

/* ------------------------------------------------------------------ */
/*  Financiación                                                       */
/* ------------------------------------------------------------------ */

export interface FinanceOptions {
  downPct: number;
  term: number;
  monthlyRatePct: number;
  residualPct: number;
  includeInsurance: boolean;
  insurancePct: number;
}

export interface FinanceResult {
  price: number;
  downPayment: number;
  loan: number;
  balloon: number;
  amortized: number;
  monthlyRate: number;
  ea: number;
  payment: number;
  balloonFinal: number;
  insuranceMonthly: number;
  totalMonthly: number;
  interest: number;
  totalPaid: number;
  totalFinancedCost: number;
  suggestedIncome15: number;
  suggestedIncome20: number;
  segments: { key: string; label: string; value: number; color: string }[];
}

export function computeFinance(price: number, options: FinanceOptions): FinanceResult {
  const { downPct, term, monthlyRatePct, residualPct, includeInsurance, insurancePct } = options;
  const downPayment = price * (downPct / 100);
  const loan = price - downPayment;
  const balloonRaw = loan * (residualPct / 100);
  const balloon = Math.min(Math.max(balloonRaw, 0), loan);
  const amortized = loan - balloon;
  const r = monthlyRatePct / 100;
  const n = Math.max(1, term);
  const payment = r === 0 ? amortized / n : (amortized * r) / (1 - Math.pow(1 + r, -n));
  const interest = payment * n - amortized;
  const insuranceMonthly = includeInsurance ? (price * (insurancePct / 100)) / 12 : 0;
  const totalMonthly = payment + insuranceMonthly;
  const totalPaid = downPayment + payment * n + balloon + insuranceMonthly * n;
  const ea = (Math.pow(1 + r, 12) - 1) * 100;
  const segments = [
    { key: 'down', label: 'Cuota inicial', value: downPayment, color: 'var(--signal)' },
    { key: 'capital', label: 'Capital amortizado', value: amortized, color: 'var(--blue)' },
    { key: 'interest', label: 'Intereses', value: interest, color: 'var(--coral)' },
    ...(insuranceMonthly > 0
      ? [{ key: 'insurance', label: 'Seguros estimados', value: insuranceMonthly * n, color: 'var(--moss)' }]
      : []),
    ...(balloon > 0 ? [{ key: 'balloon', label: 'Cuota final (residual)', value: balloon, color: 'var(--sky)' }] : []),
  ];
  return {
    price,
    downPayment,
    loan,
    balloon,
    amortized,
    monthlyRate: r,
    ea,
    payment,
    balloonFinal: balloon,
    insuranceMonthly,
    totalMonthly,
    interest,
    totalPaid,
    totalFinancedCost: totalPaid - price,
    suggestedIncome15: totalMonthly / 0.15,
    suggestedIncome20: totalMonthly / 0.2,
    segments,
  };
}

export function scenarioTable(price: number, options: FinanceOptions, terms: number[]): { term: number; payment: number; interest: number; total: number }[] {
  return terms.map((term) => {
    const res = computeFinance(price, { ...options, term });
    return { term, payment: res.totalMonthly, interest: res.interest, total: res.totalPaid };
  });
}

/* ------------------------------------------------------------------ */
/*  Costo total de propiedad (uso, sin depreciación)                  */
/* ------------------------------------------------------------------ */

export interface TcoOptions {
  kmYear: number;
  years: number;
  gasPrice: number;
  electricityPrice: number;
  insurancePct: number;
  rtmCost?: number;
}

export interface TcoResult {
  carId: string;
  energyYear: number;
  energyPeriod: number;
  insuranceYear: number;
  maintYear: number;
  soatYear: number;
  taxYear: number;
  rtmPeriod: number;
  annualBase: number;
  totalPeriod: number;
  monthly: number;
  costPerKm: number;
  energyDetail: string;
  segments: { label: string; value: number; color: string }[];
}

const RTM_COST = 340_000;
const GAL_LITERS = 3.78541;
// Proyección conservadora del avalúo comercial como porcentaje del precio de lista.
// Año 1: 90%, y luego cae ~8–10% anual. Sirve para estimar impuesto y seguro.
export const VALUE_FACTORS = [0.9, 0.82, 0.75, 0.69, 0.64, 0.59, 0.55, 0.52];

export function projectedValueYear(car: Car, year: number): number {
  const factor = VALUE_FACTORS[Math.min(Math.max(year - 1, 0), VALUE_FACTORS.length - 1)];
  return car.listPrice * factor;
}

export function firstYearTax(car: Car): number {
  return projectedValueYear(car, 1) * (car.taxRatePct / 100);
}

export function computeTco(car: Car, options: TcoOptions): TcoResult {
  const { kmYear, years, gasPrice, electricityPrice, insurancePct } = options;
  const isEv = car.fuel === 'electrico';
  let energyYear: number;
  let energyDetail: string;
  if (isEv) {
    const kwh = kmYear * (car.consumption / 100) * 1.1; // 10% de pérdidas de carga
    energyYear = kwh * electricityPrice;
    energyDetail = `${num(kwh)} kWh/año (incluye 10% de pérdidas)`;
  } else {
    const liters = kmYear / car.consumption;
    const gallons = liters / GAL_LITERS;
    energyYear = gallons * gasPrice;
    energyDetail = `${num(gallons)} gal/año ≈ ${num(liters)} L`;
  }
  const energyPeriod = energyYear * years;
  const insurancePeriod = Array.from({ length: years }, (_, i) => projectedValueYear(car, i + 1) * (insurancePct / 100)).reduce((a, b) => a + b, 0);
  const taxPeriod = Array.from({ length: years }, (_, i) => projectedValueYear(car, i + 1) * (car.taxRatePct / 100)).reduce((a, b) => a + b, 0);
  const insuranceYear = projectedValueYear(car, 1) * (insurancePct / 100);
  const taxYear = projectedValueYear(car, 1) * (car.taxRatePct / 100);
  const maintPeriod = car.maintAnnual * years;
  const soatPeriod = car.soat * years;
  const annualBase = energyYear + insuranceYear + car.maintAnnual + car.soat;
  const rtmPeriod = years >= 5 ? (years - 4) * (options.rtmCost ?? RTM_COST) : 0;
  const totalPeriod = energyPeriod + insurancePeriod + taxPeriod + maintPeriod + soatPeriod + rtmPeriod;
  const monthly = totalPeriod / (years * 12);
  const costPerKm = totalPeriod / (kmYear * years);
  return {
    carId: car.id,
    energyYear,
    energyPeriod,
    insuranceYear,
    maintYear: car.maintAnnual,
    soatYear: car.soat,
    taxYear,
    rtmPeriod,
    annualBase: annualBase + taxYear,
    totalPeriod,
    monthly,
    costPerKm,
    energyDetail,
    segments: [
      { label: 'Energía', value: energyPeriod, color: 'var(--blue)' },
      { label: 'Seguro todo riesgo', value: insurancePeriod, color: 'var(--moss)' },
      { label: 'Impuesto vehicular', value: taxPeriod, color: 'var(--signal)' },
      { label: 'SOAT', value: soatPeriod, color: 'var(--coral)' },
      { label: 'Mantenimiento', value: maintPeriod, color: 'var(--plum)' },
      ...(rtmPeriod > 0 ? [{ label: 'Revisión técnico-mecánica', value: rtmPeriod, color: 'var(--sky)' }] : []),
    ],
  };
}

export interface City {
  name: string;
  gas: number;
}

export const CITIES: City[] = [
  { name: 'Bogotá', gas: 16_377 },
  { name: 'Medellín', gas: 16_297 },
  { name: 'Cali', gas: 16_386 },
  { name: 'Barranquilla', gas: 16_010 },
  { name: 'Bucaramanga', gas: 16_135 },
  { name: 'Cartagena', gas: 15_967 },
  { name: 'Pereira', gas: 16_322 },
  { name: 'Villavicencio', gas: 16_477 },
  { name: 'Pasto', gas: 13_966 },
  { name: 'Cúcuta', gas: 14_328 },
];

/* ------------------------------------------------------------------ */
/*  Asistente de compra                                                */
/* ------------------------------------------------------------------ */

export type QuizUsage = 'ciudad' | 'familia' | 'carretera' | 'destapado';
export type QuizPriority = 'valor' | 'seguridad' | 'eficiencia' | 'tecnologia' | 'espacio';
export type QuizCharging = 'casa' | 'publica' | 'no' | 'unsure';
export type QuizHold = 'corto' | 'medio' | 'largo';

export interface QuizAnswers {
  budget: number;
  usage: QuizUsage;
  priority: QuizPriority;
  charging: QuizCharging;
  hold: QuizHold;
}

export interface Recommendation {
  car: RankedCar;
  match: number;
  reasons: string[];
  caveats: string[];
  overBudget: number;
}

function addReason(list: string[], text: string) {
  if (text && !list.includes(text) && list.length < 3) list.push(text);
}

function addCaveat(list: string[], text: string) {
  if (text && !list.includes(text) && list.length < 2) list.push(text);
}

export function recommendCars(answers: QuizAnswers, cars: RankedCar[] = RANKED_CARS): { picks: Recommendation[]; withinBudget: number } {
  const scored = cars.map((car) => {
    const s = car.scores;
    let match = 42 + (car.index - 78) * 2.2;
    const isEv = car.fuel === 'electrico';
    const isHybrid = car.fuel === 'hibrido';
    const isMhev = car.fuel === 'mhev';
    const isGas = car.fuel === 'gasolina';

    // Prioridad declarada
    if (answers.priority === 'valor') match += (s.valor - 8) * 8;
    if (answers.priority === 'seguridad') match += (s.seguridad - 8.5) * 10;
    if (answers.priority === 'eficiencia') {
      match += (s.eficiencia - 8) * 8;
      if (isEv || isHybrid) match += 6;
    }
    if (answers.priority === 'tecnologia') {
      match += (s.tecnologia - 8) * 8;
      const adas = car.adas.toLowerCase();
      if (adas.includes('acc') || adas.includes('aeb')) match += 3;
    }
    if (answers.priority === 'espacio') {
      match += (s.practicidad - 7.6) * 8;
      if (car.trunkL >= 450) match += 3;
    }

    // Uso principal
    if (answers.usage === 'ciudad') {
      if (car.body === 'hatch') match += 4;
      if (car.lengthMm <= 4400) match += 5;
      if (s.eficiencia >= 8.8) match += 4;
    }
    if (answers.usage === 'familia') {
      if (car.trunkL >= 450) match += 8;
      if (car.trunkL < 320) match -= 8;
      if (car.airbags >= 7) match += 3;
      if (car.lengthMm >= 4300 && car.lengthMm <= 4750) match += 3;
      if (s.seguridad >= 8.5) match += 4;
    }
    if (answers.usage === 'carretera') {
      if (car.powerHp >= 150) match += 4;
      if (isHybrid || isEv) match += 3;
      if (car.trunkL >= 450) match += 3;
      if (s.seguridad >= 8.5) match += 2;
    }
    if (answers.usage === 'destapado') {
      const clearance = car.clearanceMm ?? 0;
      if (clearance >= 200) match += 10;
      else if (clearance >= 190) match += 7;
      else if (clearance < 170) match -= 12;
      if (car.body === 'suv') {
        match += 4;
        if (clearance < 185) match -= 4;
      } else {
        match -= 6;
      }
      if (s.practicidad >= 8.5) match += 4;
      if (!isEv) match += 2;
      if (car.id === 'renault-duster') match += 10;
    }

    // Carga
    if (answers.charging === 'casa') {
      if (isEv) match += 6;
      if (isHybrid) match += 3;
    } else if (answers.charging === 'publica') {
      if (isEv) match -= 14;
      if (isHybrid) match += 5;
    } else if (answers.charging === 'no') {
      if (isEv) match -= 28;
      if (isHybrid) match += 4;
      if (isMhev) match += 2;
    } else {
      if (isEv) match -= 10;
      if (isHybrid) match += 3;
    }

    // Tiempo de tenencia
    if (answers.hold === 'largo') {
      match += (s.confiabilidad - 8.5) * 6;
      if (/^(5|6|7|8) años/.test(car.warranty)) match += 2;
      if (isHybrid || isEv) match += 2;
    } else if (answers.hold === 'corto') {
      match += (s.valor - 8.5) * 4;
    }

    // Margen de presupuesto
    const headroom = answers.budget - car.price;
    if (headroom >= 8_000_000) match += 2;
    else if (headroom < 4_000_000) match -= 1;

    const overBudget = Math.max(0, car.price - answers.budget);
    if (overBudget > 0) match -= 22 + (overBudget / 1_000_000) * 4.5;

    match = Math.max(12, Math.min(99, Math.round(match)));

    // Razones
    const reasons: string[] = [];
    if (answers.priority === 'valor') addReason(reasons, `Valor por dinero ${num(s.valor, 1)}/10: mucho carro por lo que cuesta.`);
    if (answers.priority === 'seguridad') addReason(reasons, `Seguridad ${num(s.seguridad, 1)}/10 · ${car.safetyRating}.`);
    if (answers.priority === 'eficiencia') {
      addReason(
        reasons,
        isEv
          ? `Eficiencia ${num(s.eficiencia, 1)}/10: con enchufe en casa cuesta mucho menos por km.`
          : `Eficiencia ${num(s.eficiencia, 1)}/10: ${num(car.consumption, 1)} km/L de referencia.`,
      );
    }
    if (answers.priority === 'tecnologia') addReason(reasons, `Tecnología ${num(s.tecnologia, 1)}/10: pantalla, conectividad y asistencias a la orden.`);
    if (answers.priority === 'espacio') addReason(reasons, `Practicidad ${num(s.practicidad, 1)}/10 y baúl de ${num(car.trunkL)} L.`);

    if (answers.usage === 'ciudad') {
      if (car.lengthMm <= 4400) addReason(reasons, `Mide ${num(car.lengthMm / 1000, 2)} m: fácil de parquear y maniobrar en ciudad.`);
      if (isHybrid || isEv) addReason(reasons, 'En tráfico urbano es donde más se nota el ahorro de energía.');
    }
    if (answers.usage === 'familia') {
      if (car.trunkL >= 450 && car.airbags >= 7) addReason(reasons, `Baúl de ${num(car.trunkL)} L y ${car.airbags} airbags para la familia.`);
      else if (car.trunkL >= 450) addReason(reasons, `Baúl de ${num(car.trunkL)} L para coche, mercado o maletas.`);
    }
    if (answers.usage === 'carretera') {
      if (car.powerHp >= 150) addReason(reasons, `${car.powerLabel ?? `${car.powerHp} hp`}: reserva suficiente para carretera y adelantamientos.`);
      if (isHybrid || isEv) addReason(reasons, 'Puede recorrer trayectos largos con bajo costo de energía.');
    }
    if (answers.usage === 'destapado') {
      if ((car.clearanceMm ?? 0) >= 190) addReason(reasons, `Despeje de ${car.clearanceMm} mm para vías destapadas y huecos.`);
      if (car.id === 'renault-duster') addReason(reasons, 'La Iconic 4x4 por $4 M más es la única tracción integral del grupo.');
    }
    if (answers.charging === 'casa' && isEv) addReason(reasons, 'Con garaje y enchufe, el costo por kilómetro es imbatible.');
    if (answers.charging !== 'casa' && isHybrid) addReason(reasons, 'No depende de enchufe: se llena en cualquier estación.');
    if (answers.hold === 'largo') addReason(reasons, `Respaldo de ${car.warranty}.`);

    // Advertencias
    const caveats: string[] = [];
    if (overBudget > 0) addCaveat(caveats, `Se pasa de tu presupuesto por ${copCompact(overBudget)}.`);
    if (isEv && answers.charging !== 'casa') addCaveat(caveats, 'Sin garaje con enchufe, dependerás de electrolineras y la carga será más lenta y costosa.');
    if (isEv && car.rangeCycle === 'NEDC') addCaveat(caveats, 'Autonomía NEDC optimista: en uso real espera 260–310 km.');
    if (isEv && car.rangeCycle !== 'NEDC') addCaveat(caveats, `Autonomía homologada de ${car.rangeKm} km (${car.rangeCycle}); en carretera real será menor.`);
    if (car.trunkL < 350) addCaveat(caveats, `Baúl pequeño: ${car.trunkL} L.`);
    if (car.fuelNote?.toLowerCase().includes('extra')) addCaveat(caveats, 'Exige gasolina extra, más costosa que la corriente.');
    if (car.airbags <= 6 && answers.priority === 'seguridad') addCaveat(caveats, `Trae ${car.airbags} airbags: no es el líder en protección pasiva.`);
    if (/^(3|4) años/.test(car.warranty)) addCaveat(caveats, `Garantía de ${car.warranty}: menor que la de rivales con 7 u 8 años.`);
    if (answers.hold === 'largo' && car.scores.confiabilidad < 8) addCaveat(caveats, 'Marca con red de servicio y reventa menos consolidadas: ideal si planeas quedártelo menos tiempo.');
    if (car.safetyRatingTone === 'amber') addCaveat(caveats, `${car.safetyRating}: por debajo de los líderes de seguridad del grupo.`);
    if (answers.usage === 'destapado' && (car.clearanceMm ?? 0) < 185) addCaveat(caveats, 'Despeje limitado para trocha o vías rotas.');

    return { car, match, reasons: reasons.slice(0, 3), caveats: caveats.slice(0, 2), overBudget };
  });

  const within = scored.filter((r) => r.overBudget === 0).sort((a, b) => b.match - a.match || a.car.price - b.car.price);
  const over = scored.filter((r) => r.overBudget > 0).sort((a, b) => b.match - a.match || a.car.price - b.car.price);
  const picks = [...within.slice(0, 3)];
  if (picks.length < 3) picks.push(...over.slice(0, 3 - picks.length));
  return { picks, withinBudget: within.length };
}

/* ------------------------------------------------------------------ */
/*  CSV                                                                */
/* ------------------------------------------------------------------ */

const csvCell = (value: string | number): string => {
  const text = String(value ?? '').replace(/"/g, '""');
  return `"${text}"`;
};

export function buildCsv(cars: RankedCar[] = RANKED_CARS): string {
  const headers = [
    'Ranking',
    'Indice_Ruta',
    'Marca',
    'Modelo',
    'Version',
    'Anio',
    'Precio_efectivo_COP',
    'Precio_lista_COP',
    'Carroceria',
    'Combustible',
    'Motor',
    'Potencia_hp',
    'Torque_Nm',
    'Transmision',
    'Traccion',
    'Consumo',
    'Unidad_consumo',
    'Baul_L',
    'Airbags',
    'Seguridad',
    'Garantia',
    'Mantenimiento',
    'SOAT_anual_COP',
    'Tarifa_impuesto',
    'Imagen_credito',
  ];
  const rows = cars.map((c) =>
    [
      c.rank,
      c.index,
      c.brand,
      c.model,
      c.version,
      c.year,
      c.price,
      c.listPrice,
      c.body,
      c.fuelLabel,
      c.engine,
      c.powerHp,
      c.torqueNm,
      c.transmission,
      c.traction,
      c.consumption,
      c.consumptionUnit,
      c.trunkL,
      c.airbags,
      c.safetyRating,
      c.warranty,
      c.maintenance,
      c.soat,
      c.taxRatePct,
      c.imageCredit,
    ]
      .map(csvCell)
      .join(','),
  );
  return '\uFEFF' + [headers.map(csvCell).join(','), ...rows].join('\n');
}

export function downloadCsv(): void {
  const blob = new Blob([buildCsv()], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'rango-70-120-catalogo.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildVersionsCsv(): string {
  const headers = [
    'Marca',
    'Modelo',
    'Version',
    'Es_referencia_catalogo',
    'Precio_lista_COP',
    'Salto_vs_version_anterior_COP',
    'Cuota_estimada_20pct_60m_1_42MV_COP',
    'Que_agrega_vs_anterior',
    'Veredicto_subir',
    'Lectura_editorial',
    'Nota_precio',
  ];
  const rows: string[] = [];
  for (const car of RANKED_CARS) {
    const versions = versionsFor(car);
    versions.forEach((v, i) => {
      const prev = versions[i - 1];
      const payment = computeFinance(v.price, {
        downPct: 20,
        term: 60,
        monthlyRatePct: 1.42,
        residualPct: 0,
        includeInsurance: false,
        insurancePct: 3.5,
      }).payment;
      rows.push(
        [
          car.brand,
          car.model,
          v.name,
          v.reference ? 'Sí' : 'No',
          v.price,
          prev ? v.price - prev.price : 0,
          Math.round(payment),
          v.adds.join(' | '),
          UPGRADE_LABELS[v.upgrade],
          v.upgradeNote ?? '',
          v.priceNote ?? '',
        ]
          .map(csvCell)
          .join(','),
      );
    });
  }
  return '\uFEFF' + [headers.map(csvCell).join(','), ...rows].join('\n');
}

export function downloadVersionsCsv(): void {
  const blob = new Blob([buildVersionsCsv()], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'rango-70-120-versiones.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
