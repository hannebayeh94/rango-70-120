import type { SourceRef } from './data';

export interface OfferStat {
  label: string;
  value: string;
}

export interface OfferPreset {
  carId: string;
  downPct: number;
  term: number;
  rate: number;
  label: string;
  note: string;
}

export interface FinanceOffer {
  id: string;
  brand: string;
  plan: string;
  badge: string;
  tone: 'moss' | 'amber' | 'blue' | 'ink';
  title: string;
  summary: string;
  stats: OfferStat[];
  highlight?: string;
  exampleNote: string;
  conditions: string[];
  warning?: string;
  validity: string;
  sources: SourceRef[];
  presetKey?: keyof typeof OFFER_PRESETS;
}

export const OFFER_PRESETS = {
  sonic: {
    carId: 'chevrolet-sonic',
    downPct: 50,
    term: 60,
    rate: 0,
    label: 'Chevrolet Sonic 2027 · 0% 60 meses',
    note: 'Plan “Tasa 0% por 5 años”: 50% de cuota inicial, 60 meses, 0% N.M.V. para el capital del vehículo. No incluye seguro, accesorios ni matrícula. Solicitado en GM Financial hasta el 31 de diciembre de 2026.',
  },
  arkana: {
    carId: 'renault-arkana',
    downPct: 55,
    term: 60,
    rate: 0,
    label: 'Renault Arkana · 0% 60 meses',
    note: 'Plan Renault “Tasa desde 0% hasta 6 años”: cuota inicial superior al 50% (simulamos 55%), 0% M.V. hasta 60 meses. Vigente del 1 al 31 de diciembre de 2026, con RCI Colombia.',
  },
  tesla: {
    carId: 'tesla-model-y',
    downPct: 50,
    term: 36,
    rate: 0,
    label: 'Tesla Model Y · 0% 36 meses',
    note: 'Campaña Tesla: 0% E.A. fijo, cuota inicial mínima del 50% y plazo máximo de 36 meses, con pedido entre el 22 de oct. y el 31 de dic. de 2026 y entrega antes del 31 de dic. Usa precio de lista ($119,99 M); el bono de contado de $12 M no es acumulable.',
  },
} satisfies Record<string, OfferPreset>;

