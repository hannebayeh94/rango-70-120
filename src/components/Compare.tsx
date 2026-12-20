import { Fragment, useEffect } from 'react';
import { ArrowRight, Check, GitCompareArrows, Plus, Trash2, X } from 'lucide-react';
import { RANKED_CARS, type RankedCar } from '../data';
import { computeFinance, computeTco, cop, copCompact, firstYearTax, num } from '../lib';
import { FuelChip } from './Catalog';
import { versionsFor } from '../versions';

interface CompareTrayProps {
  cars: RankedCar[];
  onOpenCompare: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenCar: (id: string) => void;
}

export function CompareTray({ cars, onOpenCompare, onRemove, onClear, onOpenCar }: CompareTrayProps) {
  if (cars.length === 0) return null;
  return (
    <div className="compare-tray" role="region" aria-label="Bandeja de comparación">
      <div className="container compare-tray-inner">
        <div className="tray-items">
          <span className="tray-label"><GitCompareArrows size={17} /> Comparador <b>{cars.length}/3</b></span>
          <div className="tray-chips">
            {cars.map((c) => (
              <span className="tray-chip" key={c.id}>
                <button className="tray-chip-name" onClick={() => onOpenCar(c.id)} title="Ver ficha">
                  {c.brand} {c.model}
                </button>
                <button className="tray-chip-x" onClick={() => onRemove(c.id)} aria-label={`Quitar ${c.model}`}>
                  <X size={14} />
                </button>
              </span>
            ))}
            {cars.length < 3 && <span className="tray-hint">Añade hasta {3 - cars.length} más</span>}
          </div>
        </div>
        <div className="tray-actions">
          <button className="tray-clear" onClick={onClear}>Vaciar</button>
          <button className="btn btn-signal btn-sm" onClick={onOpenCompare}>
            Comparar {cars.length} {cars.length === 1 ? 'carro' : 'carros'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

interface CompareModalProps {
  ids: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onAdd: (id: string) => void;
  onClear: () => void;
  onOpenCar: (id: string) => void;
}

interface Row {
  label: string;
  values: (string | null)[];
  best?: 'min' | 'max';
  numeric?: (number | null)[];
  group: string;
}

export function CompareModal({ ids, onClose, onRemove, onAdd, onClear, onOpenCar }: CompareModalProps) {
  const cars = ids.map((id) => RANKED_CARS.find((c) => c.id === id)).filter(Boolean) as RankedCar[];

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (cars.length === 0) return null;

  const defaultValue = 16_377;
  const tcoMonthly = (c: RankedCar) =>
    computeTco(c, { kmYear: 12_000, years: 5, gasPrice: defaultValue, electricityPrice: 991, insurancePct: 3.5 }).monthly;
  const financeMonthly = (c: RankedCar) =>
    computeFinance(c.listPrice, { downPct: 20, term: 60, monthlyRatePct: 1.42, residualPct: 0, includeInsurance: true, insurancePct: 3.5 }).totalMonthly;

  const groups: { name: string; rows: Row[] }[] = [
    {
      name: 'Precio y veredicto',
      rows: [
        { label: 'Precio de referencia', group: '', values: cars.map((c) => cop(c.price)), numeric: cars.map((c) => c.price), best: 'min' },
        { label: 'Versión de referencia', group: '', values: cars.map((c) => c.version) },
        {
          label: 'Versiones de la gama',
          group: '',
          values: cars.map((c) => {
            const vs = versionsFor(c);
            const from = Math.min(...vs.map((v) => v.price));
            const to = Math.max(...vs.map((v) => v.price));
            return `${vs.length} ${vs.length === 1 ? 'versión' : 'versiones'} · ${copCompact(from)}–${copCompact(to)}`;
          }),
        },
        { label: 'Índice Ruta', group: '', values: cars.map((c) => `${num(c.index, 1)} / 100`), numeric: cars.map((c) => c.index), best: 'max' },
        { label: 'Puntaje valor por dinero', group: '', values: cars.map((c) => `${num(c.scores.valor, 1)} / 10`), numeric: cars.map((c) => c.scores.valor), best: 'max' },
        { label: 'Puntaje seguridad', group: '', values: cars.map((c) => `${num(c.scores.seguridad, 1)} / 10`), numeric: cars.map((c) => c.scores.seguridad), best: 'max' },
        { label: 'Puntaje confiabilidad', group: '', values: cars.map((c) => `${num(c.scores.confiabilidad, 1)} / 10`), numeric: cars.map((c) => c.scores.confiabilidad), best: 'max' },
        { label: 'Puntaje eficiencia', group: '', values: cars.map((c) => `${num(c.scores.eficiencia, 1)} / 10`), numeric: cars.map((c) => c.scores.eficiencia), best: 'max' },
        { label: 'Puntaje tecnología', group: '', values: cars.map((c) => `${num(c.scores.tecnologia, 1)} / 10`), numeric: cars.map((c) => c.scores.tecnologia), best: 'max' },
        { label: 'Puntaje practicidad', group: '', values: cars.map((c) => `${num(c.scores.practicidad, 1)} / 10`), numeric: cars.map((c) => c.scores.practicidad), best: 'max' },
      ],
    },
    {
      name: 'Mecánica y energía',
      rows: [
        { label: 'Motor', group: '', values: cars.map((c) => c.engine) },
        { label: 'Potencia', group: '', values: cars.map((c) => c.powerLabel ?? `${num(c.powerHp)} hp`), numeric: cars.map((c) => c.powerHp), best: 'max' },
        { label: 'Torque', group: '', values: cars.map((c) => `${num(c.torqueNm)} Nm`) },
        { label: 'Transmisión', group: '', values: cars.map((c) => c.transmission) },
        { label: 'Tracción', group: '', values: cars.map((c) => c.traction) },
        { label: 'Consumo de referencia', group: '', values: cars.map((c) => `${num(c.consumption, 1)} ${c.consumptionUnit}`) },
        { label: 'Autonomía', group: '', values: cars.map((c) => (c.rangeKm ? `${num(c.rangeKm)} km ${c.rangeCycle ?? ''}` : null)) },
        { label: 'Batería', group: '', values: cars.map((c) => (c.batteryKwh ? `${num(c.batteryKwh, 1)} kWh` : null)) },
        { label: '0–100 km/h', group: '', values: cars.map((c) => (c.zeroTo100 ? `${num(c.zeroTo100, 1)} s` : null)) },
      ],
    },
    {
      name: 'Espacio y dimensiones',
      rows: [
        { label: 'Baúl', group: '', values: cars.map((c) => `${num(c.trunkL)} L${c.frunkL ? ` + ${num(c.frunkL)} L` : ''}`), numeric: cars.map((c) => c.trunkL), best: 'max' },
        { label: 'Largo', group: '', values: cars.map((c) => `${num(c.lengthMm)} mm`), numeric: cars.map((c) => c.lengthMm), best: 'min' },
        { label: 'Ancho', group: '', values: cars.map((c) => `${num(c.widthMm)} mm`) },
        { label: 'Alto', group: '', values: cars.map((c) => `${num(c.heightMm)} mm`) },
        { label: 'Distancia entre ejes', group: '', values: cars.map((c) => `${num(c.wheelbaseMm)} mm`), numeric: cars.map((c) => c.wheelbaseMm), best: 'max' },
        { label: 'Despeje del suelo', group: '', values: cars.map((c) => (c.clearanceMm ? `${num(c.clearanceMm)} mm` : null)), numeric: cars.map((c) => c.clearanceMm ?? null), best: 'max' },
        { label: 'Plazas', group: '', values: cars.map((c) => `${c.seats}`) },
      ],
    },
    {
      name: 'Seguridad y respaldo',
      rows: [
        { label: 'Airbags', group: '', values: cars.map((c) => `${c.airbags}`), numeric: cars.map((c) => c.airbags), best: 'max' },
        { label: 'Evaluación de seguridad', group: '', values: cars.map((c) => c.safetyRating) },
        { label: 'Asistencias (ADAS)', group: '', values: cars.map((c) => c.adas) },
        { label: 'Garantía', group: '', values: cars.map((c) => c.warranty) },
        { label: 'Mantenimiento', group: '', values: cars.map((c) => c.maintenance) },
      ],
    },
    {
      name: 'Cuentas claras (estimadas)',
      rows: [
        { label: 'SOAT anual 2026', group: '', values: cars.map((c) => cop(c.soat)), numeric: cars.map((c) => c.soat), best: 'min' },
        { label: 'Impuesto vehicular año 1 (est.)', group: '', values: cars.map((c) => cop(firstYearTax(c))), numeric: cars.map((c) => firstYearTax(c)), best: 'min' },
        { label: 'Cuota crédito 60 meses (20% inicial + seguro)', group: '', values: cars.map((c) => cop(financeMonthly(c))), numeric: cars.map((c) => financeMonthly(c)), best: 'min' },
        { label: 'Costo de uso mensual (12.000 km/año, 5 años)', group: '', values: cars.map((c) => cop(tcoMonthly(c))), numeric: cars.map((c) => tcoMonthly(c)), best: 'min' },
        { label: 'Ideal para', group: '', values: cars.map((c) => c.idealFor) },
      ],
    },
  ];

  const available = RANKED_CARS.filter((c) => !ids.includes(c.id));

  return (
    <div className="modal-backdrop compare-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="compare-modal" role="dialog" aria-modal="true" aria-labelledby="compare-title">
        <div className="compare-head">
          <div>
            <span className="mini-label"><GitCompareArrows size={14} /> Comparador cara a cara</span>
            <h2 id="compare-title">Ponlos al lado y que hablen los datos</h2>
          </div>
          <div className="compare-head-actions">
            {cars.length < 3 && (
              <label className="select-wrap add-compare-select">
                <Plus size={16} />
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) onAdd(e.target.value);
                  }}
                  aria-label="Añadir otro carro a la comparación"
                >
                  <option value="">Añadir carro…</option>
                  {available.map((c) => (
                    <option key={c.id} value={c.id}>{c.brand} {c.model} · {copCompact(c.price)}</option>
                  ))}
                </select>
              </label>
            )}
            <button className="btn btn-outline btn-sm" onClick={onClear}><Trash2 size={15} /> Vaciar</button>
            <button className="icon-btn modal-inline-close" onClick={onClose} aria-label="Cerrar comparador" autoFocus><X size={20} /></button>
          </div>
        </div>

        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="compare-feature-col">Característica</th>
                {cars.map((c) => (
                  <th key={c.id}>
                    <div className="compare-car-head">
                      <div className="compare-car-img">
                        <img src={c.image} alt={`${c.brand} ${c.model}`} />
                        <span className="car-rank">#{String(c.rank).padStart(2, '0')}</span>
                      </div>
                      <button className="compare-remove" onClick={() => onRemove(c.id)} aria-label={`Quitar ${c.model}`}><X size={14} /></button>
                      <FuelChip car={c} small />
                      <strong>{c.brand} {c.model}</strong>
                      <span>{c.version}</span>
                      <b className="compare-price">{copCompact(c.price)}</b>
                      <button className="link-btn" onClick={() => onOpenCar(c.id)}>Ver ficha <ArrowRight size={14} /></button>
                    </div>
                  </th>
                ))}
                {cars.length < 3 && (
                  <th className="compare-empty-col">
                    <div className="compare-empty-slot">
                      <Plus size={22} />
                      <span>Agrega otro carro arriba para comparar</span>
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.name}>
                  <tr className="group-row">
                    <td colSpan={cars.length + (cars.length < 3 ? 2 : 1)}>{group.name}</td>
                  </tr>
                  {group.rows.map((row) => {
                    let bestIdx = -1;
                    if (row.numeric && row.best) {
                      const valid = row.numeric.map((n, i) => ({ n, i })).filter((x) => x.n !== null) as { n: number; i: number }[];
                      if (valid.length > 1) {
                        const target = row.best === 'min' ? Math.min(...valid.map((v) => v.n)) : Math.max(...valid.map((v) => v.n));
                        const winners = valid.filter((v) => v.n === target);
                        if (winners.length === 1) bestIdx = winners[0].i;
                      }
                    }
                    return (
                      <tr key={row.label}>
                        <th scope="row" className="compare-feature-col">{row.label}</th>
                        {row.values.map((val, i) => (
                          <td key={i} className={`${bestIdx === i ? 'is-best' : ''} ${row.label === 'Asistencias (ADAS)' || row.label === 'Ideal para' ? 'is-long' : ''}`}>
                            {bestIdx === i && <span className="best-flag"><Check size={12} /> Mejor</span>}
                            {val ?? <span className="no-data">No aplica / sin dato</span>}
                          </td>
                        ))}
                        {cars.length < 3 && <td className="compare-empty-cell" />}
                      </tr>
                    );
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compare-foot">
          <p>
            “Mejor” resalta el valor más conveniente de la fila entre los carros seleccionados (menor precio/costo o mayor puntaje/espacio/potencia).
            Los costos de uso son estimaciones con 12.000 km/año, gasolina de Bogotá, electricidad residencial de $991/kWh, seguro del 3,5% anual y 5 años; no incluyen depreciación.
          </p>
        </div>
      </div>
    </div>
  );
}
