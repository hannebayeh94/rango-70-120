import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CarFront,
  ChevronRight,
  Fuel,
  Menu,
  Route,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { RANKED_CARS, type FuelKey, type RankedCar } from '../data';
import { versionsFor } from '../versions';
import { copCompact, num } from '../lib';

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'versiones', label: 'Versiones' },
  { id: 'asistente', label: 'Asistente' },
  { id: 'financiacion', label: 'Financiación' },
  { id: 'costos', label: 'Costos' },
  { id: 'guia', label: 'Guía' },
  { id: 'fuentes', label: 'Fuentes' },
];

const FUEL_COLOR: Record<FuelKey, string> = {
  gasolina: 'var(--blue)',
  hibrido: 'var(--moss)',
  mhev: 'var(--teal)',
  electrico: 'var(--signal)',
};

export function BrandMark() {
  return (
    <span className="brand" aria-label="Rango 70 a 120">
      <span className="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="38" height="38">
          <rect width="40" height="40" rx="12" fill="var(--ink)" />
          <path d="M9 28.5C13 23 16 24.5 20 20.5C24 16.5 27 18 31 11.5" fill="none" stroke="var(--signal)" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="10" cy="28.5" r="2.8" fill="var(--snow)" />
          <circle cx="31" cy="11.5" r="3.2" fill="var(--snow)" stroke="var(--signal)" strokeWidth="2" />
        </svg>
      </span>
      <span className="brand-text">
        <strong>Rango</strong>
        <small>70–120</small>
      </span>
    </span>
  );
}

interface HeaderProps {
  activeSection: string;
  savedCount: number;
  compareCount: number;
  onNav: (id: string) => void;
  onOpenSaved: () => void;
}

