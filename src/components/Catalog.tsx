import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CarFront,
  Check,
  Fuel,
  GitCompareArrows,
  Layers,
  LayoutGrid,
  List,
  Radar,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
  Zap,
} from 'lucide-react';
import {
  BODY_LABELS,
  FUEL_LABELS,
  RANKED_CARS,
  type BodyKey,
  type FuelKey,
  type RankedCar,
} from '../data';
import { cop, copCompact, num } from '../lib';
import { versionsFor } from '../versions';

type SortKey = 'indice' | 'precio-asc' | 'precio-desc' | 'eficiencia' | 'baul' | 'potencia';
type UseCaseKey = 'todos' | 'ciudad' | 'familia' | 'carretera' | 'destapado' | 'tecnologia' | 'valor';

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'indice', label: 'Mejor Índice Ruta' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
  { value: 'eficiencia', label: 'Más eficiente (puntaje)' },
  { value: 'baul', label: 'Mayor baúl' },
  { value: 'potencia', label: 'Más potencia' },
];

const RADAR_ALTERNATIVES = [
  { name: 'Chevrolet Onix HB 2027', price: 'Desde $80,83 M', note: 'La versión hatchback del Onix: mismo turbo, 6 airbags y pantalla de 8", con baúl de 303 L. Plan Dual: 0% solo en las cuotas 1 a 12.' },
  { name: 'Kia Sonet 2027', price: 'Desde $88,99 M', note: 'SUV urbana con garantía de 7 años y 6 airbags; más pequeña que Seltos (baúl de 392 L) y con versiones que llegan a $106 M.' },
  { name: 'Chevrolet Spin 2027', price: '$101,99 M', note: 'La opción de 7 puestos del rango: mecánica 1.8 sencilla, gran red de servicio y dinámica justa para el precio.' },
  { name: 'Haval Jolion Top HEV', price: '$119,90 M', note: 'Híbrido autorrecargable de 188 hp, 6 airbags y garantía de 6 años; marca joven y red de servicio en consolidación.' },
  { name: 'Suzuki Jimny GLX AT', price: '$119,49 M', note: '4x4 puro con chasis de largueros; pequeño, ruidoso y con baúl mínimo para el uso diario.' },
  { name: 'Renault Oroch', price: 'Desde $104,79 M', note: 'Pickup de trabajo con versiones 4x4; interior básico y enfoque más comercial que familiar.' },
  { name: 'Kia EV2 Air', price: '$89,99 M', note: 'Eléctrico urbano de Kia; pensado para ciudad y con red de carga pública aún en expansión.' },
  { name: 'Chevrolet Montana', price: '$119,17 M', note: 'Pickup compacta turbo. La marca anuncia 0% por 5 años, pero la campaña no está confirmada en las fichas vigentes de GM Financial.' },
];

const USE_CASES: { value: UseCaseKey; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'ciudad', label: 'Ciudad' },
  { value: 'familia', label: 'Familia' },
  { value: 'carretera', label: 'Carretera' },
  { value: 'destapado', label: 'Destapado' },
  { value: 'tecnologia', label: 'Tecnología' },
  { value: 'valor', label: 'Presupuesto' },
];

const FUEL_FILTERS: { value: 'todos' | FuelKey; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'gasolina', label: 'Gasolina' },
  { value: 'hibrido', label: 'Híbridos' },
  { value: 'mhev', label: 'Mild hybrid' },
  { value: 'electrico', label: 'Eléctricos' },
];

const BODY_FILTERS: { value: 'todos' | BodyKey; label: string }[] = [
  { value: 'todos', label: 'Todas' },
  { value: 'sedan', label: 'Sedán' },
  { value: 'hatch', label: 'Hatchback' },
  { value: 'suv', label: 'SUV' },
];

export const FUEL_COLOR: Record<FuelKey, string> = {
  gasolina: 'var(--blue)',
  hibrido: 'var(--moss)',
  mhev: 'var(--teal)',
  electrico: 'var(--signal)',
};

export function FuelChip({ car, small = false }: { car: RankedCar; small?: boolean }) {
  return (
    <span className={`fuel-chip ${small ? 'is-small' : ''}`} style={{ ['--fc' as string]: FUEL_COLOR[car.fuel] }}>
      <i />
      {car.fuelLabel}
    </span>
  );
}

