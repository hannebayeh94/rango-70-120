import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  FileCheck2,
  FileText,
  Fuel,
  Info,
  Landmark,
  Leaf,
  PlugZap,
  ReceiptText,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  WalletCards,
  Zap,
} from 'lucide-react';

type GuideTab = 'checklist' | 'nuevo-usado' | 'electricos' | 'tramites' | 'faq';

const TABS: { key: GuideTab; label: string; icon: React.ReactNode }[] = [
  { key: 'checklist', label: 'Checklist antes de firmar', icon: <ClipboardCheck size={17} /> },
  { key: 'nuevo-usado', label: 'Nuevo vs. usado', icon: <Scale size={17} /> },
  { key: 'electricos', label: 'Eléctricos e híbridos', icon: <PlugZap size={17} /> },
  { key: 'tramites', label: 'Documentos y trámites', icon: <FileCheck2 size={17} /> },
  { key: 'faq', label: 'Preguntas frecuentes', icon: <CircleHelp size={17} /> },
];

const CHECKLIST: { group: string; icon: React.ReactNode; items: { id: string; text: string }[] }[] = [
  {
    group: 'Antes de negociar',
    icon: <WalletCards size={17} />,
    items: [
      { id: 'c1', text: 'Calculé la cuota total (crédito + seguro + SOAT + impuesto + mantenimiento + energía) y no supera el 15–20% de mi ingreso neto.' },
      { id: 'c2', text: 'Tengo un fondo de emergencia de al menos 3 meses separado de la cuota inicial.' },
      { id: 'c3', text: 'Pedí cotización por escrito con versión, color, precio, bono, tasa, CAT, seguros, matrícula y fecha de entrega.' },
      { id: 'c4', text: 'Comparé al menos 3 opciones de financiación (dos bancos y el plan del concesionario) por costo total, no solo por cuota.' },
      { id: 'c5', text: 'Verifiqué el precio en la página oficial de la marca y pedí cotización en al menos dos concesionarios.' },
    ],
  },
  {
    group: 'El carro',
    icon: <ShieldCheck size={17} />,
    items: [
      { id: 'c6', text: 'Hice prueba de manejo de al menos 30 minutos en ciudad y carretera, con cupo lleno si es posible.' },
      { id: 'c7', text: 'Confirmé que la versión cotizada trae los airbags, ESC y ADAS que aparecen en la ficha (no solo en el folleto).' },
      { id: 'c8', text: 'Revisé que el año-modelo, VIN y número de motor coincidan con la factura y la licencia de tránsito.' },
      { id: 'c9', text: 'Si es usado: hice peritaje independiente y revisé certificado de tradición, SOAT, RTM, impuestos, comparendos, kilometraje y prendas.' },
      { id: 'c10', text: 'Si es eléctrico: tengo garaje con enchufe o electrolinera confiable, y confirmé conector, potencia de carga y tiempos.' },
    ],
  },
  {
    group: 'Papeles y trámites',
    icon: <FileText size={17} />,
    items: [
      { id: 'c11', text: 'Recibí factura electrónica y certificado de garantía con condiciones, cobertura y red de talleres autorizados.' },
      { id: 'c12', text: 'Verifiqué que el SOAT y la matrícula queden a mi nombre en el RUNT antes de salir del concesionario.' },
      { id: 'c13', text: 'Si financio, entendí que el carro queda en prenda y cómo se levanta al terminar el crédito.' },
      { id: 'c14', text: 'Si es usado, el traspaso se hace en el organismo de tránsito; no basta con un contrato privado ni con poder.' },
      { id: 'c15', text: 'Sé exactamente cuánto me cobran por matrícula, placas, SOAT, traspaso y accesorios, y qué incluye el precio.' },
    ],
  },
  {
    group: 'Posventa y bolsillo',
    icon: <ReceiptText size={17} />,
    items: [
      { id: 'c16', text: 'Conozco el costo de los primeros 3 mantenimientos y el intervalo en kilómetros u horas.' },
      { id: 'c17', text: 'Leí el manual y sé qué mantenimientos debo hacer en la red oficial para no perder la garantía.' },
      { id: 'c18', text: 'Cotizé seguro todo riesgo con al menos 3 aseguradoras y revisé deducibles, coberturas y exclusiones.' },
      { id: 'c19', text: 'Identifiqué el taller autorizado más cercano y el tiempo típico de espera de repuestos.' },
      { id: 'c20', text: 'Anoté la fecha de la primera revisión técnico-mecánica (5 o 6 años según matrícula) y el calendario de impuesto vehicular.' },
    ],
  },
];

