import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  Calculator,
  Check,
  CheckCircle2,
  ExternalLink,
  Fuel,
  Gauge,
  GitCompareArrows,
  Info,
  Layers,
  Ruler,
  ShieldCheck,
  Sparkles,
  WalletCards,
  X,
  Zap,
} from 'lucide-react';
import { BODY_LABELS, RANKED_CARS, SCORE_LABELS, SCORE_WEIGHTS, type RankedCar, type ScoreKey } from '../data';
import { versionsFor, type CarVersion } from '../versions';
import { computeFinance, computeTco, cop, copCompact, num, pct, scoreBreakdown } from '../lib';
import { FuelChip } from './Catalog';
import { VersionExplorer } from './VersionLab';

export type TabKey = 'resumen' | 'versiones' | 'ficha' | 'equipo' | 'costos' | 'fuentes';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'resumen', label: 'En 30 segundos' },
  { key: 'versiones', label: 'Versiones' },
  { key: 'ficha', label: 'Ficha técnica' },
  { key: 'equipo', label: 'Equipamiento' },
  { key: 'costos', label: 'Cuota y uso' },
  { key: 'fuentes', label: 'Fuentes' },
];

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="spec-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

interface CarModalProps {
  car: RankedCar;
  compareIds: string[];
  saved: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
  onToggleSave: (id: string) => void;
  onGoFinance: (id: string) => void;
  onGoFinanceVersion: (carId: string, version: CarVersion) => void;
  onGoCosts: (id: string) => void;
  initialTab?: TabKey;
}