export const FINANCE_OFFERS: FinanceOffer[] = [
  {
    id: 'sonic',
    brand: 'Chevrolet',
    plan: 'Sonic 2027 · “5 años sin intereses”',
    badge: '0% REAL POR 60 MESES',
    tone: 'moss',
    title: 'Sí existe: 0% por 5 años, pero con 50% de inicial y solo para el capital',
    summary:
      'La ficha oficial de GM Financial para el Sonic 2027 confirma tasa fija de 0% N.M.V. (0% E.A.) durante 60 meses, con cuota inicial desde el 50% del valor del vehículo. Es la oferta más contundente del mercado para quien tiene la mitad del dinero. El precio sugerido vigente es $85,88 M (Premier); el texto de preventa aún muestra $87,99 M.',
    stats: [
      { label: 'Precio sugerido vigente', value: '$85.880.000' },
      { label: 'Cuota inicial (50%)', value: '$42.940.000' },
      { label: 'Cuota de capital 60 meses', value: '$715.667/mes' },
      { label: 'Cuota con crédito de referencia 1,42% M.V.', value: '$1.068.093/mes' },
    ],
    highlight: 'Ahorras $21,15 M en intereses frente a un crédito de referencia, si pagas el 50% de inicial.',
    exampleNote: 'Cuota calculada solo sobre el capital del vehículo. No incluye seguro, accesorios, matrícula ni registro de garantía.',
    conditions: [
      'Aplica para el capital del vehículo. Accesorios, matrícula, registro de garantía y otros productos se financian desde 1,35% N.M.V. (17,46% E.A.).',
      'No acumulable con otras promociones ni planes especiales vigentes.',
      'Sujeto a estudio y aprobación de crédito de GM Financial.',
      'Solicitudes de crédito recibidas por GM Financial hasta el 31 de diciembre de 2026.',
    ],
    warning:
      'El “0% por 5 años” que sí está en la ficha del lender es el del Sonic 2027 (y Captiva EV/PHEV 2027, por encima de $120 M). Para Onix y Tracker la misma página de GM Financial muestra otro plan: 0% solo por 12 cuotas.',
    validity: 'Solicitudes hasta el 31 de diciembre de 2026.',
    sources: [
      { label: 'GM Financial · T&C “Tasa desde 0% por 5 años”', url: 'https://gmfinancial.com.co/es-co/inicio/promociones/terminos-y-condiciones1.html' },
      { label: 'GM Financial · Promociones vigentes', url: 'https://www.gmfinancial.com.co/es-co/inicio/promociones.html' },
      { label: 'Chevrolet Colombia · Sonic 2027', url: 'https://www.chevrolet.com.co/camionetas/sonic' },
    ],
    presetKey: 'sonic',
  },
  {
    id: 'onix-tracker',
    brand: 'Chevrolet',
    plan: 'Onix Sedán, Onix HB y Tracker 2025–2027 · Plan Dual',
    badge: 'OJO: 0% SOLO POR 12 CUOTAS',
    tone: 'amber',
    title: 'No es 0% por 5 años: es 0% en las cuotas 1 a 12 y luego tasa desde 20,98% E.A.',
    summary:
      'La publicidad de Chevrolet y varias notas de prensa presentan el Onix y la Tracker con “0% por 5 años”. La ficha oficial del Plan Dual de GM Financial dice otra cosa: el crédito se pacta desde el desembolso a una tasa fija desde 1,60% N.M.V. (20,98% E.A.) por todo el plazo; las cuotas 1 a 12 se liquidan al 0%, y desde la cuota 13 pagas la tasa de tu perfil. Aplica al Onix Sedán —el Chevrolet de $70 y pocos millones—, al Onix HB y a la Tracker, que ahora hacen parte del catálogo de 26 finalistas.',
    stats: [
      { label: 'Onix Sedán 2027 LT MT', value: '$73.870.000' },
      { label: 'Cuota inicial (50%)', value: '$36.935.000' },
      { label: 'Cuotas 1–12 (solo capital, 0%)', value: '≈$615.583/mes' },
      { label: 'Cuotas 13–60 (tasa 1,60% M.V.)', value: '≈$886.610/mes' },
    ],
    exampleNote:
      'Ejemplo ilustrativo propio para Onix Sedán 2027 LT MT: supone amortización de capital en 60 cuotas iguales durante los 12 meses al 0% y reamortiza el saldo (≈$29,55 M) a 48 meses con 1,60% M.V. Intereses totales ≈ $13,0 M; costo total ≈ $86,9 M. No incluye seguro. La entidad recalcula la cuota 13: pide la tabla oficial.',
    conditions: [
      'Aplica a Onix 2026 y 2027 y Tracker 2025, 2026 y 2027, todas las versiones, con cuota inicial desde 50%.',
      'Tasa fija desde 1,60% N.M.V. (20,98% E.A.) desde el desembolso y por todo el plazo; cuotas 1 a 12 se liquidan desde 0% N.M.V.',
      'Accesorios, matrícula y registro de garantía se financian desde 1,60% N.M.V.',
      'No acumulable con otras promociones. Solicitudes hasta el 31 de diciembre de 2026, sujeto a aprobación.',
    ],
    warning:
      'Si el vendedor te dice “5 años sin intereses” para Onix o Tracker, pide el T&C y la tabla de amortización. Según el documento oficial de GM Financial, el 0% solo cubre las primeras 12 cuotas.',
    validity: 'Solicitudes hasta el 31 de diciembre de 2026.',
    sources: [
      { label: 'GM Financial · T&C Plan Dual Onix y Tracker', url: 'https://gmfinancial.com.co/es-co/inicio/promociones/terminos-y-condiciones.html' },
      { label: 'GM Financial · Promociones vigentes', url: 'https://www.gmfinancial.com.co/es-co/inicio/promociones.html' },
      { label: 'Chevrolet Colombia · Onix Sedán 2027', url: 'https://www.chevrolet.com.co/carros/onix-sedan' },
      { label: 'Chevrolet Colombia · Tracker 2027', url: 'https://www.chevrolet.com.co/camionetas/tracker-suv' },
    ],
  },
  {
    id: 'tesla',
    brand: 'Tesla',
    plan: 'Model Y Premium RWD · crédito tradicional',
    badge: '0% POR 36 MESES',
    tone: 'blue',
    title: '0% real, pero a 3 años y con la mitad de inicial',
    summary:
      'Tesla Colombia mantiene tasa fija de 0% E.A. para el Model Y (y Model 3) con cuota inicial mínima del 50% y plazo máximo de 36 meses. Sirve para personas naturales, con aprobación de Banco Santander y entrega antes del 31 de diciembre de 2026. No es acumulable con el bono de contado de $12 M.',
    stats: [
      { label: 'Precio de lista', value: '$119.990.000' },
      { label: 'Cuota inicial (50%)', value: '$59.995.000' },
      { label: 'Cuota de capital 36 meses', value: '$1.666.528/mes' },
      { label: 'Cuota con crédito de referencia 1,42% M.V.', value: '$2.140.180/mes' },
    ],
    highlight: 'Ahorras $17,05 M en intereses frente a un crédito de referencia a 36 meses.',
    exampleNote: 'Cuota calculada solo sobre el capital del vehículo. No incluye seguro, accesorios ni gastos de matrícula.',
    conditions: [
      'Tasa fija de 0% E.A. en crédito tradicional, para personas naturales; no aplica a empresas.',
      'Cuota inicial mínima del 50% y plazo máximo de 36 meses.',
      'Pedidos entre el 22 de octubre y el 31 de diciembre de 2026, con entrega antes de finalizar el año.',
      'Sujeto a estudio y aprobación de Banco Santander Colombia.',
    ],
    warning:
      'El bono de contado de $12 M y la tasa 0% son campañas distintas: no se suman. Si financias, el precio base es el de lista ($119,99 M).',
    validity: 'Pedidos hasta el 31 de diciembre de 2026, con entrega antes del cierre del año.',
    sources: [
      { label: 'Tesla Colombia · Configurador Model Y', url: 'https://www.tesla.com/es_CO/modely/design' },
      { label: 'Portafolio · Tesla ofrece financiación al 0% en Colombia', url: 'https://www.portafolio.co/negocios/vehiculo/tesla-ofrece-financiacion-al-0-de-interes-en-colombia-para-model-3-y-model-y-asi-puede-acceder-505120' },
      { label: 'Semana · Marcas con tasa 0% en diciembre', url: 'https://www.semana.com/vehiculos/articulo/estas-marcas-de-carros-ofrecen-tasa-0-de-interes-en-diciembre-lo-que-debe-saber-de-las-condiciones/202609/' },
    ],
    presetKey: 'tesla',
  },
  {
    id: 'arkana',
    brand: 'Renault',
    plan: 'Arkana 2026–2027 · Plan tasa desde 0% hasta 6 años',
    badge: '0% HASTA 60 MESES',
    tone: 'moss',
    title: '0% hasta 60 meses, con más del 50% de inicial',
    summary:
      'Renault Colombia tiene vigente en diciembre un plan de 0% M.V. para el Arkana 2026 y 2027 financiado por RCI Colombia. Exige una cuota inicial superior al 50%. El 0% aplica hasta 60 meses; a 72 meses solo para perfiles de riesgo A y B, y de allí en adelante la tasa depende del perfil.',
    stats: [
      { label: 'Precio de referencia', value: '$109.990.000' },
      { label: 'Cuota inicial (55%)', value: '$60.494.500' },
      { label: 'Cuota de capital 60 meses', value: '$824.925/mes' },
      { label: 'Cuota con crédito de referencia 1,42% M.V.', value: '$1.231.155/mes' },
    ],
    highlight: 'Ahorras $24,37 M en intereses frente a un crédito de referencia, si pagas más del 50% de inicial.',
    exampleNote: 'Simulación con 55% de inicial para cumplir la condición de “superior al 50%”. No incluye seguro ni accesorios.',
    conditions: [
      'Aplica únicamente al Renault Arkana 2026 y 2027, nuevo y de servicio particular, según disponibilidad.',
      'Cuota inicial superior al 50% del valor de venta facturado.',
      '0% M.V. hasta 60 meses. Hasta 72 meses solo para perfiles A y B. Para perfiles C o plazos mayores, tasa según perfil.',
      'Vigente entre el 1 y el 31 de diciembre de 2026, con RCI Colombia. Sujeto a aprobación de crédito.',
    ],
    warning:
      'El plan es para el Arkana, no para toda la gama Renault. El Kardian AT tiene un plan aparte de 0% hasta 36 meses con inicial superior al 30%.',
    validity: 'Del 1 al 31 de diciembre de 2026.',
    sources: [
      { label: 'Renault Colombia · Legal Plan Tasa desde 0% hasta 6 años (PDF)', url: 'https://contactos.renault.com.co/legales/plan-tasa-desde-cero.pdf' },
      { label: 'Renault Colombia · Plan del mes', url: 'https://www.renault.com.co/promocion/plandelmes.html' },
    ],
    presetKey: 'arkana',
  },
  {
    id: 'spark-captiva',
    brand: 'Chevrolet',
    plan: 'Spark EUV 2026–2027, Captiva EV/PHEV 2026 y otros',
    badge: '0% Y 0 PAGOS POR 12 MESES',
    tone: 'amber',
    title: 'Un año sin cuotas, pero desde el mes 13 la tasa sube a 1,75% M.V.',
    summary:
      'Es la campaña “50% hoy y empieza a pagar el 50% en 1 año”: entregas el 50% de inicial, no pagas nada durante los primeros 12 meses y luego amortizas el saldo. No es 0% por 5 años: el crédito se pacta con tasa fija desde 1,75% N.M.V. (23,14% E.A.) y los intereses del primer año se cobran desde el mes 13.',
    stats: [
      { label: 'Cuota inicial', value: '50% del vehículo' },
      { label: 'Plazo total', value: '60 o 72 meses' },
      { label: 'Primeros 12 meses', value: '0% y sin pagos' },
      { label: 'Desde el mes 13', value: 'Tasa fija desde 1,75% N.M.V. (23,14% E.A.)' },
    ],
    exampleNote:
      'Aplica a Spark EUV 2026–2027, Captiva EV 2026, Captiva PHEV 2026, Blazer EV 2026, Traverse 2026, Tahoe 2026 y Silverado 2026. El saldo se amortiza con la tasa pactada desde el desembolso.',
    conditions: [
      'Cuota inicial desde el 50% y plazo de 60 o 72 meses.',
      'Tasa 0% N.M.V. durante los primeros 12 meses, en los que no se pagan cuotas por ningún concepto.',
      'Para el resto del plazo, tasa fija desde 1,75% N.M.V. (23,14% E.A.). Los intereses causados de los meses 1 a 12 se pagan a partir del mes 13.',
      'Solicitudes hasta el 31 de diciembre de 2026, sujetas a aprobación de GM Financial.',
    ],
    warning:
      'No confundir con el 0% real a 60 meses del Sonic 2027. Aquí el 0% dura 12 meses; después pagas una tasa de mercado y, además, la factura incluye los intereses diferidos del primer año.',
    validity: 'Solicitudes hasta el 31 de diciembre de 2026.',
    sources: [
      { label: 'GM Financial · T&C “0 intereses y 0 pagos por 1 año”', url: 'https://gmfinancial.com.co/es-co/inicio/promociones/terminos-y-condiciones-.html' },
      { label: 'GM Financial · Promociones vigentes', url: 'https://www.gmfinancial.com.co/es-co/inicio/promociones.html' },
    ],
  },
];