export function ScoreBadge({ value }: { value: number }) {
  return (
    <span className="score-badge">
      <span>Índice</span> <b>{num(value, 1)}</b>
    </span>
  );
}

interface CarCardProps {
  car: RankedCar;
  compareIds: string[];
  saved: boolean;
  layout: 'grid' | 'list';
  onOpen: (id: string) => void;
  onOpenVersions: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleSave: (id: string) => void;
}

export function CarCard({ car, compareIds, saved, layout, onOpen, onOpenVersions, onToggleCompare, onToggleSave }: CarCardProps) {
  const inCompare = compareIds.includes(car.id);
  const versions = versionsFor(car);
  const minVersionPrice = Math.min(...versions.map((v) => v.price));
  const isEv = car.fuel === 'electrico';
  const metrics = isEv
    ? [
        { label: 'Potencia', value: `${num(car.powerHp)} hp` },
        { label: 'Autonomía', value: `${num(car.rangeKm ?? 0)} km ${car.rangeCycle ?? ''}` },
        { label: 'Baúl', value: `${num(car.trunkL)} L` },
        { label: 'Airbags', value: `${car.airbags}` },
      ]
    : [
        { label: 'Potencia', value: car.powerLabel?.replace(' combinados', '') ?? `${num(car.powerHp)} hp` },
        { label: 'Consumo', value: `${num(car.consumption, 1)} km/L` },
        { label: 'Baúl', value: `${num(car.trunkL)} L` },
        { label: 'Airbags', value: `${car.airbags}` },
      ];
  return (
    <article className={`car-card layout-${layout} ${inCompare ? 'is-compared' : ''}`}>
      <div className="car-media" onClick={() => onOpen(car.id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen(car.id)} aria-label={`Ver ficha de ${car.brand} ${car.model}`}>
        <img src={car.image} alt={`${car.brand} ${car.model} ${car.version}`} loading="lazy" />
        <div className="car-media-top">
          <FuelChip car={car} small />
          <span className="car-rank">#{String(car.rank).padStart(2, '0')}</span>
        </div>
        <div className="car-media-bottom">
          <ScoreBadge value={car.index} />
          <span className="car-year">{car.year}</span>
        </div>
        <span className="car-img-note">Imagen de referencia</span>
      </div>
      <div className="car-body">
        <div className="car-heading">
          <div>
            <span className="car-brand">{car.brand} · {BODY_LABELS[car.body]}</span>
            <h3>{car.model}</h3>
            <p className="car-version">{car.version}</p>
            {versions.length > 1 ? (
              <button className="car-versions-link" onClick={() => onOpenVersions(car.id)}>
                <Layers size={13} /> {versions.length} versiones · desde {copCompact(minVersionPrice)}
              </button>
            ) : (
              <span className="car-versions-link is-static">
                <Layers size={13} /> 1 versión · sin escalones
              </span>
            )}
          </div>
          <div className="car-price-block">
            <strong className="car-price">{copCompact(car.price)}</strong>
            {car.priceNote && <span className="car-price-note">{car.priceNote}</span>}
            {car.listPrice > car.price && <span className="car-list-price">Lista {copCompact(car.listPrice)}</span>}
          </div>
        </div>

        <div className="car-metrics">
          {metrics.map((m) => (
            <div key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>

        <p className="car-verdict">{car.verdict}</p>

        <div className="car-tags">
          {car.tags.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="car-actions">
          <button className="btn btn-ink btn-sm" onClick={() => onOpen(car.id)}>
            Ver ficha <ArrowRight size={15} />
          </button>
          <button
            className={`btn btn-outline btn-sm compare-toggle ${inCompare ? 'is-on' : ''}`}
            onClick={() => onToggleCompare(car.id)}
            aria-pressed={inCompare}
          >
            {inCompare ? <Check size={15} /> : <GitCompareArrows size={15} />}
            {inCompare ? 'En comparación' : 'Comparar'}
          </button>
          <button
            className={`icon-btn save-btn ${saved ? 'is-on' : ''}`}
            onClick={() => onToggleSave(car.id)}
            aria-label={saved ? `Quitar ${car.model} de mi lista` : `Guardar ${car.model} en mi lista`}
            aria-pressed={saved}
            title={saved ? 'Quitar de mi lista' : 'Guardar en mi lista'}
          >
            {saved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
          </button>
        </div>
      </div>
    </article>
  );
}

interface CatalogProps {
  compareIds: string[];
  savedIds: string[];
  savedOnly: boolean;
  setSavedOnly: (v: boolean) => void;
  onOpen: (id: string) => void;
  onOpenVersions: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleSave: (id: string) => void;
  onNav: (id: string) => void;
}

export function Catalog({ compareIds, savedIds, savedOnly, setSavedOnly, onOpen, onOpenVersions, onToggleCompare, onToggleSave, onNav }: CatalogProps) {
  const [query, setQuery] = useState('');
  const [body, setBody] = useState<'todos' | BodyKey>('todos');
  const [fuel, setFuel] = useState<'todos' | FuelKey>('todos');
  const [useCase, setUseCase] = useState<UseCaseKey>('todos');
  const [budget, setBudget] = useState(120);
  const [sort, setSort] = useState<SortKey>('indice');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState<boolean>(() => typeof window !== 'undefined' && window.innerWidth > 1020);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = RANKED_CARS.filter((car) => {
      if (savedOnly && !savedIds.includes(car.id)) return false;
      if (body !== 'todos' && car.body !== body) return false;
      if (fuel !== 'todos' && car.fuel !== fuel) return false;
      if (useCase !== 'todos' && !car.useCases.includes(useCase)) return false;
      if (car.price > budget * 1_000_000) return false;
      if (q) {
        const haystack = `${car.brand} ${car.model} ${car.version} ${car.fuelLabel} ${car.tags.join(' ')} ${car.verdict}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'precio-asc':
          return a.price - b.price;
        case 'precio-desc':
          return b.price - a.price;
        case 'eficiencia':
          return b.scores.eficiencia - a.scores.eficiencia || a.index - b.index;
        case 'baul':
          return b.trunkL - a.trunkL;
        case 'potencia':
          return b.powerHp - a.powerHp;
        default:
          return a.rank - b.rank;
      }
    });
    return list;
  }, [query, body, fuel, useCase, budget, sort, savedOnly, savedIds]);

  const activeFilters = [
    body !== 'todos',
    fuel !== 'todos',
    useCase !== 'todos',
    budget < 120,
    savedOnly,
    query.trim() !== '',
  ].filter(Boolean).length;

  const reset = () => {
    setQuery('');
    setBody('todos');
    setFuel('todos');
    setUseCase('todos');
    setBudget(120);
    setSort('indice');
    setSavedOnly(false);
  };

  return (
    <section id="catalogo" className="section catalog-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="mini-label"><SlidersHorizontal size={14} /> Catálogo comparado</span>
            <h2>Los {RANKED_CARS.length} finalistas, sin orden de vitrina</h2>
          </div>
          <p>
            Todos son 0 km, se venden oficialmente en Colombia y tienen al menos una versión entre $49,99 y $120 millones.
            El orden inicial es el Índice Ruta y cada tarjeta muestra la versión de referencia. Toca “N versiones” para ver
            toda la gama, qué agrega cada salto y si vale la pena subir la apuesta.
          </p>
        </div>

        <div className="catalog-toolbar">
          <div className="search-field">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca marca, modelo, versión o etiqueta…"
              aria-label="Buscar en el catálogo"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Limpiar búsqueda">
                <X size={16} />
              </button>
            )}
          </div>
          <div className="toolbar-actions">
            <button
              className={`btn btn-outline btn-sm filter-toggle ${showFilters ? 'is-on' : ''}`}
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
            >
              <SlidersHorizontal size={16} /> Filtros {activeFilters > 0 && <b>{activeFilters}</b>}
            </button>
            <button
              className={`btn btn-outline btn-sm saved-filter ${savedOnly ? 'is-on' : ''}`}
              onClick={() => setSavedOnly(!savedOnly)}
              aria-pressed={savedOnly}
            >
              <Bookmark size={16} /> Mi lista ({savedIds.length})
            </button>
            <label className="select-wrap">
              <span className="sr-only">Ordenar por</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </label>
            <div className="layout-toggle" role="group" aria-label="Vista del catálogo">
              <button className={layout === 'grid' ? 'active' : ''} onClick={() => setLayout('grid')} aria-label="Vista de cuadrícula" aria-pressed={layout === 'grid'}>
                <LayoutGrid size={17} />
              </button>
              <button className={layout === 'list' ? 'active' : ''} onClick={() => setLayout('list')} aria-label="Vista de lista" aria-pressed={layout === 'list'}>
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className={`filter-panel ${showFilters ? 'is-open' : ''}`}>
          <div className="filter-group">
            <span className="filter-label">Carrocería</span>
            <div className="chip-row">
              {BODY_FILTERS.map((b) => (
                <button key={b.value} className={`filter-chip ${body === b.value ? 'is-active' : ''}`} onClick={() => setBody(b.value)} aria-pressed={body === b.value}>
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">Motorización</span>
            <div className="chip-row">
              {FUEL_FILTERS.map((f) => (
                <button key={f.value} className={`filter-chip ${fuel === f.value ? 'is-active' : ''}`} onClick={() => setFuel(f.value)} aria-pressed={fuel === f.value}>
                  {f.value !== 'todos' && <i style={{ background: FUEL_COLOR[f.value as FuelKey] }} />}
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group filter-budget">
            <span className="filter-label">Presupuesto máximo: <b>{cop(budget * 1_000_000)}</b></span>
            <div className="range-wrap">
              <input
                type="range"
                min={45}
                max={120}
                step={1}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                aria-label="Presupuesto máximo en millones de pesos"
              />
              <div className="range-ends"><span>$45 M</span><span>$120 M</span></div>
            </div>
          </div>
          <div className="filter-group filter-usecase">
            <span className="filter-label">¿Para qué lo necesitas?</span>
            <div className="chip-row">
              {USE_CASES.map((u) => (
                <button key={u.value} className={`filter-chip ${useCase === u.value ? 'is-active' : ''}`} onClick={() => setUseCase(u.value)} aria-pressed={useCase === u.value}>
                  {u.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="catalog-meta">
          <p>
            <strong>{filtered.length}</strong> {filtered.length === 1 ? 'carro cumple' : 'carros cumplen'} tus filtros
            {budget < 120 && <> · presupuesto hasta {copCompact(budget * 1_000_000)}</>}
            {savedOnly && <> · mostrando solo tu lista</>}
          </p>
          {activeFilters > 0 && (
            <button className="link-btn" onClick={reset}>
              <RotateCcw size={14} /> Limpiar filtros
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><CarFront size={30} /></div>
            <h3>Con esos filtros no queda ningún finalista</h3>
            <p>
              {savedOnly && savedIds.length === 0
                ? 'Tu lista está vacía. Toca el marcador en cualquier carro para guardarlo y verlo aquí.'
                : 'Prueba a subir el presupuesto, quitar una motorización o limpiar la búsqueda.'}
            </p>
            <div className="empty-actions">
              <button className="btn btn-ink" onClick={reset}><RotateCcw size={16} /> Limpiar filtros</button>
              <button className="btn btn-outline" onClick={() => onNav('asistente')}><Zap size={16} /> Usar el asistente</button>
            </div>
          </div>
        ) : (
          <div className={`car-grid layout-${layout}`}>
            {filtered.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                compareIds={compareIds}
                saved={savedIds.includes(car.id)}
                layout={layout}
                onOpen={onOpen}
                onOpenVersions={onOpenVersions}
                onToggleCompare={onToggleCompare}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}

        <div className="catalog-footnote">
          <Fuel size={16} />
          <p>
            <strong>Cómo leer el Índice Ruta:</strong> es una síntesis editorial ponderada (valor 25%, seguridad 20%,
            confiabilidad 20%, eficiencia 15%, tecnología 10%, practicidad 10%) construida con fichas oficiales,
            pruebas independientes y datos de mercado. No es una medición de laboratorio ni una recomendación financiera.
            Los precios son de referencia a diciembre de 2026 y cambian por ciudad, promoción y disponibilidad.
          </p>
        </div>

        <div className="alt-radar">
          <div className="alt-radar-head">
            <div>
              <span className="mini-label"><Radar size={14} /> También en el radar</span>
              <h3>Otras 8 opciones que merecen una prueba</h3>
            </div>
            <p>
              Quedaron fuera del top {RANKED_CARS.length} por precio, equipamiento, red de servicio o enfoque muy específico, pero
              están en el rango y son alternativas reales. Precios de referencia a diciembre de 2026.
            </p>
          </div>
          <div className="alt-grid">
            {RADAR_ALTERNATIVES.map((alt) => (
              <div className="alt-card" key={alt.name}>
                <strong>{alt.name}</strong>
                <span>{alt.price}</span>
                <p>{alt.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