const FAQS = [
  {
    q: '¿Los precios del portal incluyen IVA, SOAT y matrícula?',
    a: 'Los precios son precios de lista sugeridos que ya incluyen IVA, pero no incluyen SOAT, matrícula, placas, impuesto vehicular (cuando aplica) ni accesorios. En algunos casos los bonos de marca ya están descontados y están sujetos a condiciones. Pide siempre el “valor total para llevarte el carro andando” por escrito.',
  },
  {
    q: '¿Cuánto debo ganar para comprar un carro de $100 millones?',
    a: 'Con 20% de cuota inicial, 60 meses y una tasa de referencia de 1,42% mes vencido, la cuota del crédito ronda $1,9–2,0 millones y, con seguro todo riesgo, cerca de $2,2–2,4 millones. Para que esa cuota no supere el 15% de tu ingreso neto, necesitarías ingresos cercanos a $15–16 millones al mes. Es una referencia conservadora: muchos bancos aceptan cuotas que representan hasta el 30% del ingreso, pero eso deja poco margen para el resto de tu vida.',
  },
  {
    q: '¿Vale la pena financiar a 84 meses?',
    a: 'Baja la cuota, pero encarece mucho el crédito y te deja más tiempo con el carro en prenda y con depreciación acumulada. Úsalo solo si necesitas flujo de caja y tienes un plan para abonar a capital o cambiar el carro antes de terminar. Compara siempre el costo total y el CAT, no solo la cuota mensual.',
  },
  {
    q: '¿Qué es el CAT y por qué importa más que la tasa?',
    a: 'El Costo Anual Total incluye la tasa de interés, seguros obligatorios, comisiones y otros gastos del crédito. Dos créditos con la misma tasa pueden tener CAT distinto por los seguros o comisiones. Exígelo por escrito y compáralo entre entidades.',
  },
  {
    q: '¿Los híbridos y eléctricos tienen pico y placa en Colombia?',
    a: 'En Bogotá, Medellín, Cali y varias ciudades los vehículos eléctricos e híbridos registrados suelen estar exentos, con condiciones de inscripción y vigencia anual. Los microhíbridos (MHEV) no siempre califican. La norma cambia por ciudad y por decreto: confirma en la Secretaría de Movilidad de tu municipio antes de comprar.',
  },
  {
    q: '¿Qué pasa con el IVA de eléctricos e híbridos en 2027–2028?',
    a: 'En diciembre de 2026 el Senado aprobó en segundo debate la llamada Ley de Rescate, que subiría el IVA de eléctricos e híbridos particulares del 5% al 19% a partir del 1 de enero de 2028, con algunos alivios transitorios para eléctricos de menor precio. También eliminaría la devolución del IVA y la deducción en renta para particulares, y subiría el impuesto al consumo. Al corte de este portal faltaba la conciliación entre Cámara y Senado y la sanción presidencial: es un riesgo regulatorio a monitorear, no una ley vigente.',
  },
  {
    q: '¿Puedo negociar el precio de lista?',
    a: 'Sí. El precio de lista es un punto de partida. Pide descuento por pronto pago, compara concesionarios, pregunta por bonos de marca o de financiera y por retoma de tu usado. En modelos de alta rotación o fin de año suele haber margen; en modelos recién lanzados o con lista de espera, menos. Todo acuerdo debe quedar en la cotización y la factura.',
  },
  {
    q: '¿Es mejor comprar en diciembre o esperar a enero?',
    a: 'Diciembre suele traer bonos de fin de año y metas comerciales, como el bono de contado de Tesla, pero también prisa por entregar y menos inventario. Enero puede traer precios nuevos (normalmente al alza por inflación y ajustes tributarios) y modelos del año siguiente. No compres solo por el descuento: úsalo como ventaja si el carro y la versión ya son los que quieres.',
  },
  {
    q: '¿Cómo se calcula la primera revisión técnico-mecánica?',
    a: 'Para carros particulares, la Circular Externa 20264000000427 de noviembre de 2026 estableció que los matriculados antes del 19 de mayo de 2023 vuelven a la regla de 6 años; los matriculados desde el 20 de mayo de 2023 hacen la primera a los 5 años. Después, la revisión es anual. La regla está sujeta a una medida cautelar del Consejo de Estado, así que confirma con tu organismo de tránsito.',
  },
  {
    q: '¿Qué documentos necesito para comprar carro nuevo?',
    a: 'Cédula, certificado de ingresos o declaración de renta si financias, y el formulario del crédito. Para matricular necesitas factura, SOAT y los datos del propietario. Si compras de contado, básicamente cédula, factura y SOAT. Para usado: certificado de tradición y libertad, SOAT y RTM vigentes, paz y salvo de impuestos y comparendos, y el traspaso ante el organismo de tránsito.',
  },
];

