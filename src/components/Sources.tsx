import { Download, ExternalLink, FileText, Info, Printer, Scale, ShieldCheck } from 'lucide-react';
import { GENERAL_SOURCES, IMAGE_CREDITS, RANKED_CARS, SCORE_LABELS, SCORE_WEIGHTS, type ScoreKey } from '../data';
import { downloadCsv, downloadVersionsCsv, pct } from '../lib';
import { versionsFor } from '../versions';
import { BrandMark, NAV_ITEMS } from './Hero';

interface SourcesProps {
  onNav: (id: string) => void;
}

export function Sources({ onNav }: SourcesProps) {
  return (
    <>
      <section id="fuentes" className="section sources-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="mini-label"><FileText size={14} /> Metodología y fuentes</span>
              <h2>Cómo hicimos esta investigación y dónde puedes verificarla.</h2>
            </div>
            <p>
              Todo dato de precio, consumo, seguridad o costo tiene un origen. Aquí están las reglas del estudio, los
              límites y los enlaces para que puedas contrastar cada cifra antes de visitar un concesionario.
            </p>
          </div>

          <div className="method-grid">
            <div className="method-card">
              <span className="method-icon"><Scale size={20} /></span>
              <h3>Qué entró al estudio</h3>
              <ul className="check-list">
                <li>Carros nuevos 0 km comercializados oficialmente en Colombia a diciembre de 2026.</li>
                <li>Modelos con al menos una versión entre $49,99 y $120 millones. Para cada uno elegimos una versión de referencia (la que mejor equilibra precio y equipamiento dentro del techo) y documentamos todas las demás versiones de la gama con su precio y sus diferencias.</li>
                <li>{RANKED_CARS.length} finalistas y {RANKED_CARS.reduce((sum, c) => sum + versionsFor(c).length, 0)} versiones analizadas: priorizamos seguridad, eficiencia, valor, confiabilidad, tecnología y practicidad, buscando diversidad de carrocerías y motorizaciones.</li>
                <li>Precios de lista o promocionales publicados por la marca, su red o catálogos especializados, consultados entre octubre y diciembre de 2026.</li>
              </ul>
            </div>
            <div className="method-card">
              <span className="method-icon"><ShieldCheck size={20} /></span>
              <h3>Cómo se calcula el Índice Ruta</h3>
              <div className="weight-list">
                {(Object.keys(SCORE_WEIGHTS) as ScoreKey[]).map((k) => (
                  <div key={k} className="weight-row">
                    <span>{SCORE_LABELS[k]}</span>
                    <div className="weight-bar"><i style={{ width: `${SCORE_WEIGHTS[k] * 100}%` }} /></div>
                    <b>{pct(SCORE_WEIGHTS[k] * 100, 0)}</b>
                  </div>
                ))}
              </div>
              <p className="method-note">
                Cada criterio recibe una nota editorial de 0 a 10 con base en la ficha oficial, resultados NCAP cuando
                existen, reputación de marca y red de servicio, y comparación con sus rivales directos. El índice es la
                suma ponderada. No es una prueba de laboratorio ni reemplaza una prueba de manejo.
              </p>
            </div>
            <div className="method-card">
              <span className="method-icon"><Info size={20} /></span>
              <h3>Límites que debes conocer</h3>
              <ul className="check-list">
                <li>Los precios cambian todos los meses y varían por ciudad, concesionario, color, lote y promoción. El de Tesla incluye un bono de contado con condiciones estrictas.</li>
                <li>Los consumos son referencias de fabricante o estimaciones normalizadas; el uso real depende de altitud, tráfico, carga y estilo de conducción.</li>
                <li>Las notas NCAP son de versiones europeas o Latin NCAP según el caso; el equipamiento local puede variar. Verifica airbags y ADAS en la unidad cotizada.</li>
                <li>Las cuotas, seguros, impuestos y costos de uso son estimaciones educativas, no cotizaciones ni asesoría financiera o tributaria.</li>
                <li>Las imágenes son de referencia y pueden mostrar otra versión, color o mercado.</li>
              </ul>
            </div>
          </div>

          <div className="sources-actions">
            <button className="btn btn-ink" onClick={downloadCsv}>
              <Download size={17} /> Descargar catálogo en CSV
            </button>
            <button className="btn btn-outline" onClick={downloadVersionsCsv}>
              <Download size={17} /> Descargar todas las versiones (CSV)
            </button>
            <button className="btn btn-outline" onClick={() => window.print()}>
              <Printer size={17} /> Imprimir o guardar en PDF
            </button>
            <span className="sources-date">Corte de datos: 20 de diciembre de 2026 · Bogotá, Colombia</span>
          </div>

          <div className="source-groups">
            {GENERAL_SOURCES.map((group) => (
              <div className="source-group" key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        <span>{s.label}</span>
                        <ExternalLink size={15} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="credits-block">
            <h3>Créditos de imágenes</h3>
            <div className="credits-grid">
              {IMAGE_CREDITS.map((c) => (
                <div key={c.image}><strong>{c.image}</strong><span>{c.credit}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <BrandMark />
              <p>
                Investigación independiente para comprar carro nuevo en Colombia entre $70 y $120 millones, con urbanos desde $49,99 M. Sin pauta de
                concesionarios, sin enlaces de afiliado y sin comisiones por venta.
              </p>
            </div>
            <div className="footer-nav">
              <h4>Explorar</h4>
              {NAV_ITEMS.map((n) => (
                <button key={n.id} onClick={() => onNav(n.id)}>{n.label}</button>
              ))}
            </div>
            <div className="footer-nav">
              <h4>Datos clave</h4>
              <p>Corte: 20 de diciembre de 2026</p>
              <p>{RANKED_CARS.length} finalistas · {RANKED_CARS.reduce((sum, c) => sum + versionsFor(c).length, 0)} versiones · 6 criterios</p>
              <p>Precios en pesos colombianos (COP)</p>
              <p>Fuentes oficiales y prensa especializada</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              © 2026 Rango 70–120. Portal informativo y educativo. Los precios, fichas, disponibilidad y condiciones
              comerciales pueden cambiar sin previo aviso; confirma siempre con la marca o el concesionario. No somos
              asesores financieros, tributarios ni legales.
            </p>
            <p>Hecho con datos verificables y escepticismo sano.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
