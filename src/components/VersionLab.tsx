import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Info,
  Layers,
  Minus,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { RANKED_CARS, type RankedCar } from '../data';
import { UPGRADE_LABELS, versionsFor, type CarVersion } from '../versions';
import { computeFinance, cop, copCompact } from '../lib';

export const BUDGET_LIMIT = 120_000_000;

const REF_CREDIT = {
  downPct: 20,
  term: 60,
  monthlyRatePct: 1.42,
  residualPct: 0,
  includeInsurance: false,
  insurancePct: 3.5,
};

export const referenceMonthly = (price: number): number => computeFinance(price, REF_CREDIT).payment;

interface VersionExplorerProps {
  car: RankedCar;
  initialVersionId?: string;
  onSimulate?: (carId: string, version: CarVersion) => void;
}

export function VersionExplorer({ car, initialVersionId, onSimulate }: VersionExplorerProps) {
  const versions = useMemo(() => versionsFor(car), [car]);
  const ref = versions.find((v) => v.reference) ?? versions[0];
  const initial = versions.find((v) => v.id === initialVersionId)?.id ?? ref.id;
  const [selectedId, setSelectedId] = useState(initial);

  useEffect(() => {
    setSelectedId(initial);
  }, [car.id, initial]);

  const idx = Math.max(
    0,
    versions.findIndex((v) => v.id === selectedId),
  );
  const selected = versions[idx];
  const prev = idx > 0 ? versions[idx - 1] : undefined;
  const next = idx < versions.length - 1 ? versions[idx + 1] : undefined;
  const entry = versions[0];
  const min = Math.min(...versions.map((v) => v.price));
  const max = Math.max(...versions.map((v) => v.price));
  const inRange = versions.filter((v) => v.price <= BUDGET_LIMIT).length;

  const selMonthly = referenceMonthly(selected.price);
  const prevMonthly = prev ? referenceMonthly(prev.price) : 0;
  const entryMonthly = referenceMonthly(entry.price);
  const jump = prev ? selected.price - prev.price : 0;
  const jumpMonthly = prev ? selMonthly - prevMonthly : 0;
  const cumulative = idx > 0 ? selected.price - entry.price : 0;
  const cumulativeMonthly = idx > 0 ? selMonthly - entryMonthly : 0;

  const VerdictIcon =
    selected.upgrade === 'sube' ? TrendingUp : selected.upgrade === 'depende' ? Info : selected.upgrade === 'no' ? Minus : Layers;

  return (
    <div className="vexplorer">
      <div className="vexplorer-top">
        <div>
          <span className="mini-label">
            <Layers size={14} /> {versions.length} {versions.length === 1 ? 'versión' : 'versiones'} · gama completa
          </span>
          <h3>
            {car.brand} {car.model}
          </h3>
          <p>
            Desde <strong>{copCompact(min)}</strong> hasta <strong>{copCompact(max)}</strong> · {inRange}{' '}
            {inRange === 1 ? 'versión dentro' : 'versiones dentro'} de $120 M. La ficha técnica, el Índice Ruta y el TCO del
            catálogo corresponden a la versión de referencia: <strong>{ref.name}</strong>.
          </p>
        </div>
        <div className="vstep-nav" aria-label="Mover entre versiones">
          <button
            className="btn btn-outline btn-sm"
            disabled={!prev}
            onClick={() => prev && setSelectedId(prev.id)}
            title={prev ? `Bajar a ${prev.name}` : 'Ya estás en la versión de entrada'}
          >
            <ArrowDownRight size={16} /> Bajar un escalón
          </button>
          <button
            className="btn btn-ink btn-sm"
            disabled={!next}
            onClick={() => next && setSelectedId(next.id)}
            title={next ? `Subir a ${next.name}` : 'Ya estás en la versión tope'}
          >
            Subir la apuesta <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      <div className="vrail" role="tablist" aria-label={`Versiones de ${car.brand} ${car.model}`}>
        {versions.map((v, i) => {
          const p = versions[i - 1];
          const d = p ? v.price - p.price : 0;
          const isOut = v.price > BUDGET_LIMIT;
          return (
            <button
              key={v.id}
              role="tab"
              aria-selected={v.id === selected.id}
              className={`vstep ${v.id === selected.id ? 'is-active' : ''} ${isOut ? 'is-out' : ''}`}
              onClick={() => setSelectedId(v.id)}
            >
              <span className="vstep-top">
                <span className="vstep-num">{String(i + 1).padStart(2, '0')}</span>
                {v.reference && <span className="vstep-tag">Referencia</span>}
                {isOut && <span className="vstep-tag is-out">Fuera de rango</span>}
              </span>
              <strong className="vstep-name">{v.name}</strong>
              <span className="vstep-price">{copCompact(v.price)}</span>
              <span className={`vstep-delta ${p ? '' : 'is-base'}`}>
                {p ? `+${copCompact(d)} vs. anterior` : 'Precio de entrada'}
              </span>
              <span className="vstep-bar" aria-hidden="true" style={{ width: `${inRange > 1 ? Math.max(18, ((v.price - min) / Math.max(1, max - min)) * 100) : 100}%` }} />
            </button>
          );
        })}
      </div>

      <div className="vdetail">
        <div className="vdetail-head">
          <div className="vdetail-head-copy">
            <span className="vdetail-kicker">
              Versión {idx + 1} de {versions.length} · {UPGRADE_LABELS[selected.upgrade]}
            </span>
            <h4>{selected.name}</h4>
            <p>{selected.tagline}</p>
          </div>
          <div className="vdetail-price">
            <span>Precio de lista</span>
            <strong>{cop(selected.price)}</strong>
            {selected.priceNote && <small>{selected.priceNote}</small>}
          </div>
        </div>

        <div className="vjump-stats">
          <div>
            <span>Salto vs. versión anterior</span>
            <strong>{prev ? `+${cop(jump)}` : '—'}</strong>
            <small>{prev ? `+${cop(Math.round(jumpMonthly))}/mes con crédito de referencia` : 'Es la versión de entrada'}</small>
          </div>
          <div>
            <span>Diferencia vs. entrada</span>
            <strong>{idx > 0 ? `+${cop(cumulative)}` : '—'}</strong>
            <small>{idx > 0 ? `+${cop(Math.round(cumulativeMonthly))}/mes frente a ${entry.name}` : `Punto de partida: ${copCompact(entry.price)}`}</small>
          </div>
          <div>
            <span>Cuota estimada de esta versión</span>
            <strong>{cop(Math.round(selMonthly))}/mes</strong>
            <small>20% inicial · 60 meses · 1,42% M.V. · sin seguro</small>
          </div>
        </div>

        <div className="vdetail-grid">
          <div className="vdetail-col">
            <h5>
              <Check size={16} /> {prev ? `Lo que agrega frente a ${prev.name}` : 'Equipamiento de entrada'}
            </h5>
            {selected.adds.length > 0 ? (
              <ul className="vadds">
                {selected.adds.map((a) => (
                  <li key={a}>
                    <Check size={15} /> <span>{a}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="vempty">
                {versions.length === 1
                  ? 'Esta referencia tiene una sola versión: todo el equipamiento viene de serie y no hay escalones que subir.'
                  : 'Es la versión de entrada de la gama: no hay un escalón anterior. Lo que ves es lo que trae de fábrica.'}
              </p>
            )}
            {selected.loses && selected.loses.length > 0 && (
              <div className="vloses">
                <strong>
                  <ArrowDownRight size={15} /> Ojo: pierde o cambia
                </strong>
                <ul>
                  {selected.loses.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="vdetail-col">
            <h5>
              <Sparkles size={16} /> Lo más relevante de esta versión
            </h5>
            <ul className="vhighlights">
              {selected.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`vverdict tone-${selected.upgrade}`}>
          <span className="vverdict-icon">
            <VerdictIcon size={20} />
          </span>
          <div>
            <span className="vverdict-q">¿Vale la pena subir la apuesta?</span>
            <strong>{UPGRADE_LABELS[selected.upgrade]}</strong>
            <p>{selected.upgradeNote}</p>
          </div>
        </div>

        <div className="vdetail-actions">
          {onSimulate && (
            <button className="btn btn-ink btn-sm" onClick={() => onSimulate(car.id, selected)}>
              <Calculator size={16} /> Simular esta versión ({copCompact(selected.price)})
            </button>
          )}
          {next && (
            <button className="btn btn-signal btn-sm" onClick={() => setSelectedId(next.id)}>
              Subir a {next.name} · +{copCompact(next.price - selected.price)} <ArrowUpRight size={16} />
            </button>
          )}
          {!next && versions.length > 1 && (
            <span className="vtop-flag">
              <Check size={15} /> Estás en la versión tope de gama
            </span>
          )}
        </div>
      </div>

      {versions.length > 1 && (
        <div className="vtable-wrap">
          <div className="vtable-head">
            <h5>Todos los saltos, en una tabla</h5>
            <span>Cuota calculada con 20% de inicial, 60 meses y 1,42% M.V., sin seguro.</span>
          </div>
          <div className="table-scroll">
            <table className="vtable">
              <thead>
                <tr>
                  <th>Versión</th>
                  <th>Precio</th>
                  <th>Salto vs. anterior</th>
                  <th>Cuota estimada</th>
                  <th>Qué agrega</th>
                  <th>Veredicto</th>
                </tr>
              </thead>
              <tbody>
                {versions.map((v, i) => {
                  const p = versions[i - 1];
                  const d = p ? v.price - p.price : 0;
                  const m = referenceMonthly(v.price) - (p ? referenceMonthly(p.price) : 0);
                  const isOut = v.price > BUDGET_LIMIT;
                  return (
                    <tr
                      key={v.id}
                      className={`${v.id === selected.id ? 'is-current' : ''} ${isOut ? 'is-out' : ''}`}
                      onClick={() => setSelectedId(v.id)}
                    >
                      <td>
                        <strong>{v.name}</strong>
                        {v.reference && <span className="row-tag">Referencia</span>}
                        {isOut && <span className="row-tag is-out">Fuera de rango</span>}
                      </td>
                      <td>{copCompact(v.price)}</td>
                      <td>{p ? `+${copCompact(d)}` : 'Entrada'}</td>
                      <td>
                        {copCompact(Math.round(referenceMonthly(v.price)))}
                        {p && <small className="vtable-delta">+{copCompact(Math.round(m))}/mes</small>}
                      </td>
                      <td className="vtable-adds">{v.adds.length > 0 ? v.adds.slice(0, 2).join(' · ') : 'Equipamiento de entrada'}</td>
                      <td>
                        <span className={`vpill tone-${v.upgrade}`}>{UPGRADE_LABELS[v.upgrade]}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

interface VersionLabProps {
  onOpen: (id: string) => void;
  onSimulate: (carId: string, version: CarVersion) => void;
}

export function VersionLab({ onOpen, onSimulate }: VersionLabProps) {
  const [carId, setCarId] = useState('toyota-corolla');
  const car = RANKED_CARS.find((c) => c.id === carId) ?? RANKED_CARS[0];
  const totalVersions = RANKED_CARS.reduce((sum, c) => sum + versionsFor(c).length, 0);
  const inRangeVersions = RANKED_CARS.reduce(
    (sum, c) => sum + versionsFor(c).filter((v) => v.price <= BUDGET_LIMIT).length,
    0,
  );

  return (
    <section id="versiones" className="section version-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="mini-label">
              <Layers size={14} /> Escalera de versiones
            </span>
            <h2>No compres la entrada sin ver qué compra el siguiente escalón.</h2>
          </div>
          <p>
            Reunimos las <strong>{totalVersions} versiones</strong> de los {RANKED_CARS.length} modelos del catálogo, con
            precio, salto frente a la versión anterior, equipamiento que agrega y una lectura editorial de si vale la pena
            subir. {inRangeVersions} de ellas caben dentro de $120 M. Toca cualquier escalón para ver el detalle y llévalo
            al simulador de cuota.
          </p>
        </div>

        <div className="vlab-picker">
          <div className="vlab-picker-head">
            <span className="mini-label">
              <Sparkles size={14} /> Elige el modelo que estás mirando
            </span>
            <span className="vlab-picker-note">Los precios son de lista y pueden variar por ciudad, lote o promoción.</span>
          </div>
          <div className="vlab-models" role="group" aria-label="Modelos del catálogo">
            {RANKED_CARS.map((c) => {
              const vs = versionsFor(c);
              const from = Math.min(...vs.map((v) => v.price));
              const active = c.id === car.id;
              return (
                <button
                  key={c.id}
                  className={`vlab-model ${active ? 'is-active' : ''}`}
                  onClick={() => setCarId(c.id)}
                  aria-pressed={active}
                >
                  <span className="vlab-model-rank">#{String(c.rank).padStart(2, '0')}</span>
                  <strong>
                    {c.brand} {c.model}
                  </strong>
                  <small>
                    {vs.length} {vs.length === 1 ? 'versión' : 'versiones'} · desde {copCompact(from)}
                  </small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="vlab-stage">
          <VersionExplorer key={car.id} car={car} onSimulate={onSimulate} />
          <div className="vlab-stage-foot">
            <p>
              <Info size={15} /> El Índice Ruta, el TCO y la ficha técnica del catálogo se calculan sobre la versión de
              referencia de cada modelo. La escalera muestra el resto de la gama para que decidas si el salto de precio
              compensa lo que agrega.
            </p>
            <button className="btn btn-outline btn-sm" onClick={() => onOpen(car.id)}>
              Abrir ficha completa de {car.brand} {car.model} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