export function CarModal({
  car,
  compareIds,
  saved,
  onClose,
  onToggleCompare,
  onToggleSave,
  onGoFinance,
  onGoFinanceVersion,
  onGoCosts,
  initialTab,
}: CarModalProps) {
  const [tab, setTab] = useState<TabKey>(initialTab ?? 'resumen');
  const inCompare = compareIds.includes(car.id);
  const isEv = car.fuel === 'electrico';
  const versions = versionsFor(car);
  const versionCount = versions.length;
  const refVersion = versions.find((v) => v.reference) ?? versions[0];
  const minVersionPrice = Math.min(...versions.map((v) => v.price));
  const maxVersionPrice = Math.max(...versions.map((v) => v.price));

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const finance = useMemo(
    () =>
      computeFinance(car.listPrice, {
        downPct: 20,
        term: 60,
        monthlyRatePct: 1.42,
        residualPct: 0,
        includeInsurance: true,
        insurancePct: 3.5,
      }),
    [car.listPrice],
  );
  const tco = useMemo(
    () =>
      computeTco(car, {
        kmYear: 12_000,
        years: 5,
        gasPrice: 16_377,
        electricityPrice: 991,
        insurancePct: 3.5,
      }),
    [car],
  );

  const maxScore = 10;

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="car-modal" role="dialog" aria-modal="true" aria-labelledby="car-modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar ficha" autoFocus>
          <X size={22} />
        </button>

        <div className="car-modal-hero">
          <img src={car.image} alt={`${car.brand} ${car.model} ${car.version}`} />
          <div className="car-modal-hero-shade" />
          <div className="car-modal-hero-copy">
            <div className="modal-badges">
              <span className="modal-rank">#{String(car.rank).padStart(2, '0')} del Índice Ruta</span>
              <FuelChip car={car} small />
              <span className="modal-body-tag">{BODY_LABELS[car.body]} · {car.year}</span>
            </div>
            <h2 id="car-modal-title">{car.brand} {car.model}</h2>
            <p>{car.version}</p>
          </div>
          <span className="car-img-note">Imagen de referencia · {car.imageCredit}</span>
        </div>

        <div className="car-modal-bar">
          <div className="modal-price">
            <span>Precio de referencia</span>
            <strong>{cop(car.price)}</strong>
            {car.priceNote && <small>{car.priceNote}</small>}
            {car.listPrice > car.price && <small className="modal-list-price">Precio de lista: {cop(car.listPrice)}</small>}
            {versionCount > 1 && minVersionPrice < car.price && (
              <small className="modal-from-price">Gama desde {copCompact(minVersionPrice)} ({versions[0].name})</small>
            )}
          </div>
          <div className="modal-index">
            <div className="modal-index-ring" style={{ ['--p' as string]: `${car.index}%` }}>
              <span><b>{num(car.index, 1)}</b></span>
            </div>
            <div>
              <span className="mini-label">Índice Ruta · sobre 100</span>
              <p>Puesto <strong>#{car.rank}</strong> de {RANKED_CARS.length} · {car.safetyRating}</p>
            </div>
          </div>
          <div className="modal-bar-actions">
            <button className={`btn btn-outline btn-sm ${inCompare ? 'is-on' : ''}`} onClick={() => onToggleCompare(car.id)} aria-pressed={inCompare}>
              {inCompare ? <Check size={16} /> : <GitCompareArrows size={16} />}
              {inCompare ? 'En comparación' : 'Comparar'}
            </button>
            <button className={`btn btn-outline btn-sm ${saved ? 'is-on' : ''}`} onClick={() => onToggleSave(car.id)} aria-pressed={saved}>
              {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              {saved ? 'Guardado' : 'Guardar'}
            </button>
          </div>
        </div>

        {car.promoNote && (
          <div className="promo-banner">
            <Info size={16} /> <span>{car.promoNote}</span>
          </div>
        )}

        <div className="modal-tabs" role="tablist" aria-label="Secciones de la ficha">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              className={tab === t.key ? 'active' : ''}
              onClick={() => setTab(t.key)}
            >
              {t.label}{t.key === 'versiones' ? ` (${versionCount})` : ''}
            </button>
          ))}
        </div>

        <div className="modal-content">
          {tab === 'resumen' && (
            <div className="tab-resumen">
              <div className="verdict-box">
                <span className="mini-label"><Sparkles size={14} /> Veredicto editorial</span>
                <p>{car.verdict}</p>
              </div>
              {versionCount > 1 && (
                <div className="modal-versions-callout">
                  <span className="mvc-icon"><Layers size={20} /></span>
                  <div className="mvc-copy">
                    <span>Este modelo tiene {versionCount} versiones</span>
                    <strong>
                      Desde {copCompact(minVersionPrice)} hasta {copCompact(maxVersionPrice)} · referencia del catálogo:{' '}
                      {refVersion.name}
                    </strong>
                    <p>Mira qué agrega cada escalón y cuánto sube la cuota antes de decidir. También puedes simular cualquier versión.</p>
                  </div>
                  <button className="btn btn-ink btn-sm" onClick={() => setTab('versiones')}>
                    Ver versiones <ArrowRight size={15} />
                  </button>
                </div>
              )}
              <div className="fit-grid">
                <div className="fit-card fit-good">
                  <span><CheckCircle2 size={18} /> Ideal para</span>
                  <p>{car.idealFor}</p>
                </div>
                <div className="fit-card fit-warn">
                  <span><Info size={18} /> Ojo con esto</span>
                  <p>{car.watchOut}</p>
                </div>
              </div>
              <div className="pros-cons">
                <div className="pros-box">
                  <h4><CheckCircle2 size={18} /> A favor</h4>
                  <ul>
                    {car.pros.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
                <div className="cons-box">
                  <h4><X size={18} /> En contra</h4>
                  <ul>
                    {car.cons.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </div>
              <div className="score-bars">
                <h4>Cómo se forma el Índice Ruta</h4>
                {scoreBreakdown(car).map((s) => (
                  <div className="score-bar-row" key={s.key}>
                    <div className="score-bar-label">
                      <span>{s.label}</span>
                      <small>peso {pct(s.weight * 100, 0)}</small>
                    </div>
                    <div className="score-bar-track">
                      <span style={{ width: `${(s.value / maxScore) * 100}%` }} />
                    </div>
                    <b>{num(s.value, 1)}</b>
                  </div>
                ))}
                <p className="score-formula">
                  Índice = Σ (puntaje × peso). Resultado: <strong>{num(car.index, 1)} / 100</strong>. Es una valoración editorial, no una prueba de laboratorio.
                </p>
              </div>
            </div>
          )}

          {tab === 'versiones' && (
            <div className="tab-versiones">
              <VersionExplorer car={car} onSimulate={(carId, version) => onGoFinanceVersion(carId, version)} />
            </div>
          )}

          {tab === 'ficha' && (
            <div className="tab-ficha">
              <div className="spec-card">
                <h4><Gauge size={18} /> Motor y transmisión</h4>
                <dl>
                  <SpecRow label="Motor" value={car.engine} />
                  <SpecRow label="Potencia" value={car.powerLabel ?? `${num(car.powerHp)} hp`} />
                  <SpecRow label="Torque" value={`${num(car.torqueNm)} Nm${car.torqueNote ? ` · ${car.torqueNote}` : ''}`} />
                  {car.displacementCc && <SpecRow label="Cilindrada" value={`${num(car.displacementCc)} c.c.`} />}
                  <SpecRow label="Transmisión" value={car.transmission} />
                  <SpecRow label="Tracción" value={car.traction} />
                  {car.zeroTo100 && <SpecRow label="0–100 km/h" value={`${num(car.zeroTo100, 1)} s`} />}
                </dl>
              </div>

              <div className="spec-card">
                <h4><Zap size={18} /> Energía y autonomía</h4>
                <dl>
                  <SpecRow
                    label="Consumo de referencia"
                    value={`${num(car.consumption, 1)} ${car.consumptionUnit}`}
                  />
                  <SpecRow label="Nota de consumo" value={car.consumptionNote} />
                  {isEv && (
                    <>
                      <SpecRow
                        label="Batería"
                        value={
                          car.brand === 'Tesla'
                            ? `≈${num(car.batteryKwh ?? 0)} kWh LFP (dato de prensa; Tesla no publica la capacidad local)`
                            : `${num(car.batteryKwh ?? 0, 1)} kWh · LFP Blade`
                        }
                      />
                      <SpecRow label="Autonomía" value={`${num(car.rangeKm ?? 0)} km (${car.rangeCycle})`} />
                      <SpecRow label="Carga rápida DC" value={`Hasta ${num(car.dcKw ?? 0)} kW`} />
                      <SpecRow label="Carga en casa AC" value={`Hasta ${num(car.acKw ?? 0, 1)} kW`} />
                    </>
                  )}
                  {car.fuelNote && <SpecRow label="Combustible" value={car.fuelNote} />}
                </dl>
              </div>

              <div className="spec-card">
                <h4><Ruler size={18} /> Dimensiones y espacio</h4>
                <dl>
                  <SpecRow label="Largo × ancho × alto" value={`${num(car.lengthMm)} × ${num(car.widthMm)} × ${num(car.heightMm)} mm`} />
                  <SpecRow label="Distancia entre ejes" value={`${num(car.wheelbaseMm)} mm`} />
                  {car.clearanceMm && <SpecRow label="Despeje del suelo" value={`${num(car.clearanceMm)} mm`} />}
                  <SpecRow label="Baúl" value={`${num(car.trunkL)} L${car.frunkL ? ` + ${num(car.frunkL)} L delanteros` : ''}`} />
                  <SpecRow label="Plazas" value={`${car.seats} pasajeros`} />
                  {car.tankL && !isEv && <SpecRow label="Tanque" value={`${num(car.tankL, 1)} L`} />}
                </dl>
              </div>

              <div className="spec-card spec-card-wide">
                <h4><ShieldCheck size={18} /> Seguridad</h4>
                <dl>
                  <SpecRow label="Airbags" value={`${car.airbags}`} />
                  <SpecRow label="Evaluación" value={car.safetyRating} />
                  <SpecRow label="Nota" value={car.safetyNote} />
                  <SpecRow label="Asistencias" value={car.adas} />
                </dl>
              </div>

              <div className="spec-card spec-card-wide">
                <h4><BadgeCheck size={18} /> Garantía y mantenimiento</h4>
                <dl>
                  <SpecRow label="Garantía" value={car.warranty} />
                  <SpecRow label="Mantenimiento" value={car.maintenance} />
                </dl>
              </div>
            </div>
          )}

          {tab === 'equipo' && (
            <div className="tab-equipo">
              <div className="equip-note">
                <Info size={17} />
                <p>{car.adas}</p>
              </div>
              <div className="equip-grid">
                <div>
                  <h4><ShieldCheck size={18} /> Seguridad y asistencias</h4>
                  <ul className="check-list">
                    {car.safetyFeatures.map((f) => (
                      <li key={f}><Check size={16} /> {f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4><Sparkles size={18} /> Equipamiento y confort</h4>
                  <ul className="check-list">
                    {car.equipment.map((f) => (
                      <li key={f}><Check size={16} /> {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="equip-foot">
                <Fuel size={16} />
                El equipamiento puede variar por lote, color o promoción. Pide que el concesionario te entregue la ficha
                técnica y la cotización con el detalle exacto de la unidad antes de separar.
              </div>
            </div>
          )}

          {tab === 'costos' && (
            <div className="tab-costos">
              <div className="cost-hero-grid">
                <div className="cost-tile dark">
                  <span className="mini-label"><WalletCards size={14} /> Cuota mensual estimada</span>
                  <strong>{cop(finance.totalMonthly)}</strong>
                  <p>Crédito 60 meses · 20% inicial · 1,42% mes vencido · incluye seguro todo riesgo estimado (3,5% anual).</p>
                  <button className="btn btn-signal btn-sm" onClick={() => onGoFinance(car.id)}>
                    Abrir simulador <ArrowRight size={15} />
                  </button>
                </div>
                <div className="cost-tile">
                  <span className="mini-label"><Fuel size={14} /> Uso mensual estimado</span>
                  <strong>{cop(tco.monthly)}</strong>
                  <p>12.000 km/año · Bogotá · 5 años · seguro 3,5% · incluye energía, SOAT, impuesto, mantenimiento y RTM. Sin depreciación.</p>
                  <button className="btn btn-outline btn-sm" onClick={() => onGoCosts(car.id)}>
                    Ajustar supuestos <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div className="cost-breakdown-card">
                <h4>Composición del costo de uso a 5 años</h4>
                <div className="stack-bar" role="img" aria-label="Distribución del costo de uso a 5 años">
                  {tco.segments.map((s) => (
                    <span key={s.label} style={{ width: `${(s.value / tco.totalPeriod) * 100}%`, background: s.color }} title={`${s.label}: ${cop(s.value)}`} />
                  ))}
                </div>
                <div className="stack-legend">
                  {tco.segments.map((s) => (
                    <div key={s.label}>
                      <i style={{ background: s.color }} />
                      <span>{s.label}</span>
                      <b>{cop(s.value)}</b>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cost-mini-grid">
                <div><span>Cuota inicial (20%)</span><strong>{cop(finance.downPayment)}</strong></div>
                <div><span>Monto financiado</span><strong>{cop(finance.loan)}</strong></div>
                <div><span>Intereses totales</span><strong>{cop(finance.interest)}</strong></div>
                <div><span>Costo por km (uso)</span><strong>{cop(Math.round(tco.costPerKm))}</strong></div>
              </div>
              <p className="cost-disclaimer">
                Cifras ilustrativas. La tasa de 1,42% mes vencido (≈18,4% E.A.) es una referencia de mercado con datos de
                la Superfinanciera (nov.–dic. 2026) y varía según tu perfil, entidad, plazo y seguros. El costo de uso no
                incluye depreciación, parqueadero, peajes, multas ni reparaciones fuera de garantía.
              </p>
            </div>
          )}

          {tab === 'fuentes' && (
            <div className="tab-fuentes">
              <h4>Fuentes consultadas para este carro</h4>
              <ul className="source-list">
                {car.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      <span>{s.label}</span>
                      <ExternalLink size={16} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="source-meta">
                <p><strong>Imagen:</strong> {car.imageCredit}. {car.imageNote}</p>
                <p><strong>Precio:</strong> {cop(car.price)} · consultado el 20 de diciembre de 2026. Los precios de lista son sugeridos por la marca o su red y pueden cambiar por promoción, ciudad o lote.</p>
                <p><strong>Consumos y autonomías:</strong> son referencias de fabricante o estimaciones normalizadas; el uso real depende de la altitud, el tráfico, la carga y el estilo de conducción.</p>
              </div>
            </div>
          )}
        </div>

        <div className="modal-sticky-actions">
          <button className="btn btn-ink btn-sm" onClick={() => onGoFinance(car.id)}>
            <Calculator size={16} /> Simular cuota
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => onGoCosts(car.id)}>
            <Fuel size={16} /> Calcular costo de uso
          </button>
          <button className={`btn btn-outline btn-sm ${inCompare ? 'is-on' : ''}`} onClick={() => onToggleCompare(car.id)}>
            {inCompare ? <Check size={16} /> : <GitCompareArrows size={16} />}
            {inCompare ? 'En comparación' : 'Comparar'}
          </button>
        </div>
      </div>
    </div>
  );
}