export const OFFER_CAVEATS: { title: string; text: string }[] = [
  {
    title: 'Otras tasas que anuncia Chevrolet',
    text: 'La página del Onix Sedán publica “tasa desde 0,49%” y la del Onix HB “desde 0,74% n.m.v. + bono de hasta $3.800.000”. No son el mismo Plan Dual de 0% por 12 cuotas y sus T&C no se pudieron desplegar del sitio: si te ofrecen esas tasas, pide el documento con plazo, cuota inicial y tasa desde la cuota 13.',
  },
  {
    title: 'Chevrolet Montana 2026 y Colorado',
    text: 'La página de Chevrolet anuncia “0% de interés por 5 años” para la Montana 2026 y la prensa incluye también la Colorado, pero al 20 de diciembre esos modelos no aparecen en la lista de promociones ni en los T&C vigentes de GM Financial que revisamos. Puede existir una campaña paralela: exige el T&C escrito antes de contar con la tasa.',
  },
  {
    title: 'Mazda: “tasa desde 0%” con letra chica vencida',
    text: 'El plan Direct Escalonado cierre 2026 (0% por tramos: 5 meses en Mazda 2 y Mazda 3; 12 meses en CX-30) exigía solicitudes aprobadas hasta el 30 de noviembre de 2026. La publicidad de “tasa desde 0%” puede seguir visible, pero esa ficha ya no está vigente en diciembre.',
  },
  {
    title: 'Kia: el 0% no está en los legales de diciembre',
    text: 'La campaña de tasa 0% para el K3 con Banco Finandina apareció en los legales de octubre de 2026. En los legales de diciembre de 2026 ya no figura: hay bonos de matrícula y precios, pero no tasa 0% verificada.',
  },
  {
    title: 'BYD: 0% solo en algunos concesionarios',
    text: 'Portafolio reportó 0% a 36 meses con 50% de inicial para el Yuan Plus en concesionarios puntuales (Marautos, Moevo), no como política nacional de la marca. Además, el Yuan Plus está por encima de $120 millones y fuera de nuestros 26 finalistas.',
  },
  {
    title: 'Cuidado con las notas de prensa generalistas',
    text: 'La nota de Semana del 7 de diciembre lista Onix, Tracker, Spark EUV, Captiva, Montana, Sonic y Colorado como “0% por 5 años”, pero en la misma frase habla de “un plazo de 36 meses”. Los T&C oficiales muestran condiciones distintas por modelo y por entidad. Cuando la publicidad y la ficha del lender no coinciden, manda la ficha del lender.',
  },
];
