import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CarFront,
  Fuel,
  Gauge,
  Info,
  PlugZap,
  ReceiptText,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { RANKED_CARS, getCar } from '../data';
import { CITIES, computeTco, cop, copCompact, num, pct } from '../lib';
import { FUEL_COLOR } from './Catalog';

interface CostLabProps {
  carId: string;
  setCarId: (id: string) => void;
  onOpen: (id: string) => void;
  onGoFinance: (id: string) => void;
}

const YEARS = [3, 5, 7];

export function CostLab({ carId, setCarId, onOpen, onGoFinance }: CostLabProps) {
  const [kmYear, setKmYear] = useState(12_000);
  const [years, setYears] = useState(5);
  const [cityName, setCityName] = useState('Bogotá');
  const [electricityPrice, setElectricityPrice] = useState(991);
  const [insurancePct, setInsurancePct] = useState(3.5);

  const city = CITIES.find((c) => c.name === cityName) ?? CITIES[0];
  const options = useMemo(
    () => ({ kmYear, years, gasPrice: city.gas, electricityPrice, insurancePct }),
    [kmYear, years, city.gas, electricityPrice, insurancePct],
  );
  const rows = useMemo(
    () =>
      RANKED_CARS.map((car) => ({ car, tco: computeTco(car, options) })).sort((a, b) => a.tco.monthly - b.tco.monthly),
    [options],
  );
  const selected = rows.find((r) => r.car.id === carId) ?? rows.find((r) => r.car.id === 'toyota-corolla') ?? rows[0];
  const selectedCar = selected.car;
  const tco = selected.tco;
  const maxMonthly = Math.max(...rows.map((r) => r.tco.monthly));
  const cheapest = rows[0];
  const mostExpensive = rows[rows.length - 1];
  const avgMonthly = rows.reduce((sum, r) => sum + r.tco.monthly, 0) / rows.length;
  const diffVsAvg = tco.monthly - avgMonthly;
  const different = carId !== selectedCar.id;

  return (
    <section id="costos" className="section cost-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="mini-label"><ReceiptText size={14} /> Costo total de propiedad</span>
            <h2>El carro se paga dos veces: cuando lo compras y cuando lo usas.</h2>
          </div>
          <p>
            SOAT, impuesto, seguro, mantenimiento y energía pueden mover la balanza varios millones al año. Ajusta tus
            supuestos y descubre cuál de los {RANKED_CARS.length} finalistas te cuesta menos cada mes, sin contar la depreciación.
          </p>
        </div>

        <div className="tco-controls">
          <div className="tco-control">
            <div className="field-head"><span>Kilómetros al año</span><strong>{num(kmYear)} km</strong></div>
            <input type="range" min={6000} max={30000} step={1000} value={kmYear} onChange={(e) => setKmYear(Number(e.target.value))} aria-label="Kilómetros al año" />
            <div className="range-ends"><span>6.000</span><span>30.000</span></div>
          </div>
          <div className="tco-control">
            <div className="field-head"><span>Periodo de análisis</span><strong>{years} años</strong></div>
            <div className="segmented">
              {YEARS.map((y) => (
                <button key={y} className={years === y ? 'active' : ''} onClick={() => setYears(y)}>{y} años</button>
              ))}
            </div>
            <small className="control-note">La revisión técnico-mecánica se incluye desde el año 5.</small>
          </div>
          <div className="tco-control">
            <div className="field-head"><span>Ciudad (precio de gasolina)</span><strong>{cop(city.gas)}/gal</strong></div>
            <select value={cityName} onChange={(e) => setCityName(e.target.value)} aria-label="Ciudad para precio de gasolina">
              {CITIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name} · {cop(c.gas)}/gal</option>
              ))}
            </select>
            <small className="control-note">Precios de referencia de gasolina corriente, oct. 2026.</small>
          </div>
          <div className="tco-control">
            <div className="field-head"><span>Seguro todo riesgo</span><strong>{pct(insurancePct, 1)} anual</strong></div>
            <input type="range" min={2} max={5} step={0.1} value={insurancePct} onChange={(e) => setInsurancePct(Number(e.target.value))} aria-label="Porcentaje anual de seguro todo riesgo" />
            <div className="range-ends"><span>2%</span><span>5%</span></div>
          </div>
          <div className="tco-control tco-electric">
            <div className="field-head"><span><PlugZap size={14} /> Electricidad (eléctricos)</span><strong>{cop(electricityPrice)}/kWh</strong></div>
            <input type="range" min={600} max={1800} step={10} value={electricityPrice} onChange={(e) => setElectricityPrice(Number(e.target.value))} aria-label="Precio del kilovatio hora" />
            <div className="field-quick">
              <button className={electricityPrice === 991 ? 'active' : ''} onClick={() => setElectricityPrice(991)}>Casa · $991</button>
              <button className={electricityPrice === 1450 ? 'active' : ''} onClick={() => setElectricityPrice(1450)}>Pública · $1.450</button>
            </div>
          </div>
        </div>

        <div className="tco-layout">
          <div className="tco-selected">
            <div className="tco-selected-top">
              <div>
                <span className="mini-label light"><Gauge size={14} /> Costo mensual estimado de uso</span>
                <h3>{selectedCar.brand} {selectedCar.model}</h3>
                <p>{selectedCar.version} · {copCompact(selectedCar.price)}</p>
              </div>
              <button className="icon-btn light" onClick={() => onOpen(selectedCar.id)} aria-label="Ver ficha del carro seleccionado" title="Ver ficha">
                <ArrowRight size={19} />
              </button>
            </div>
            <div className="tco-big">{cop(Math.round(tco.monthly))}<small>/mes</small></div>
            <p className="tco-big-sub">
              {num(kmYear)} km/año · {cityName} · {years} años · seguro {pct(insurancePct, 1)} · {cop(Math.round(tco.costPerKm))}/km
            </p>

            <div className={`tco-delta ${diffVsAvg <= 0 ? 'is-good' : 'is-bad'}`}>
              {diffVsAvg <= 0 ? <TrendingDown size={17} /> : <Info size={17} />}
              <span>
                {diffVsAvg <= 0 ? 'Estás ' : 'Estás '}
                <strong>{cop(Math.abs(Math.round(diffVsAvg)))}/mes {diffVsAvg <= 0 ? 'por debajo' : 'por encima'}</strong> del promedio de los {RANKED_CARS.length} finalistas ({cop(Math.round(avgMonthly))}/mes).
              </span>
            </div>

            <div className="tco-stack">
              <div className="tco-stack-bar" role="img" aria-label="Composición del costo de uso en el periodo">
                {tco.segments.map((s) => (
                  <span key={s.label} style={{ width: `${(s.value / tco.totalPeriod) * 100}%`, background: s.color }} title={`${s.label}: ${cop(s.value)}`} />
                ))}
              </div>
              <div className="tco-legend">
                {tco.segments.map((s) => (
                  <div key={s.label}>
                    <i style={{ background: s.color }} />
                    <span>{s.label}</span>
                    <b>{cop(Math.round(s.value))}</b>
                  </div>
                ))}
              </div>
            </div>

            <div className="tco-tiles">
              <div><span>Total en {years} años</span><strong>{cop(Math.round(tco.totalPeriod))}</strong></div>
              <div><span>Energía al año</span><strong>{cop(Math.round(tco.energyYear))}</strong></div>
              <div><span>Impuesto año 1</span><strong>{cop(Math.round(tco.taxYear))}</strong></div>
              <div><span>SOAT anual</span><strong>{cop(Math.round(tco.soatYear))}</strong></div>
            </div>

            <div className="tco-detail-line">
              <Fuel size={15} />
              <span>
                {selectedCar.fuel === 'electrico'
                  ? `Consumo estimado: ${num(selectedCar.consumption, 1)} kWh/100 km · ${tco.energyDetail}.`
                  : `Consumo de referencia: ${num(selectedCar.consumption, 1)} km/L · ${tco.energyDetail}.`}
              </span>
            </div>

            <div className="tco-actions">
              <button className="btn btn-signal btn-sm" onClick={() => onGoFinance(selectedCar.id)}>
                <Calculator size={16} /> Simular la cuota de este carro
              </button>
              <button className="btn btn-ghost-light btn-sm" onClick={() => onOpen(selectedCar.id)}>
                Ver ficha completa <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div className="tco-ranking">
            <div className="tco-ranking-head">
              <div>
                <h3>Ranking de uso mensual</h3>
                <p>Menor a mayor costo estimado. Toca un carro para ver su desglose.</p>
              </div>
              <span className="tco-ranking-badge"><CarFront size={15} /> {rows.length} carros</span>
            </div>
            <div className="tco-list">
              {rows.map(({ car, tco: rowTco }, i) => {
                const active = car.id === selectedCar.id;
                return (
                  <button key={car.id} className={`tco-row ${active ? 'is-active' : ''}`} onClick={() => setCarId(car.id)} aria-pressed={active}>
                    <span className="tco-row-pos">{i + 1}</span>
                    <span className="tco-row-main">
                      <span className="tco-row-name">
                        <i style={{ background: FUEL_COLOR[car.fuel] }} />
                        {car.brand} {car.model}
                        <small>{car.fuelLabel}</small>
                      </span>
                      <span className="tco-row-bar"><i style={{ width: `${Math.max(10, (rowTco.monthly / maxMonthly) * 100)}%` }} /></span>
                    </span>
                    <span className="tco-row-value">{cop(Math.round(rowTco.monthly))}<small>/mes</small></span>
                  </button>
                );
              })}
            </div>
            <div className="tco-ranking-foot">
              <span><strong>Más económico:</strong> {cheapest.car.brand} {cheapest.car.model} ({cop(Math.round(cheapest.tco.monthly))}/mes)</span>
              <span><strong>Más costoso:</strong> {mostExpensive.car.brand} {mostExpensive.car.model} ({cop(Math.round(mostExpensive.tco.monthly))}/mes)</span>
            </div>
          </div>
        </div>

        <div className="tco-method">
          <div className="tco-method-card">
            <h4><Calculator size={18} /> Cómo calculamos</h4>
            <p>
              <strong>Energía:</strong> consumo de referencia × km/año. En eléctricos sumamos 10% de pérdidas de carga. En
              gasolina usamos 1 galón = 3,785 L. <strong>Seguro:</strong> porcentaje anual editable sobre un avalúo proyectado (90% del precio el año 1, cayendo 8–10% cada año).{' '}
              <strong>Impuesto:</strong> 2,5% del mismo avalúo para gasolina/híbridos y 1% para eléctricos (tope legal), según
              tarifas nacionales 2026. <strong>SOAT:</strong> tarifa 2026 según tipo de vehículo y cilindraje (las SUV suelen pagar tarifa de camioneta; revisa tu licencia). <strong>Mantenimiento:</strong> estimación anual para 10.000–15.000 km. <strong>RTM:</strong> $340.000 desde el año 5.
            </p>
          </div>
          <div className="tco-method-card warn">
            <h4><Info size={18} /> Lo que esta cuenta no incluye</h4>
            <p>
              Depreciación (el mayor costo de un carro nuevo), parqueadero, peajes, lavado, multas, accesorios,
              reparaciones por fuera de garantía ni el mayor costo de asegurar un eléctrico. Tampoco es una cotización:
              el seguro y el mantenimiento varían por aseguradora, ciudad, perfil y taller.
            </p>
          </div>
          <div className="tco-method-card accent">
            <h4><Zap size={18} /> El dato que cambia la decisión</h4>
            <p>
              Con {num(kmYear)} km/año en {cityName}, la diferencia entre el finalista más económico y el más costoso en
              uso es de <strong>{cop(Math.round((mostExpensive.tco.monthly - cheapest.tco.monthly) * 12))} al año</strong>.
              Esa plata puede equivaler a varios años de seguro o a la cuota inicial de una versión mejor equipada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