export function Header({ activeSection, savedCount, compareCount, onNav, onOpenSaved }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const go = (id: string) => {
    setOpen(false);
    onNav(id);
  };
  return (
    <header className={`site-header ${activeSection !== 'inicio' ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <button className="brand-btn" onClick={() => go('inicio')} aria-label="Ir al inicio">
          <BrandMark />
        </button>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="header-save" onClick={onOpenSaved} title="Ver mi lista de guardados" aria-label={`Ver mi lista de guardados (${savedCount})`}>
            <Bookmark size={17} />
            <span>Mi lista</span>
            {savedCount > 0 && <b>{savedCount}</b>}
          </button>
          {compareCount > 0 && (
            <span className="header-compare-count" aria-label={`${compareCount} carros en comparación`}>
              {compareCount} en comparación
            </span>
          )}
          <button className="btn btn-signal btn-sm header-cta" onClick={() => go('asistente')}>
            <Sparkles size={16} />
            ¿Cuál me conviene?
          </button>
          <button
            className="mobile-menu-btn"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} className={activeSection === item.id ? 'active' : ''} onClick={() => go(item.id)}>
              {item.label}
              <ChevronRight size={18} />
            </button>
          ))}
          <button className="btn btn-signal" onClick={() => go('asistente')}>
            <Sparkles size={16} /> ¿Cuál me conviene?
          </button>
        </div>
      )}
    </header>
  );
}

const ROAD_SHORT_NAMES: Record<string, string> = {
  'Mazda 2 Sedán': 'Mazda 2',
  'K3 Sedán': 'K3',
  'Onix Sedán': 'Onix',
  'Tiggo 7 Pro': 'Tiggo 7',
};

const BUCKETS = [
  { label: '$45–60 M', min: 45, max: 60 },
  { label: '$60–70 M', min: 60, max: 70 },
  { label: '$70–80 M', min: 70, max: 80 },
  { label: '$80–90 M', min: 80, max: 90 },
  { label: '$90–100 M', min: 90, max: 100 },
  { label: '$100–105 M', min: 100, max: 105 },
  { label: '$105–110 M', min: 105, max: 110 },
  { label: '$110–115 M', min: 110, max: 115 },
  { label: '$115–120 M', min: 115, max: 120.01 },
];

interface PriceRoadProps {
  onOpen: (id: string) => void;
  onCompare: (id: string) => void;
  compareIds: string[];
  onGoCatalog: () => void;
}

export function PriceRoad({ onOpen, onCompare, compareIds, onGoCatalog }: PriceRoadProps) {
  const [activeId, setActiveId] = useState('toyota-corolla');
  const active = RANKED_CARS.find((c) => c.id === activeId) ?? RANKED_CARS[0];
  const sorted = [...RANKED_CARS].sort((a, b) => a.price - b.price);
  const maxCount = Math.max(...BUCKETS.map((b) => sorted.filter((c) => c.price / 1e6 >= b.min && c.price / 1e6 < b.max).length));
  return (
    <div className="road-card">
      <div className="road-head">
        <div>
          <span className="mini-label">
            <Route size={14} /> Mapa de precios
          </span>
          <h2>{RANKED_CARS.length} finalistas, de $49,99 a $120 M</h2>
        </div>
        <span className="road-count">
          <CarFront size={15} /> {RANKED_CARS.length} carros
        </span>
      </div>

      <div className="road-scroll">
        <div className="road-chart" style={{ ['--max-count' as string]: maxCount }}>
          {BUCKETS.map((bucket) => {
            const items = sorted.filter((c) => c.price / 1e6 >= bucket.min && c.price / 1e6 < bucket.max);
            return (
              <div className="road-col" key={bucket.label}>
                <div className="road-col-count">{items.length > 0 ? items.length : '—'}</div>
                <div className="road-col-stack">
                  {items.map((car) => (
                    <button
                      key={car.id}
                      className={`road-chip ${activeId === car.id ? 'is-active' : ''}`}
                      style={{ ['--chip-color' as string]: FUEL_COLOR[car.fuel] }}
                      onMouseEnter={() => setActiveId(car.id)}
                      onFocus={() => setActiveId(car.id)}
                      onClick={() => {
                        setActiveId(car.id);
                        onOpen(car.id);
                      }}
                      title={`${car.brand} ${car.model} ${car.version} · ${copCompact(car.price)}`}
                    >
                      <span className="road-chip-rank">{String(car.rank).padStart(2, '0')}</span>
                      <span className="road-chip-name">{ROAD_SHORT_NAMES[car.model] ?? car.model}</span>
                      <span className="road-chip-price">{copCompact(car.price, 1)}</span>
                    </button>
                  ))}
                  {items.length === 0 && <span className="road-empty">Sin finalistas</span>}
                </div>
                <div className="road-col-label">{bucket.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="road-legend" aria-label="Convenciones de color">
        <span><i style={{ background: FUEL_COLOR.gasolina }} /> Gasolina</span>
        <span><i style={{ background: FUEL_COLOR.hibrido }} /> Híbrido</span>
        <span><i style={{ background: FUEL_COLOR.mhev }} /> Mild hybrid</span>
        <span><i style={{ background: FUEL_COLOR.electrico }} /> Eléctrico</span>
      </div>

      <div className="road-preview">
        <div className="road-preview-main">
          <span className="road-preview-rank">#{String(active.rank).padStart(2, '0')} · Índice {num(active.index, 1)}</span>
          <strong>{active.brand} {active.model}</strong>
          <span>{active.version} · {active.fuelLabel}</span>
        </div>
        <div className="road-preview-side">
          <div className="road-preview-price">{copCompact(active.price)}</div>
          <div className="road-preview-actions">
            <button className="btn btn-signal btn-sm" onClick={() => onOpen(active.id)}>
              Ver ficha <ArrowRight size={15} />
            </button>
            <button
              className={`icon-btn ${compareIds.includes(active.id) ? 'is-on' : ''}`}
              onClick={() => onCompare(active.id)}
              aria-label={`${compareIds.includes(active.id) ? 'Quitar de' : 'Añadir a'} comparación`}
              title="Añadir a comparación"
            >
              {compareIds.includes(active.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>
          </div>
        </div>
      </div>
      <button className="road-more" onClick={onGoCatalog}>
        Ver catálogo completo con filtros <ArrowRight size={15} />
      </button>
    </div>
  );
}

interface HeroProps {
  onOpen: (id: string) => void;
  onCompare: (id: string) => void;
  compareIds: string[];
  onNav: (id: string) => void;
}

export function Hero({ onOpen, onCompare, compareIds, onNav }: HeroProps) {
  const totalVersions = RANKED_CARS.reduce((sum, c) => sum + versionsFor(c).length, 0);
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fadeLine" x1="0" x2="1">
              <stop offset="0" stopColor="var(--signal)" stopOpacity="0" />
              <stop offset="0.35" stopColor="var(--signal)" stopOpacity="0.9" />
              <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#1f4fe0" stopOpacity="0.5" />
              <stop offset="1" stopColor="#1f4fe0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="1120" cy="180" r="520" fill="url(#glow)" />
          <g fill="none" stroke="rgba(232,238,234,0.07)" strokeWidth="1.2">
            <path d="M-80 610 C 220 520 360 620 640 530 S 1100 420 1520 500" />
            <path d="M-80 550 C 220 460 380 560 660 470 S 1120 360 1520 440" />
            <path d="M-80 490 C 240 400 390 490 670 410 S 1130 300 1520 380" />
            <path d="M-80 430 C 250 350 400 420 690 350 S 1140 240 1520 320" />
            <path d="M-80 370 C 260 300 420 350 710 290 S 1150 180 1520 260" />
          </g>
          <path d="M-40 720 C 260 640 420 700 700 610 S 1140 500 1500 570" fill="none" stroke="url(#fadeLine)" strokeWidth="2.5" strokeDasharray="4 14" strokeLinecap="round" />
        </svg>
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="pulse-dot" /> Investigación independiente · Colombia · corte 20 dic 2026
          </p>
          <h1>
            70 a 120 millones.
            <br />
            <span>Tu próximo carro</span> empieza aquí.
          </h1>
          <p className="hero-lead">
            {RANKED_CARS.length} finalistas —con urbanos desde $49,99 M—, {totalVersions} versiones comparadas y las cuentas
            completas: cuota, SOAT, seguro, impuesto, mantenimiento y energía. Sin vitrina, sin comisión y sin letra menuda.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-signal btn-lg" onClick={() => onNav('catalogo')}>
              Ver los {RANKED_CARS.length} finalistas <ArrowRight size={18} />
            </button>
            <button className="btn btn-ghost-light btn-lg" onClick={() => onNav('asistente')}>
              <Sparkles size={17} /> ¿Cuál me conviene?
            </button>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>{RANKED_CARS.length}</dt>
              <dd>finalistas evaluados</dd>
            </div>
            <div>
              <dt>{totalVersions}</dt>
              <dd>versiones comparadas</dd>
            </div>
            <div>
              <dt>6</dt>
              <dd>criterios con peso público</dd>
            </div>
          </dl>
        </div>
        <PriceRoad onOpen={onOpen} onCompare={onCompare} compareIds={compareIds} onGoCatalog={() => onNav('catalogo')} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Veredicto rápido + contexto de mercado                            */
/* ------------------------------------------------------------------ */

interface VerdictProps {
  onOpen: (id: string) => void;
  onNav: (id: string) => void;
}

const QUICK_PICKS = [
  {
    id: 'tesla-model-y',
    eyebrow: 'Mejor Índice Ruta',
    title: 'Tesla Model Y RWD',
    text: 'Índice 90,0/100. Con el bono de contado de diciembre queda en $107,99 M: 466 km WLTP, Autopilot, 854 L de baúl y el costo por km más bajo si cargas en casa.',
    tone: 'ink',
  },
  {
    id: 'toyota-yaris',
    eyebrow: 'Mejor por menos de $90 M',
    title: 'Toyota Yaris HEV XL',
    text: 'Índice 88,0/100. Híbrido de 23,5 km/L, 7 airbags, Toyota Safety Sense 3.0 y garantía de 5 años por $89,9 M. Su baúl de 270 L es el precio a pagar.',
    tone: 'blue',
  },
  {
    id: 'suzuki-swift',
    eyebrow: 'Mejor por menos de $70 M',
    title: 'Suzuki Swift GL MT',
    text: 'Índice 87,4/100. Híbrido ligero de 80 hp y 22,5 km/L, 6 airbags y ADAS completo desde la versión GL. La GLX AT suma punto ciego y pantalla de 9" por $13 M más.',
    tone: 'signal',
  },
];

export function Verdict({ onOpen, onNav }: VerdictProps) {
  const miniStats = [
    { value: '1 de 2', label: 'de los 20 modelos más vendidos en 2026 cuesta menos de $100 M', source: 'La República, nov. 2026' },
    { value: '60,6%', label: 'del mercado liviano fueron SUV en el primer semestre de 2026', source: 'Autocosmos, sep. 2026' },
    { value: '50,6%', label: 'de los vehículos nuevos matriculados en agosto de 2026 fueron electrificados', source: 'FullCarro / Ley de Rescate' },
  ];
  return (
    <section className="verdict" aria-label="Veredicto rápido y contexto">
      <div className="container">
        <div className="verdict-head">
          <div>
            <span className="mini-label"><Sparkles size={14} /> Veredicto en 30 segundos</span>
            <h2>Si tuvieras que decidir hoy</h2>
          </div>
          <p>
            No existe “el mejor carro” en abstracto. Estos tres ganan según lo que más pesa en tu bolsillo: costo total,
            seguridad y tecnología. Después ajustas con el asistente.
          </p>
        </div>
        <div className="quick-picks">
          {QUICK_PICKS.map((pick, i) => {
            const car = RANKED_CARS.find((c) => c.id === pick.id) as RankedCar;
            return (
              <button key={pick.id} className={`quick-pick tone-${pick.tone}`} onClick={() => onOpen(pick.id)}>
                <span className="quick-num">0{i + 1}</span>
                <span className="quick-eyebrow">{pick.eyebrow}</span>
                <strong>{pick.title}</strong>
                <span className="quick-text">{pick.text}</span>
                <span className="quick-foot">
                  <span>{copCompact(car.price)} · Índice {num(car.index, 1)}</span>
                  <span className="quick-go">Ver ficha <ArrowRight size={15} /></span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="market-strip">
          {miniStats.map((s) => (
            <div className="market-stat" key={s.value}>
              <strong>{s.value}</strong>
              <p>{s.label}</p>
              <small>{s.source}</small>
            </div>
          ))}
          <button className="market-cta" onClick={() => onNav('guia')}>
            <Zap size={19} />
            <span>
              <strong>¿Y el contexto 2027?</strong>
              IVA del 19% a eléctricos e híbridos desde 2028 y otros cambios que debes conocer.
            </span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
