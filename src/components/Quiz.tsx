import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Building2,
  CalendarClock,
  Check,
  CircleHelp,
  Clock3,
  Cpu,
  Fuel,
  HandCoins,
  Infinity as InfinityIcon,
  Info,
  Luggage,
  Mountain,
  PlugZap,
  RefreshCw,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { RANKED_CARS } from '../data';
import {
  num,
  recommendCars,
  type QuizAnswers,
  type QuizCharging,
  type QuizHold,
  type QuizPriority,
  type QuizUsage,
} from '../lib';
import { FuelChip } from './Catalog';

interface Option<T extends string> {
  value: T;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

const USAGE_OPTIONS: Option<QuizUsage>[] = [
  { value: 'ciudad', label: 'Ciudad, tráfico y parqueo', desc: 'Recorridos cortos, trancones, garajes estrechos.', icon: <Building2 size={20} /> },
  { value: 'familia', label: 'Familia y plan de fin de semana', desc: 'Cinco plazas reales, baúl, sillas infantiles.', icon: <Users size={20} /> },
  { value: 'carretera', label: 'Carretera y viajes largos', desc: 'Autopista, montaña, equipaje y kilometraje alto.', icon: <Route size={20} /> },
  { value: 'destapado', label: 'Destapado o trabajo veredal', desc: 'Huecos, lluvia, vías sin pavimentar.', icon: <Mountain size={20} /> },
];

const PRIORITY_OPTIONS: Option<QuizPriority>[] = [
  { value: 'valor', label: 'Que rinda cada peso', desc: 'El mejor equilibrio precio-equipamiento.', icon: <HandCoins size={20} /> },
  { value: 'seguridad', label: 'Seguridad y tranquilidad', desc: 'Airbags, ADAS y buena calificación de choque.', icon: <ShieldCheck size={20} /> },
  { value: 'eficiencia', label: 'Bajo costo de uso', desc: 'Menos gasolina o electricidad al mes.', icon: <Fuel size={20} /> },
  { value: 'tecnologia', label: 'Tecnología y desempeño', desc: 'Pantallas, asistencias, potencia y respuesta.', icon: <Cpu size={20} /> },
  { value: 'espacio', label: 'Espacio y practicidad', desc: 'Baúl grande, comodidad y versatilidad.', icon: <Luggage size={20} /> },
];

const CHARGING_OPTIONS: Option<QuizCharging>[] = [
  { value: 'casa', label: 'Garaje con enchufe', desc: 'Puedo instalar o ya tengo cargador en casa.', icon: <PlugZap size={20} /> },
  { value: 'publica', label: 'Sin garaje, pero con electrolineras cerca', desc: 'Edificio sin enchufe o parqueadero compartido.', icon: <BatteryCharging size={20} /> },
  { value: 'no', label: 'Solo gasolina por ahora', desc: 'No quiero depender de un enchufe ni de la red pública.', icon: <Fuel size={20} /> },
  { value: 'unsure', label: 'No estoy seguro', desc: 'Todavía no sé dónde podría cargar.', icon: <CircleHelp size={20} /> },
];

const HOLD_OPTIONS: Option<QuizHold>[] = [
  { value: 'corto', label: '3 a 4 años', desc: 'Quizás lo cambie pronto; me importa la reventa.', icon: <Clock3 size={20} /> },
  { value: 'medio', label: '5 a 7 años', desc: 'Un uso normal, con mantenimiento al día.', icon: <CalendarClock size={20} /> },
  { value: 'largo', label: '8 años o más', desc: 'Quiero un carro para toda la década.', icon: <InfinityIcon size={20} /> },
];

const STEP_TITLES = [
  '¿Cuánto puedes gastar?',
  '¿Cómo será tu uso principal?',
  '¿Qué es lo que más te importa?',
  '¿Dónde vas a cargar?',
  '¿Cuánto tiempo piensas quedártelo?',
];

interface QuizProps {
  compareIds: string[];
  onOpen: (id: string) => void;
  onCompare: (id: string) => void;
}

export function Quiz({ compareIds, onOpen, onCompare }: QuizProps) {
  const [step, setStep] = useState(0);
  const [budget, setBudget] = useState(110);
  const [usage, setUsage] = useState<QuizUsage | null>(null);
  const [priority, setPriority] = useState<QuizPriority | null>(null);
  const [charging, setCharging] = useState<QuizCharging | null>(null);
  const [hold, setHold] = useState<QuizHold | null>(null);
  const [showResults, setShowResults] = useState(false);

  const ready = usage && priority && charging && hold;
  const answers: QuizAnswers | null = ready
    ? { budget: budget * 1_000_000, usage, priority, charging, hold }
    : null;

  const result = useMemo(() => (showResults && answers ? recommendCars(answers) : null), [showResults, answers]);

  const reset = () => {
    setStep(0);
    setBudget(110);
    setUsage(null);
    setPriority(null);
    setCharging(null);
    setHold(null);
    setShowResults(false);
  };

  const choose = <T extends string>(setter: (v: T) => void, value: T) => {
    setter(value);
    if (step < 4) {
      setStep((s) => s + 1);
    } else {
      setTimeout(() => setShowResults(true), 180);
    }
  };

  const progress = showResults ? 100 : ((step + 1) / 5) * 100;

  return (
    <section id="asistente" className="section quiz-section">
      <div className="container">
        <div className="quiz-shell">
          <div className="quiz-head">
            <div>
              <span className="mini-label light"><Sparkles size={14} /> Asistente de compra</span>
              <h2>Dinos cómo vives y te decimos cuál mirar primero.</h2>
            </div>
            <p>
              Cinco preguntas, cero registro. El asistente cruza tu presupuesto, uso, prioridad y acceso a carga con
              el Índice Ruta y te muestra tres candidatos con el porqué y el pero.
            </p>
          </div>

          <div className="quiz-progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>

          {!showResults && (
            <div className="quiz-grid">
              <div className="quiz-question">
                <div className="quiz-step-meta">
                  <span>Paso {step + 1} de 5</span>
                  <div className="quiz-step-dots">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <i key={i} className={i === step ? 'active' : i < step ? 'done' : ''} />
                    ))}
                  </div>
                </div>
                <h3>{STEP_TITLES[step]}</h3>

                {step === 0 && (
                  <div className="quiz-budget">
                    <div className="quiz-budget-value">
                      <small>Presupuesto máximo</small>
                      <strong>${budget} M</strong>
                      <span>{budget >= 120 ? 'Techo del estudio: $120 M' : budget <= 60 ? 'Urbanos y primer carro: desde $49,99 M' : budget <= 70 ? 'Tramo de entrada: $60–70 M' : budget <= 85 ? 'Tramo medio: $70–85 M' : budget <= 100 ? 'Tramo alto: $85–100 M' : 'Cerca del techo: $100–120 M'}</span>
                    </div>
                    <div className="range-wrap light">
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
                    <div className="quiz-quick-budgets">
                      {[55, 70, 85, 100, 120].map((b) => (
                        <button key={b} className={budget === b ? 'active' : ''} onClick={() => setBudget(b)}>${b} M</button>
                      ))}
                    </div>
                    <p className="quiz-hint">Puedes ajustar este valor después. Si tu presupuesto es menor a $50 M, el Kwid Evolution arranca en $49,99 M; también puedes filtrar el catálogo por precio.</p>
                    <button className="btn btn-signal btn-lg" onClick={() => setStep(1)}>
                      Continuar <ArrowRight size={18} />
                    </button>
                  </div>
                )}

                {step === 1 && (
                  <div className="quiz-options">
                    {USAGE_OPTIONS.map((o) => (
                      <button key={o.value} className={`quiz-option ${usage === o.value ? 'active' : ''}`} onClick={() => choose(setUsage, o.value)}>
                        <span className="quiz-option-icon">{o.icon}</span>
                        <span><strong>{o.label}</strong><small>{o.desc}</small></span>
                        <ArrowRight size={17} />
                      </button>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="quiz-options">
                    {PRIORITY_OPTIONS.map((o) => (
                      <button key={o.value} className={`quiz-option ${priority === o.value ? 'active' : ''}`} onClick={() => choose(setPriority, o.value)}>
                        <span className="quiz-option-icon">{o.icon}</span>
                        <span><strong>{o.label}</strong><small>{o.desc}</small></span>
                        <ArrowRight size={17} />
                      </button>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="quiz-options two-col">
                    {CHARGING_OPTIONS.map((o) => (
                      <button key={o.value} className={`quiz-option ${charging === o.value ? 'active' : ''}`} onClick={() => choose(setCharging, o.value)}>
                        <span className="quiz-option-icon">{o.icon}</span>
                        <span><strong>{o.label}</strong><small>{o.desc}</small></span>
                        <ArrowRight size={17} />
                      </button>
                    ))}
                  </div>
                )}

                {step === 4 && (
                  <div className="quiz-options">
                    {HOLD_OPTIONS.map((o) => (
                      <button key={o.value} className={`quiz-option ${hold === o.value ? 'active' : ''}`} onClick={() => choose(setHold, o.value)}>
                        <span className="quiz-option-icon">{o.icon}</span>
                        <span><strong>{o.label}</strong><small>{o.desc}</small></span>
                        <ArrowRight size={17} />
                      </button>
                    ))}
                  </div>
                )}

                {step > 0 && (
                  <button className="quiz-back" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                    <ArrowLeft size={16} /> Volver
                  </button>
                )}
              </div>

              <aside className="quiz-aside">
                <span className="quiz-aside-tag">Lo que ya sabemos de ti</span>
                <ul>
                  <li><span>Presupuesto</span><strong>${budget} M</strong></li>
                  <li><span>Uso</span><strong>{usage ? USAGE_OPTIONS.find((o) => o.value === usage)?.label.split(',')[0] : 'Por definir'}</strong></li>
                  <li><span>Prioridad</span><strong>{priority ? PRIORITY_OPTIONS.find((o) => o.value === priority)?.label : 'Por definir'}</strong></li>
                  <li><span>Carga</span><strong>{charging ? CHARGING_OPTIONS.find((o) => o.value === charging)?.label : 'Por definir'}</strong></li>
                  <li><span>Tenencia</span><strong>{hold ? HOLD_OPTIONS.find((o) => o.value === hold)?.label : 'Por definir'}</strong></li>
                </ul>
                <div className="quiz-aside-note">
                  <Info size={16} />
                  <p>El asistente no guarda tus respuestas ni pide correo. Todo pasa en tu navegador.</p>
                </div>
                <div className="quiz-aside-graphic" aria-hidden="true">
                  <span>70</span>
                  <div className="quiz-aside-line"><i /></div>
                  <span>120</span>
                </div>
              </aside>
            </div>
          )}

          {showResults && result && answers && (
            <div className="quiz-results">
              <div className="quiz-results-head">
                <div>
                  <span className="quiz-results-kicker">Tus tres mejores matches</span>
                  <h3>Para alguien con hasta ${(answers.budget / 1_000_000).toFixed(0)} M, uso {answers.usage === 'familia' ? 'familiar' : answers.usage === 'carretera' ? 'de carretera' : answers.usage === 'destapado' ? 'en destapado' : 'urbano'}, prioridad {PRIORITY_OPTIONS.find((o) => o.value === answers.priority)?.label.toLowerCase()}.</h3>
                  {result.withinBudget === 0 && (
                    <p className="quiz-warning"><Info size={16} /> Con ese presupuesto no hay finalistas del catálogo. Te mostramos las opciones más cercanas, pero se pasan de tu tope.</p>
                  )}
                </div>
                <button className="btn btn-ghost-light btn-sm" onClick={reset}><RefreshCw size={16} /> Volver a empezar</button>
              </div>
              <div className="quiz-result-grid">
                {result.picks.map((pick, i) => {
                  const c = pick.car;
                  const inCompare = compareIds.includes(c.id);
                  return (
                    <article className={`quiz-result-card ${i === 0 ? 'is-top' : ''}`} key={c.id}>
                      <div className="quiz-result-top">
                        <span className="quiz-match"><b>{pick.match}%</b><small>match</small></span>
                        <div>
                          <span className="quiz-result-rank">#{String(c.rank).padStart(2, '0')} del Índice Ruta · {num(c.index, 1)}/100</span>
                          <h4>{c.brand} {c.model}</h4>
                          <p>{c.version}</p>
                        </div>
                      </div>
                      <div className="quiz-result-media">
                        <img src={c.image} alt={`${c.brand} ${c.model}`} loading="lazy" />
                        <div className="quiz-result-price">
                          <FuelChip car={c} small />
                          <strong>${(c.price / 1_000_000).toLocaleString('es-CO', { maximumFractionDigits: 2 })} M</strong>
                        </div>
                      </div>
                      <ul className="quiz-reasons">
                        {pick.reasons.map((r) => (
                          <li key={r}><Check size={15} /> {r}</li>
                        ))}
                      </ul>
                      {pick.caveats.length > 0 && (
                        <ul className="quiz-caveats">
                          {pick.caveats.map((r) => (
                            <li key={r}><Info size={15} /> {r}</li>
                          ))}
                        </ul>
                      )}
                      <div className="quiz-result-actions">
                        <button className="btn btn-ink btn-sm" onClick={() => onOpen(c.id)}>Ver ficha <ArrowRight size={15} /></button>
                        <button className={`btn btn-outline btn-sm ${inCompare ? 'is-on' : ''}`} onClick={() => onCompare(c.id)}>
                          {inCompare ? <Check size={15} /> : <Sparkles size={15} />} {inCompare ? 'En comparación' : 'Comparar'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              <p className="quiz-disclaimer">
                El porcentaje de match es una afinidad orientativa construida con tus respuestas y nuestro Índice Ruta; no es una probabilidad ni una aprobación de crédito. Los precios y equipamientos cambian: confirma con el concesionario. Quedan {RANKED_CARS.length - 3} finalistas más para explorar en el catálogo.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