export function Guide() {
  const [tab, setTab] = useState<GuideTab>('checklist');
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(window.localStorage.getItem('rango-checklist-v1') || '{}');
    } catch {
      return {};
    }
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuery, setFaqQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem('rango-checklist-v1', JSON.stringify(checked));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [checked]);

  const total = CHECKLIST.reduce((sum, g) => sum + g.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const resetChecklist = () => setChecked({});

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));
  }, [faqQuery]);

  return (
    <section id="guia" className="section guide-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="mini-label"><ClipboardCheck size={14} /> Guía práctica</span>
            <h2>Antes de firmar, revisa esto. Después, disfruta.</h2>
          </div>
          <p>
            La investigación no termina en la ficha técnica. Aquí está lo que realmente mueve la aguja: tu flujo de
            caja, los papeles, los trámites, la carga, la garantía y las preguntas que el vendedor espera que no hagas.
          </p>
        </div>

        <div className="guide-tabs" role="tablist" aria-label="Temas de la guía">
          {TABS.map((t) => (
            <button key={t.key} role="tab" aria-selected={tab === t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === 'checklist' && (
          <div className="checklist-wrap">
            <div className="checklist-top">
              <div>
                <h3>Tu checklist de 20 puntos</h3>
                <p>Marca lo que ya tienes resuelto. Se guarda en tu navegador; no se envía a ningún servidor.</p>
              </div>
              <div className="checklist-progress">
                <div className="progress-ring" style={{ ['--p' as string]: `${(done / total) * 360}deg` }}>
                  <span><b>{done}</b>/{total}</span>
                </div>
                <div>
                  <strong>{done === total ? '¡Listo para firmar!' : done === 0 ? 'Empieza por el dinero' : `${Math.round((done / total) * 100)}% completado`}</strong>
                  <button className="link-btn" onClick={resetChecklist}><RotateCcw size={14} /> Reiniciar</button>
                </div>
              </div>
            </div>
            <div className="checklist-grid">
              {CHECKLIST.map((group) => (
                <div className="checklist-group" key={group.group}>
                  <h4>{group.icon} {group.group}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <label className={checked[item.id] ? 'is-checked' : ''}>
                          <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
                          <span className="checkbox-ui" aria-hidden="true"><Check size={14} /></span>
                          <span>{item.text}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="checklist-alert">
              <AlertTriangle size={18} />
              <p><strong>Si alguna casilla sigue vacía, no firmes todavía.</strong> Pide la información que falta por escrito (correo o WhatsApp del concesionario) y guárdala junto con la cotización y la factura.</p>
            </div>
          </div>
        )}

        {tab === 'nuevo-usado' && (
          <div className="guide-panel">
            <div className="new-used-grid">
              <div className="new-used-card new-card">
                <span className="mini-label">Comprar 0 km</span>
                <h3>Nuevo: tranquilidad y garantía, a cambio de la mayor depreciación</h3>
                <p>Estrenas, tienes garantía completa, historial conocido y acceso a bonos. Pero el primer año es el que más valor pierde: según marca y modelo, un carro nuevo puede depreciarse entre 15% y 25% en el primer año y cerca del 40–50% a los cinco.</p>
                <h4><CheckCircle2 size={17} /> Tiene sentido si…</h4>
                <ul className="check-list">
                  <li><Check size={15} /> Vas a quedarte el carro muchos años y valoras garantía y previsibilidad.</li>
                  <li><Check size={15} /> Financias con tasa competitiva y no te endeudas por encima del 20% de tu ingreso.</li>
                  <li><Check size={15} /> Quieres una versión, color o tecnología que no encuentras en usados.</li>
                  <li><Check size={15} /> Puedes asumir el SOAT, impuesto y seguro de un carro más caro.</li>
                </ul>
              </div>
              <div className="new-used-card used-card">
                <span className="mini-label">Comprar usado</span>
                <h3>Usado: menos depreciación, más riesgo si no lo revisas</h3>
                <p>Un seminuevo de 2 o 3 años ya absorbió el golpe más fuerte de la depreciación y puede costar 20–35% menos que su equivalente nuevo. A cambio, asumes el historial, el desgaste y la posibilidad de reparaciones fuera de garantía.</p>
                <h4><CheckCircle2 size={17} /> Tiene sentido si…</h4>
                <ul className="check-list">
                  <li><Check size={15} /> Tu presupuesto es limitado y prefieres un segmento superior con pocos años de uso.</li>
                  <li><Check size={15} /> Pagas un peritaje independiente, certificado de tradición y verificación de kilometraje.</li>
                  <li><Check size={15} /> Tienes un mecánico de confianza y reserva para mantenimiento correctivo.</li>
                  <li><Check size={15} /> Verificas que SOAT, RTM, impuestos y comparendos estén al día y sin prenda.</li>
                </ul>
              </div>
            </div>
            <div className="guide-callout signal">
              <TrendingDown size={22} />
              <div>
                <h4>La regla de oro si estás entre nuevo y usado</h4>
                <p>Si el carro nuevo te obliga a financiar el 100% a 84 meses, a pagar más del 20–25% de tu ingreso neto o a quedarte sin fondo de emergencia, un seminuevo de 2–3 años con buen historial puede ser la decisión financiera más inteligente. Si el nuevo cabe cómodamente, la garantía y la tranquilidad valen mucho.</p>
              </div>
            </div>
            <div className="used-checklist">
              <h4>Revisión mínima de un usado antes de pagar</h4>
              <div className="used-check-grid">
                {[
                  'Certificado de tradición y libertad: propietarios, prendas, limitaciones, historial de placas.',
                  'Peritaje de carrocería, chasis, motor, suspensión y electrónica con escáner OBD.',
                  'SOAT y revisión técnico-mecánica vigentes; impuesto vehicular y comparendos al día.',
                  'Coherencia entre kilometraje, desgaste del volante/pedales, llantas y facturas de mantenimiento.',
                  'Prueba de manejo en frío, en subida y a velocidad de carretera; revisa fugas y ruidos.',
                  'Traspaso en el organismo de tránsito y verificación de que el vendedor es el propietario o tiene poder válido.',
                ].map((t) => (
                  <div key={t}><Check size={15} /> <span>{t}</span></div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'electricos' && (
          <div className="guide-panel">
            <div className="tech-grid">
              <div className="tech-card">
                <span className="tech-tag" style={{ background: 'var(--teal)' }}>MHEV</span>
                <h4>Mild hybrid (48 V o 12 V)</h4>
                <p>Un motor eléctrico pequeño asiste al de gasolina. No mueve el carro solo ni se enchufa. Ahorro moderado (5–12%).</p>
                <small>En el catálogo: Chery Tiggo 7 Pro MHEV, Renault Arkana.</small>
              </div>
              <div className="tech-card">
                <span className="tech-tag" style={{ background: 'var(--moss)' }}>HEV</span>
                <h4>Híbrido auto-recargable</h4>
                <p>Combina motor de gasolina y eléctrico; la batería se carga con el motor y el frenado regenerativo. No se enchufa. Ahorro real de 30–50% en ciudad.</p>
                <small>En el catálogo: Corolla, Yaris, Niro, MG ZS Hybrid+.</small>
              </div>
              <div className="tech-card">
                <span className="tech-tag" style={{ background: 'var(--blue)' }}>PHEV</span>
                <h4>Híbrido enchufable</h4>
                <p>Se carga en la red y puede recorrer decenas de kilómetros en modo eléctrico. Conviene si tienes enchufe y haces trayectos cortos. Suelen superar los $120 M en este momento.</p>
                <small>Fuera del rango: la mayoría de PHEV nuevos cuesta más de $120 M.</small>
              </div>
              <div className="tech-card">
                <span className="tech-tag" style={{ background: 'var(--signal)', color: 'var(--ink)' }}>BEV</span>
                <h4>Eléctrico 100%</h4>
                <p>Solo batería y motores eléctricos. Cero gasolina, mantenimiento mínimo y costo por km muy bajo si cargas en casa. La autonomía y la red de carga mandan.</p>
                <small>En el catálogo: Tesla Model Y, BYD Sealion 7, BYD Yuan Up.</small>
              </div>
            </div>

            <div className="ev-two-col">
              <div className="ev-box">
                <h4><PlugZap size={18} /> ¿Puedes cargar en casa?</h4>
                <p>Es la pregunta que decide todo. Un cargador residencial (wallbox) o incluso un tomacorriente dedicado de buena capacidad puede cubrir la mayoría de los desplazamientos urbanos. En conjuntos residenciales necesitas aprobación de la administración y un circuito independiente; en casa, revisa la capacidad instalada y contrata un electricista certificado.</p>
                <ul className="check-list">
                  <li><Check size={15} /> Mide tu recorrido diario real: si haces menos de 60 km, un eléctrico urbano te sobra.</li>
                  <li><Check size={15} /> Para viajes largos, planea paradas de 30–45 minutos en carga rápida y desconfía de la autonomía homologada.</li>
                  <li><Check size={15} /> Verifica el conector: Tipo 2 para AC y CCS2 para DC rápida son los estándares en Colombia.</li>
                  <li><Check size={15} /> Confirma la garantía de la batería (capacidad y años) y el costo del seguro todo riesgo.</li>
                </ul>
              </div>
              <div className="ev-box">
                <h4><BatteryCharging size={18} /> Números para decidir</h4>
                <div className="ev-figures">
                  <div><strong>≈$17.000–23.000</strong><span>cuesta recorrer 100 km con un eléctrico mediano cargando en casa, frente a ≈$40.000 en un carro a gasolina de 40 km/gal (Bogotá, 2026).</span></div>
                  <div><strong>30–40 min</strong><span>es lo que toma pasar del 20% al 80% en un cargador rápido; en casa la carga completa puede tomar 8–12 horas.</span></div>
                  <div><strong>Hasta 1%</strong><span>es el tope del impuesto vehicular para eléctricos, frente al 2,5% de la mayoría de carros de este rango.</span></div>
                  <div><strong>70%</strong><span>de la autonomía homologada es una referencia prudente para uso real en carretera con aire acondicionado y carro cargado.</span></div>
                </div>
              </div>
            </div>

            <div className="guide-callout warn">
              <AlertTriangle size={22} />
              <div>
                <h4>Riesgo regulatorio 2027–2028: no compres con la regla de hoy sin leer la de mañana</h4>
                <p>La Ley de Rescate aprobada en segundo debate en diciembre de 2026 subiría el IVA de eléctricos e híbridos particulares del 5% al 19% desde 2028, eliminaría la devolución del IVA y la deducción en renta para personas naturales, y aumentaría el impuesto al consumo de carros desde 2027. Está pendiente de conciliación y sanción. Si compras ahora, el precio actual puede ser una ventaja; si esperas, el carro podría costar más y la reventa de eléctricos usados podría resentirse. No es asesoría tributaria: consulta a un contador.</p>
              </div>
            </div>
          </div>
        )}

        {tab === 'tramites' && (
          <div className="guide-panel">
            <div className="steps-grid">
              <div className="steps-card">
                <span className="mini-label"><Sparkles size={14} /> Carro nuevo</span>
                <h3>Ruta de compra y matrícula</h3>
                <ol className="step-list">
                  <li><b>1</b><div><strong>Cotiza y separa</strong><p>Pide cotización con versión, color, precio total, bonos, seguros y fecha de entrega. La separación debe quedar reflejada en la cotización y, si no compras, conoce las condiciones de devolución.</p></div></li>
                  <li><b>2</b><div><strong>Organiza el pago</strong><p>Contado, crédito aprobado o leasing. Si financias, revisa la tabla de amortización, el CAT y las condiciones de prepago antes de firmar.</p></div></li>
                  <li><b>3</b><div><strong>Factura y SOAT</strong><p>Recibe factura electrónica, SOAT y certificado de garantía. Revisa que el VIN, motor, color y versión coincidan con lo pactado.</p></div></li>
                  <li><b>4</b><div><strong>Matrícula y placas</strong><p>El concesionario suele hacer la matrícula inicial en el RUNT. Verifica que el vehículo quede a tu nombre y que tengas licencia de tránsito y placas.</p></div></li>
                  <li><b>5</b><div><strong>Entrega y posventa</strong><p>Haz una inspección final con lista de chequeo, recibe manuales, llaves, kit de carretera y certificado de garantía. Agenda el primer mantenimiento.</p></div></li>
                </ol>
              </div>
              <div className="steps-card">
                <span className="mini-label"><FileCheck2 size={14} /> Carro usado</span>
                <h3>Ruta de compra y traspaso</h3>
                <ol className="step-list">
                  <li><b>1</b><div><strong>Certificado de tradición y libertad</strong><p>Confirma propietario, historial de propietarios, prendas, limitaciones y que no haya reporte de robo. Pídelo actualizado, no una copia vieja.</p></div></li>
                  <li><b>2</b><div><strong>Peritaje y prueba</strong><p>Peritaje independiente, escáner OBD, prueba en frío, carretera y revisión de SOAT, RTM, impuestos y comparendos.</p></div></li>
                  <li><b>3</b><div><strong>Negocia y firma contrato</strong><p>Precio, quién paga el traspaso, fecha de entrega y garantía. Si hay prenda, debe cancelarse antes del traspaso.</p></div></li>
                  <li><b>4</b><div><strong>Traspaso en el organismo de tránsito</strong><p>Comprador y vendedor firman el formulario único, presentan documentos y pagan derechos. El vehículo queda a nombre del comprador en el RUNT.</p></div></li>
                  <li><b>5</b><div><strong>Entrega de llaves y paz y salvo</strong><p>Recibe licencia de tránsito actualizada, SOAT, RTM, manuales, llaves y comprobantes. Verifica el traspaso antes de pagar el saldo.</p></div></li>
                </ol>
              </div>
            </div>

            <div className="cost-cards">
              <div className="cost-card"><span>Matrícula nueva (derechos)</span><strong>≈$279.000 – $589.000</strong><p>Según la ciudad. No incluye SOAT ni impuesto vehicular; en Bogotá se acerca a $489.000–$589.000. Confirma si el concesionario lo incluye.</p></div>
              <div className="cost-card"><span>SOAT 2026 · auto particular 0–9 años</span><strong>$447.300 / $544.700</strong><p>Menos de 1.500 c.c. / entre 1.500 y 2.500 c.c. Si tu licencia lo clasifica como camioneta: $792.800 / $946.600.</p></div>
              <div className="cost-card"><span>Traspaso en Bogotá 2026</span><strong>$260.400 + retención 1%</strong><p>Derechos de trámite. A eso se suma la retención en la fuente del 1% sobre el valor comercial (anticipo de renta) y las deudas pendientes. Quién paga se negocia.</p></div>
              <div className="cost-card"><span>Revisión técnico-mecánica</span><strong>≈$317.000 – $370.000</strong><p>Carro particular liviano en Bogotá. Primera revisión a los 5 o 6 años según fecha de matrícula; después, cada año.</p></div>
              <div className="cost-card"><span>Impuesto vehicular 2026</span><strong>1,5% – 3,5% del avalúo</strong><p>1,5% hasta $57,35 M; 2,5% entre $57,35 M y $129,03 M; 3,5% por encima. Eléctricos: tope del 1%. Descuento del 10% por pronto pago en Bogotá hasta el 15 de mayo.</p></div>
              <div className="cost-card"><span>Seguro todo riesgo</span><strong>≈2% – 4% anual del valor</strong><p>Para un carro de $100 M, entre $2 M y $4 M al año según aseguradora, ciudad, perfil, deducible y siniestralidad. El eléctrico puede ser más costoso.</p></div>
            </div>

            <div className="guide-callout">
              <Info size={22} />
              <div>
                <h4>Ojo con el “traspaso a persona indeterminada” y los poderes</h4>
                <p>Comprar con poder o dejar el traspaso para después es una de las causas más comunes de líos legales: multas, impuestos y hasta embargos pueden seguir apareciendo a nombre del vendedor. Exige hacer el traspaso en el organismo de tránsito y verifica el RUNT antes de entregar el dinero. Para carros nuevos, revisa que la matrícula quede radicada en tu ciudad y a tu nombre.</p>
              </div>
            </div>
          </div>
        )}

        {tab === 'faq' && (
          <div className="faq-wrap">
            <div className="faq-search">
              <CircleHelp size={18} />
              <input type="search" value={faqQuery} onChange={(e) => setFaqQuery(e.target.value)} placeholder="Busca tu duda: crédito, SOAT, pico y placa, garantía…" aria-label="Buscar en preguntas frecuentes" />
            </div>
            <div className="faq-list">
              {filteredFaqs.length === 0 && <p className="faq-empty">No encontramos esa duda. Prueba con otra palabra o revisa las demás pestañas de la guía.</p>}
              {filteredFaqs.map((f) => {
                const idx = FAQS.findIndex((x) => x.q === f.q);
                const open = openFaq === idx;
                return (
                  <div className={`faq-item ${open ? 'is-open' : ''}`} key={f.q}>
                    <button onClick={() => setOpenFaq(open ? null : idx)} aria-expanded={open}>
                      <span>{f.q}</span>
                      <ChevronDown size={19} />
                    </button>
                    <div className="faq-answer"><p>{f.a}</p></div>
                  </div>
                );
              })}
            </div>
            <div className="faq-foot">
              <Landmark size={18} />
              <p>Esta guía es informativa y no reemplaza la asesoría de un abogado, contador o asesor financiero. Las normas y tarifas cambian; confirma siempre en las fuentes oficiales enlazadas en la sección <strong>Fuentes</strong>.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
