import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Banknote,
  Building2,
  Calculator,
  Check,
  Clock3,
  CreditCard,
  ExternalLink,
  HandCoins,
  Info,
  Landmark,
  RefreshCw,
  Repeat,
  ShieldCheck,
  TrendingDown,
  WalletCards,
} from 'lucide-react';
import { FINANCE_EXTRAS, RANKED_CARS } from '../data';
import { VARIANT_FINANCE_VEHICLES, getFinanceVehicleAny } from '../financeData';
import { FINANCE_OFFERS, OFFER_CAVEATS, OFFER_PRESETS } from '../offers';
import { computeFinance, cop, copCompact, num, pct, scenarioTable } from '../lib';

interface Modality {
  id: string;
  label: string;
  icon: React.ReactNode;
  kicker: string;
  summary: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  tip: string;
}

const MODALITIES: Modality[] = [
  {
    id: 'contado',
    label: 'Contado',
    icon: <Banknote size={18} />,
    kicker: 'Cero intereses, máxima liquidez… para el concesionario',
    summary:
      'Pagas el 100% del valor al recibir el carro. Es la opción más barata en costo total y la única que suele acceder a bonos de contado, como los $12 M del Tesla Model Y en diciembre de 2026.',
    bestFor: 'Tienes el dinero disponible sin tocar tu fondo de emergencia ni inversiones de largo plazo.',
    pros: ['No pagas intereses ni seguros obligatorios por crédito', 'Puedes negociar descuento por pronto pago o acceder a bonos de marca', 'El carro nace libre de prenda'],
    cons: ['Inmovilizas una suma alta de dinero', 'Pierdes liquidez para imprevistos o inversiones', 'No construyes historial crediticio'],
    tip: 'Antes de pagar de contado, pide el descuento por pronto pago por escrito y compáralo contra financiar una parte e invertir el resto.',
  },
  {
    id: 'credito',
    label: 'Crédito vehicular',
    icon: <Landmark size={18} />,
    kicker: 'La opción más usada en Colombia',
    summary:
      'Un banco o financiera paga el carro al concesionario y tú pagas cuotas mensuales. Eres el dueño desde el primer día, pero el vehículo queda en prenda a favor de la entidad hasta terminar el crédito.',
    bestFor: 'Tienes ingresos estables, una cuota inicial del 20% o más y quieres conservar liquidez.',
    pros: ['Conservas tu capital y financias a plazo', 'Propiedad desde el inicio; puede ser mejor que leasing para persona natural', 'Plazos habituales de 12 a 72 meses (algunos hasta 84)'],
    cons: ['Pagas intereses: el costo total puede superar el precio de lista en $20–40 M', 'Suelen exigir seguro todo riesgo y seguro de vida deudor', 'El carro queda en prenda y hay que tramitar su levantamiento al terminar'],
    tip: 'Compara el CAT, no solo la tasa. Pregunta por cuota fija o variable, penalidad por prepago y qué pasa si vendes el carro antes de terminar.',
  },
  {
    id: 'balloon',
    label: 'Cuota residual',
    icon: <WalletCards size={18} />,
    kicker: 'Cuota mensual más baja, pero con una cuota final',
    summary:
      'Es un crédito con una parte del capital aplazada al final (por ejemplo, 20% o 30%). Pagas menos cada mes y al vencimiento liquidas la cuota final o refinancias ese saldo.',
    bestFor: 'Esperas ingresos futuros (prima, cesantías, venta de un activo) o planeas cambiar el carro antes de la cuota final.',
    pros: ['Reduce la cuota mensual de forma significativa', 'Te permite acceder a un carro de mayor precio con el mismo flujo de caja', 'Puede combinarse con la decisión de vender o entregar el carro al final'],
    cons: ['La cuota final es grande y suele refinanciarse con más intereses', 'El costo total puede ser mayor que un crédito tradicional', 'Si no planeas el pago final, puedes quedar en una carrera de deuda'],
    tip: 'Asegúrate de tener un plan concreto para la cuota final y pide la tabla de amortización completa antes de firmar.',
  },
  {
    id: 'leasing',
    label: 'Leasing financiero',
    icon: <Building2 size={18} />,
    kicker: 'La entidad compra el carro y te lo arrienda',
    summary:
      'Una sociedad de leasing adquiere el vehículo y te lo entrega en arrendamiento financiero. Pagas cuotas durante el plazo y al final tienes una opción de compra por un valor residual.',
    bestFor: 'Empresas que buscan beneficios tributarios o personas que quieren cuotas flexibles y no les importa ser dueñas hasta el final.',
    pros: ['Puede tener ventajas tributarias para empresas (IVA y gasto, según el uso)', 'No inmovilizas el capital de compra', 'Al final puedes comprar el carro, devolverlo o renovarlo según el contrato'],
    cons: ['No eres el propietario durante el contrato', 'La cuota puede incluir IVA y el valor residual puede ser alto', 'Para persona natural suele ser más costoso que un crédito vehicular'],
    tip: 'Suma todas las cuotas + opción de compra + gastos y compáralo contra el crédito. Si es empresa, valida el tratamiento tributario con tu contador.',
  },
  {
    id: 'renting',
    label: 'Renting',
    icon: <RefreshCw size={18} />,
    kicker: 'Usas el carro, no lo posees',
    summary:
      'Es un alquiler de mediano o largo plazo (leasing operativo). Una cuota mensual suele incluir el vehículo, mantenimiento, seguro, impuestos y trámites. Al final devuelves el carro o renuevas.',
    bestFor: 'Empresas que necesitan flota sin endeudarse o profesionales que cambian de carro cada 2–4 años y no quieren preocuparse por la posventa.',
    pros: ['Cuota predecible que puede incluir todos los costos fijos', 'No asumes el riesgo de reventa ni la depreciación', 'Renovación periódica del vehículo'],
    cons: ['No acumulas patrimonio ni tienes opción de compra', 'No conviene si recorres muchos kilómetros: cobran excedentes', 'No está diseñado para personas naturales en la mayoría de los casos'],
    tip: 'Pregunta por kilometraje incluido, costo por km excedente, deducible en caso de choque y condiciones de devolución.',
  },
  {
    id: 'tradein',
    label: 'Trade-in / renovación',
    icon: <Repeat size={18} />,
    kicker: 'Tu carro usado entra como parte de pago',
    summary:
      'El concesionario avalúa tu carro actual y lo descuenta del precio del nuevo. Puede combinarse con crédito o contado y a veces incluye bonos de renovación.',
    bestFor: 'Ya tienes un usado y quieres evitar la venta particular, el trámite de traspaso y la exposición a desconocidos.',
    pros: ['Resuelves venta y compra en un solo lugar', 'Puedes usar el valor como cuota inicial', 'A veces hay bonos adicionales por renovación'],
    cons: ['El avalúo del concesionario suele ser menor que el precio de venta particular', 'Debes entregar el carro sin prendas, impuestos ni comparendos', 'El bono puede estar condicionado a financiar con la entidad aliada'],
    tip: 'Pide al menos dos avalúos independientes y compara la oferta total (avalúo + bono + descuento) contra vender por tu cuenta.',
  },
  {
    id: 'libre',
    label: 'Libre inversión',
    icon: <HandCoins size={18} />,
    kicker: 'Sin prenda, pero normalmente más caro',
    summary:
      'Un crédito de consumo que no amarra el carro como garantía. Los plazos suelen ser más cortos y las tasas más altas que un crédito vehicular.',
    bestFor: 'Monto pequeño, necesidad urgente o una oferta de tasa preferencial de tu banco que supere al crédito vehicular.',
    pros: ['El carro no queda en prenda', 'Menos requisitos sobre el vehículo', 'Puedes usarlo para cubrir la cuota inicial si el banco lo permite'],
    cons: ['Tasas más altas y plazos más cortos', 'Cuotas menos flexibles', 'Puede afectar tu capacidad de endeudamiento para otros créditos'],
    tip: 'Compara la tasa efectiva anual y el CAT contra el crédito vehicular. Si la diferencia es menor a 2 puntos, prefiere el vehicular.',
  },
  {
    id: 'tarjeta',
    label: 'Tarjeta y PSE',
    icon: <CreditCard size={18} />,
    kicker: 'Para separar o pagar la cuota inicial, no para financiar todo',
    summary:
      'La tarjeta de crédito sirve para separar el carro o pagar una parte, y PSE o transferencia para girar la cuota inicial. No es recomendable financiar el 100% con tarjeta por sus tasas.',
    bestFor: 'Separar una unidad o completar la cuota inicial y pagar el saldo a una cuota.',
    pros: ['PSE y transferencia son rápidos y dejan rastro bancario', 'La tarjeta puede darte millas o puntos por la separación', 'Puedes diferir a pocas cuotas si tienes una promoción de tasa baja'],
    cons: ['La tasa de tarjeta suele ser la más alta del mercado', 'Algunos concesionarios cobran recargo por tarjeta', 'Nunca consignes a cuentas de personas naturales'],
    tip: 'Paga la tarjeta a una cuota y verifica que la cuenta de PSE/transferencia esté a nombre del concesionario. Exige factura electrónica.',
  },
];

const TERMS = [36, 48, 60, 72, 84];

interface FinanceLabProps {
  carId: string;
  setCarId: (id: string) => void;
}

export function FinanceLab({ carId, setCarId }: FinanceLabProps) {
  const car = getFinanceVehicleAny(carId);
  const [modality, setModality] = useState('credito');
  const [downPct, setDownPct] = useState(20);
  const [term, setTerm] = useState(60);
  const [monthlyRatePct, setMonthlyRatePct] = useState(1.42);
  const [mode, setMode] = useState<'credit' | 'balloon'>('credit');
  const [residualPct, setResidualPct] = useState(25);
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [insurancePct, setInsurancePct] = useState(3.5);
  const simRef = useRef<HTMLDivElement>(null);

  const activeModality = MODALITIES.find((m) => m.id === modality) ?? MODALITIES[1];
  const options = useMemo(
    () => ({
      downPct,
      term,
      monthlyRatePct,
      residualPct: mode === 'balloon' ? residualPct : 0,
      includeInsurance,
      insurancePct,
    }),
    [downPct, term, monthlyRatePct, mode, residualPct, includeInsurance, insurancePct],
  );
  const result = useMemo(() => computeFinance(car.price, options), [car.price, options]);
  const scenarios = useMemo(() => scenarioTable(car.price, options, TERMS), [car.price, options]);
  const overCostPct = (result.totalFinancedCost / car.price) * 100;

  const matchedPreset = useMemo(
    () =>
      (Object.keys(OFFER_PRESETS) as (keyof typeof OFFER_PRESETS)[])
        .map((k) => OFFER_PRESETS[k])
        .find(
          (p) =>
            p.carId === carId &&
            p.downPct === downPct &&
            p.term === term &&
            p.rate === monthlyRatePct &&
            mode === 'credit' &&
            residualPct === 0,
        ),
    [carId, downPct, term, monthlyRatePct, mode, residualPct],
  );

  const scrollToSim = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => simRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60);
  };

  const applyPreset = (key: keyof typeof OFFER_PRESETS) => {
    const p = OFFER_PRESETS[key];
    setCarId(p.carId);
    setDownPct(p.downPct);
    setTerm(p.term);
    setMonthlyRatePct(p.rate);
    setMode('credit');
    setResidualPct(0);
    setIncludeInsurance(false);
    scrollToSim();
  };

  const useReferenceCredit = () => {
    setMonthlyRatePct(1.42);
    setTerm(60);
    setDownPct(20);
    setMode('credit');
    setResidualPct(0);
    setIncludeInsurance(true);
  };

  return (
    <section id="financiacion" className="section finance-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="mini-label"><WalletCards size={14} /> Cómo pagarlo</span>
            <h2>El precio de la vitrina no es el precio real.</h2>
          </div>
          <p>
            La forma de pago puede costar más que la diferencia entre dos versiones. Revisamos la letra chica de las
            campañas de financiación vigentes al 20 de diciembre de 2026, explicamos las modalidades y te dejamos un
            simulador para mover cuota inicial, plazo y tasa.
          </p>
        </div>

        {/* Ofertas de marca verificadas */}
        <div className="offers-block">
          <div className="offers-head">
            <div>
              <span className="mini-label"><ShieldCheck size={14} /> Ofertas de marca · verificadas el 20 dic. 2026</span>
              <h3>“0% por 5 años” no significa lo mismo en todas las marcas</h3>
            </div>
            <p>
              Contrastamos la publicidad de Chevrolet, Tesla y Renault con los términos y condiciones oficiales de sus
              entidades financieras. Estas son las condiciones que realmente están vigentes; varias notas de prensa
              mezclan planes distintos.
            </p>
          </div>
          <div className="offers-grid">
            {FINANCE_OFFERS.map((offer) => (
              <article className={`offer-card tone-${offer.tone}`} key={offer.id}>
                <div className="offer-top">
                  <span className="offer-brand">{offer.brand} · {offer.plan}</span>
                  <span className="offer-badge">{offer.badge}</span>
                </div>
                <h4>{offer.title}</h4>
                <p className="offer-summary">{offer.summary}</p>
                <div className="offer-stats">
                  {offer.stats.map((s) => (
                    <div key={s.label}>
                      <span>{s.label}</span>
                      <strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
                {offer.highlight && (
                  <div className="offer-highlight"><TrendingDown size={16} /> <span>{offer.highlight}</span></div>
                )}
                <p className="offer-example-note">{offer.exampleNote}</p>
                <ul className="offer-conditions">
                  {offer.conditions.map((c) => <li key={c}><Check size={14} /> <span>{c}</span></li>)}
                </ul>
                {offer.warning && (
                  <div className="offer-warning"><AlertTriangle size={16} /> <p>{offer.warning}</p></div>
                )}
                <div className="offer-foot">
                  <span className="offer-valid"><Clock3 size={14} /> {offer.validity}</span>
                  <div className="offer-actions">
                    {offer.presetKey && (
                      <button className="btn btn-signal btn-sm" onClick={() => applyPreset(offer.presetKey!)}>
                        <Calculator size={15} /> Simular este plan
                      </button>
                    )}
                  </div>
                </div>
                <div className="offer-sources">
                  <span>Fuentes:</span>
                  {offer.sources.map((src) => (
                    <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                      {src.label} <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="offers-caveats">
            <div className="offers-caveats-head">
              <AlertTriangle size={19} />
              <div>
                <h4>Lo que no confirmamos o cambia según el modelo</h4>
                <p>Estas son las trampas de la letra chica que encontramos al comparar publicidad, prensa y T&C oficiales.</p>
              </div>
            </div>
            <div className="caveats-grid">
              {OFFER_CAVEATS.map((c) => (
                <div className="caveat-item" key={c.title}>
                  <strong>{c.title}</strong>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modalidades */}
        <div className="modality-block">
          <div className="modality-tabs" role="tablist" aria-label="Modalidades de pago">
            {MODALITIES.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={modality === m.id}
                className={modality === m.id ? 'active' : ''}
                onClick={() => setModality(m.id)}
              >
                {m.icon} {m.label}
              </button>
            ))}
          </div>
          <div className="modality-panel">
            <div className="modality-main">
              <span className="modality-kicker">{activeModality.kicker}</span>
              <h3>{activeModality.label}</h3>
              <p>{activeModality.summary}</p>
              <div className="modality-best">
                <span><Check size={16} /> Ideal si…</span>
                <p>{activeModality.bestFor}</p>
              </div>
              <div className="modality-tip">
                <Info size={16} /> <p><strong>Consejo:</strong> {activeModality.tip}</p>
              </div>
            </div>
            <div className="modality-lists">
              <div>
                <h4><Check size={17} /> A favor</h4>
                <ul>{activeModality.pros.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div>
                <h4><Info size={17} /> A tener en cuenta</h4>
                <ul>{activeModality.cons.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="modality-extra">
            <ShieldCheck size={17} />
            <p>
              <strong>Otras alternativas que verás en concesionarios:</strong> planes de autofinanciamiento (pagas
              cuotas a una sociedad administradora, no a un banco; revisa vigilancia, contrato y lista de espera) y
              créditos con cuota balón. Antes de firmar, pide siempre la tabla de amortización, el CAT y el contrato.
            </p>
          </div>
        </div>

        {/* Simulador */}
        <div className="sim-block" ref={simRef}>
          <div className="sim-title-row">
            <div>
              <span className="mini-label"><Calculator size={14} /> Simulador de cuota</span>
              <h3>Mueve las perillas y mira qué pasa con tu bolsillo</h3>
            </div>
            <div className="sim-plan-toggle" role="group" aria-label="Tipo de plan">
              <button className={mode === 'credit' ? 'active' : ''} onClick={() => setMode('credit')}>Crédito tradicional</button>
              <button className={mode === 'balloon' ? 'active' : ''} onClick={() => setMode('balloon')}>Con cuota residual</button>
            </div>
          </div>

          <div className="sim-presets">
            <span className="sim-presets-label">Cargar un escenario verificado:</span>
            <button className="sim-preset-btn is-ref" onClick={useReferenceCredit}>
              <RefreshCw size={14} /> Crédito de referencia · 1,42% M.V.
            </button>
            {(Object.keys(OFFER_PRESETS) as (keyof typeof OFFER_PRESETS)[]).map((key) => (
              <button key={key} className={`sim-preset-btn ${matchedPreset?.label === OFFER_PRESETS[key].label ? 'is-active' : ''}`} onClick={() => applyPreset(key)}>
                <Calculator size={14} /> {OFFER_PRESETS[key].label}
              </button>
            ))}
          </div>
          {matchedPreset && (
            <div className="sim-preset-note">
              <Info size={16} />
              <p><strong>{matchedPreset.label}:</strong> {matchedPreset.note}</p>
            </div>
          )}

          <div className="sim-grid">
            <div className="sim-controls">
              <label className="field">
                <span>Carro a simular</span>
                <select value={carId} onChange={(e) => setCarId(e.target.value)}>
                  <optgroup label={`${RANKED_CARS.length} finalistas · versión de referencia`}>
                    {RANKED_CARS.map((c) => (
                      <option key={c.id} value={c.id}>
                        #{String(c.rank).padStart(2, '0')} · {c.brand} {c.model} {c.version} — {copCompact(c.listPrice)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Otras versiones de la gama (elige un escalón)">
                    {VARIANT_FINANCE_VEHICLES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.brand} {c.model} {c.version} — {copCompact(c.price)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Ofertas de marca y alternativas">
                    {FINANCE_EXTRAS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.brand} {c.model} {c.version} — {copCompact(c.price)}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </label>
              <div className="sim-car-note">
                <span>Precio que se financia: <strong>{cop(car.price)}</strong></span>
                {car.note && <small>{car.note}</small>}
              </div>

              <div className="field">
                <div className="field-head">
                  <span>Cuota inicial</span>
                  <strong>{downPct}% · {cop(result.downPayment)}</strong>
                </div>
                <input type="range" min={10} max={60} step={5} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} aria-label="Porcentaje de cuota inicial" />
                <div className="field-quick">
                  {[10, 20, 30, 40, 50, 55].map((v) => (
                    <button key={v} className={downPct === v ? 'active' : ''} onClick={() => setDownPct(v)}>{v}%</button>
                  ))}
                </div>
                <div className="range-ends"><span>10%</span><span>60%</span></div>
              </div>

              <div className="field">
                <div className="field-head">
                  <span>Plazo</span>
                  <strong>{term} meses</strong>
                </div>
                <div className="segmented">
                  {TERMS.map((t) => (
                    <button key={t} className={term === t ? 'active' : ''} onClick={() => setTerm(t)}>{t}</button>
                  ))}
                </div>
              </div>

              {mode === 'balloon' && (
                <div className="field">
                  <div className="field-head">
                    <span>Cuota final (residual)</span>
                    <strong>{residualPct}% · {cop(result.balloon)}</strong>
                  </div>
                  <input type="range" min={10} max={40} step={5} value={residualPct} onChange={(e) => setResidualPct(Number(e.target.value))} aria-label="Porcentaje de cuota residual" />
                  <div className="range-ends"><span>10%</span><span>40%</span></div>
                </div>
              )}

              <div className="field">
                <div className="field-head">
                  <span>Tasa de interés mensual</span>
                  <strong>{num(monthlyRatePct, 2)}% M.V. · {num(result.ea, 1)}% E.A.</strong>
                </div>
                <input type="range" min={0} max={2} step={0.01} value={monthlyRatePct} onChange={(e) => setMonthlyRatePct(Number(e.target.value))} aria-label="Tasa de interés mensual" />
                <div className="range-ends"><span>0% M.V. (plan de marca)</span><span>2,00% M.V.</span></div>
              </div>

              <div className="field insurance-field">
                <label className="switch-row">
                  <input type="checkbox" checked={includeInsurance} onChange={(e) => setIncludeInsurance(e.target.checked)} />
                  <span className="switch-ui" aria-hidden="true" />
                  <span>
                    <strong>Incluir seguro todo riesgo estimado</strong>
                    <small>{insurancePct}% anual del valor del carro · {cop(result.insuranceMonthly)}/mes</small>
                  </span>
                </label>
                {includeInsurance && (
                  <input type="range" min={2} max={5} step={0.1} value={insurancePct} onChange={(e) => setInsurancePct(Number(e.target.value))} aria-label="Porcentaje anual de seguro todo riesgo" />
                )}
              </div>
            </div>

            <div className="sim-result">
              <span className="mini-label light">Tu cuota mensual estimada</span>
              <div className="sim-big">{cop(Math.round(result.totalMonthly))}<small>/mes</small></div>
              <p className="sim-sub">
                {mode === 'balloon'
                  ? 'Cuota del crédito + seguro estimado. La cuota final se paga al vencimiento.'
                  : includeInsurance
                    ? 'Crédito en pesos + seguro todo riesgo estimado.'
                    : 'Crédito en pesos, sin seguro incluido.'}{' '}
                Plazo de {term} meses, {downPct}% de inicial.
              </p>
              <div className="sim-stack">
                <div className="sim-stack-bar" role="img" aria-label="Composición del costo total">
                  {result.segments.map((s) => (
                    <span key={s.key} style={{ width: `${(s.value / result.totalPaid) * 100}%`, background: s.color }} title={`${s.label}: ${cop(s.value)}`} />
                  ))}
                </div>
                <div className="sim-legend">
                  {result.segments.map((s) => (
                    <div key={s.key}>
                      <i style={{ background: s.color }} />
                      <span>{s.label}</span>
                      <b>{cop(s.value)}</b>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sim-tiles">
                <div><span>Monto financiado</span><strong>{cop(result.loan)}</strong></div>
                <div><span>Intereses totales</span><strong>{cop(result.interest)}</strong></div>
                <div><span>Cuota inicial ({downPct}%)</span><strong>{cop(result.downPayment)}</strong></div>
                <div><span>Costo total del plan</span><strong>{cop(result.totalPaid)}</strong></div>
              </div>
              {mode === 'balloon' && (
                <div className="sim-extra balloon-note">
                  <span>Cuota final (residual) al mes {term}: <strong>{cop(result.balloon)}</strong>. No está incluida en la cuota mensual.</span>
                </div>
              )}
              {result.interest < 1 && result.insuranceMonthly < 1 ? (
                <div className="sim-extra is-zero">
                  <span><strong>Sin costo financiero:</strong> con este plan pagas exactamente el precio en cuotas (0% de interés).</span>
                </div>
              ) : result.interest < 1 ? (
                <div className="sim-extra is-zero">
                  <span><strong>Sin intereses:</strong> el único costo adicional es el seguro estimado ({cop(result.insuranceMonthly * term)} en {term} meses).</span>
                </div>
              ) : (
                <div className={`sim-extra ${overCostPct > 20 ? 'is-high' : ''}`}>
                  <span>
                    Intereses{result.insuranceMonthly > 0 ? ' + seguro estimado' : ''} suman <strong>+{cop(result.totalFinancedCost)}</strong> frente al precio ({pct(overCostPct, 1)}).
                  </span>
                </div>
              )}
              <div className="sim-income">
                <span>Ingreso neto mensual sugerido</span>
                <div>
                  <strong>{cop(Math.round(result.suggestedIncome15))}</strong>
                  <small>para que la cuota{includeInsurance ? ' + seguro' : ''} no supere el 15% de tu ingreso neto. Con el 20%: {cop(Math.round(result.suggestedIncome20))}.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="sim-lower">
            <div className="sim-scenarios">
              <h4>Compara plazos con la misma inicial y tasa</h4>
              <div className="table-scroll">
                <table className="scenario-table">
                  <thead>
                    <tr>
                      <th>Plazo</th>
                      <th>{includeInsurance ? 'Cuota mensual con seguro' : 'Cuota mensual'}</th>
                      {mode === 'balloon' && <th>Cuota final</th>}
                      <th>Intereses totales</th>
                      <th>Costo total del plan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((s) => {
                      const sc = computeFinance(car.price, { ...options, term: s.term });
                      return (
                        <tr key={s.term} className={s.term === term ? 'is-current' : ''} onClick={() => setTerm(s.term)}>
                          <td><strong>{s.term} meses</strong>{s.term === term && <span className="row-tag">Elegido</span>}</td>
                          <td>{cop(Math.round(s.payment))}</td>
                          {mode === 'balloon' && <td>{cop(sc.balloon)}</td>}
                          <td>{cop(Math.round(s.interest))}</td>
                          <td>{cop(Math.round(s.total))}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="sim-insights">
              <h4>Lo que debes preguntar antes de firmar</h4>
              <ul>
                <li><Check size={15} /> ¿La tasa es fija o variable? ¿Cuánto es el CAT?</li>
                <li><Check size={15} /> ¿El 0% aplica a las 60 cuotas o solo a las primeras 12?</li>
                <li><Check size={15} /> ¿Qué seguros son obligatorios y quién los cobra?</li>
                <li><Check size={15} /> ¿Hay penalidad por pago anticipado o por vender el carro?</li>
                <li><Check size={15} /> ¿La cuota inicial incluye SOAT, matrícula y placas?</li>
              </ul>
              <div className="sim-source">
                <Info size={15} />
                <p>
                  Tasa de referencia: 1,42% mes vencido (≈18,4% E.A.), usada por cotiz.autos con datos de la
                  Superfinanciera (nov.–dic. 2026). Los planes de marca se cargan con las condiciones de los T&C oficiales
                  consultados el 20 de diciembre de 2026 y financian solo el capital del vehículo. Tu tasa y tu cuota
                  reales dependen de la aprobación de la entidad. Herramienta educativa, no una oferta comercial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
