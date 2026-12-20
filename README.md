# Rango 70–120

Portal interactivo de investigación para comprar carro nuevo en Colombia entre **$70 y $120 millones**, ahora ampliado con **urbanos desde $49,99 millones**. Reúne **26 finalistas y 79 versiones** documentadas, datos verificados con fuentes enlazadas, una escalera interactiva de versiones, comparador, asistente de compra, simulador de financiación y calculadora de costo total de propiedad.

![Corte de datos](https://img.shields.io/badge/corte-20%20dic%202026-0e1b22) ![Precios](https://img.shields.io/badge/precios-COP%2070--120%20M-ffc629)

## Cómo abrirlo

```bash
npm install
npm run dev        # http://localhost:5173
# o
npm run build && npm run preview
```

El sitio es una SPA estática hecha con React 18, Vite y TypeScript. No necesita backend ni base de datos: los estados de “Mi lista”, el comparador y el checklist se guardan en `localStorage` del navegador.

## Publicación (Netlify + GitHub)

El sitio está pensado para publicarse en **Netlify** conectado a este repositorio de GitHub:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node:** 20 (`.nvmrc` y `netlify.toml`)
- `vite.config.ts` usa `base: './'` y las imágenes se referencian como `./cars/...`, así que el build funciona tanto en la raíz de un dominio como en un subdirectorio (por ejemplo, `usuario.github.io/repo/`).

Cada `git push` a `main` reconstruye y publica el portal automáticamente. Para actualizar precios, versiones o textos: edita `src/data.ts`, `src/versions.ts` o `src/offers.ts`, prueba con `npm run dev`, confirma con `npm run build` y haz push.

## Qué incluye

- **Hero con mapa de precios interactivo:** los 26 finalistas agrupados en nueve tramos de precio (desde $45–60 M hasta $115–120 M) y motorización; al pasar o tocar un carro se actualiza la vista previa y se puede abrir su ficha.
- **Veredicto en 30 segundos:** mejores apuestas por perfil y contexto del mercado 2026.
- **Catálogo comparado:** búsqueda, filtros por carrocería, motorización, uso y presupuesto; orden por Índice Ruta, precio, eficiencia, baúl o potencia; vista de cuadrícula o lista; guardar en “Mi lista”; añadir al comparador (hasta 3). Cada tarjeta muestra la versión de referencia y un acceso directo a todas las versiones del modelo.
- **Ficha completa por carro:** veredicto editorial, a favor / en contra, ideal para / ojo con esto, desglose del Índice Ruta, ficha técnica, equipamiento, seguridad, costo estimado de cuota y uso, fuentes y una pestaña **Versiones** con la escalera completa de la gama.
- **Escalera de versiones (sección “Versiones”):** para los 26 modelos reúne todas las versiones (79 en total, 67 dentro de $120 M) con precio de lista, salto frente a la versión anterior, cuota mensual estimada del salto (20% inicial, 60 meses, 1,42% M.V.), equipamiento que agrega, lo que pierde o cambia, veredicto editorial (¿vale la pena subir la apuesta?) y tabla comparativa de todos los saltos. Cualquier versión se puede enviar al simulador de financiación. En el modal de cada carro se repite como pestaña.
- **Comparador cara a cara:** tabla con ganador por fila en precio, índice, puntajes, potencia, baúl, airbags, versiones de la gama y costos estimados.
- **Asistente de compra:** cinco preguntas (presupuesto, uso, prioridad, carga y tiempo de tenencia) que devuelven tres matches con porcentaje, razones y advertencias.
- **Cómo pagarlo:** ocho modalidades explicadas (contado, crédito, cuota residual, leasing, renting, trade-in, libre inversión, tarjeta/PSE), un radar de ofertas de marca verificadas con los T&C oficiales (Chevrolet, Tesla y Renault, corte 20 dic. 2026) y un simulador de cuota con cuota inicial, plazo, tasa, seguro, cuota residual y presets de planes verificados (Sonic 0% 60 meses, Arkana 0% 60 meses, Model Y 0% 36 meses). El selector incluye las 79 versiones de los 26 modelos, la versión de referencia de cada uno y alternativas como el Onix HB y la Spin. Los presets cargan Sonic 0% 60 meses, Arkana 0% 60 meses y Model Y 0% 36 meses, y las ofertas de GM Financial para Onix, Tracker y Sonic se explican con su letra chica.
- **Costo total de propiedad:** calculadora de costo mensual de uso con kilómetros al año, ciudad/precio de gasolina, electricidad, seguro y periodo; ranking de los 26 finalistas sobre su versión de referencia.
- **Guía práctica:** checklist de 20 puntos con progreso guardado, nuevo vs. usado, tecnologías electrificadas, documentos y trámites, costos legales y preguntas frecuentes.
- **Metodología y fuentes:** criterios, límites, fuentes generales (incluidas las fuentes de precios por gama), créditos de imagen y descarga en CSV del catálogo y de todas las versiones.

## Datos y metodología

- **Corte:** 20 de diciembre de 2026.
- **Universo:** 26 carros nuevos 0 km comercializados oficialmente en Colombia, con al menos una versión entre $49,99 y $120 millones. El foco editorial sigue siendo el tramo de $70 a $120 M, pero se incluyen urbanos económicos por debajo de $70 M (Kwid, Grand i10, Picanto, Dzire y Swift) para comparar el costo real de subir de gama. Para cada modelo se elige una **versión de referencia** (la que mejor equilibra precio y equipamiento dentro del techo) sobre la que se calculan el Índice Ruta, el TCO y la ficha técnica; las demás versiones se documentan en la escalera de versiones.
- **Versiones:** 79 versiones en total, 67 con precio de lista ≤ $120 M. Los precios y equipamientos por versión provienen de las páginas oficiales de cada marca, fichas técnicas y catálogos especializados consultados en diciembre de 2026; cuando una versión superior supera los $120 M se marca como “fuera de rango” pero se muestra para entender el techo de la gama. La cuota del salto usa crédito de referencia (20% inicial, 60 meses, 1,42% M.V., sin seguro) y es ilustrativa.
- **Nuevos finalistas frente al top 15 original:** Chevrolet Onix Sedán, Chevrolet Tracker, Chevrolet Sonic, Renault Kardian, Volkswagen Taos, Suzuki Swift, Suzuki Dzire, Kia Picanto, Hyundai Grand i10, Renault Kwid y Nissan Versa. Con ellos el catálogo pasa de 15 a 26 modelos.
- **Correcciones de la ficha de referencia:** el Toyota Corolla XLI no incluye Toyota Safety Sense (es exclusivo de la SEG, $135,2 M); por eso su puntaje de seguridad y su Índice Ruta se ajustaron. La Mazda CX-30 Touring usa rines de 18" y pantalla de 10,25". El Kia Niro 2027 tiene garantía de 8 años o 160.000 km. El MG ZS Hybrid+ 2027 tiene garantía de 7 años o 150.000 km. Las versiones 2027 del Onix Sedán se publican en $73,87 M / $78,07 M / $86,07 M / $90,07 M.
- **Índice Ruta (0–100):** valor por dinero 25%, seguridad 20%, confiabilidad y respaldo 20%, eficiencia 15%, tecnología 10%, practicidad 10%. Es una valoración editorial documentada, no una prueba de laboratorio.
- **Precios:** precios de lista o promocionales de fabricante, red o catálogos especializados. El Tesla Model Y usa $107.990.000 con bono de contado de diciembre de 2026; para financiación y costo de uso se toma el precio de lista ($119.990.000).
- **Cuota:** tasa de referencia editable de 1,42% mes vencido (≈18,4% E.A.), usada por cotiz.autos con datos de la Superfinanciera (nov.–dic. 2026). No es una oferta comercial.
- **Ofertas de marca verificadas (20 dic. 2026):**
  - **Chevrolet Sonic 2027:** 0% N.M.V. real por 60 meses con 50% de inicial, solo para el capital del vehículo; accesorios, matrícula y otros productos desde 1,35% N.M.V. (17,46% E.A.). Solicitudes hasta el 31 de diciembre de 2026. Precio sugerido vigente $85,88 M (Premier).
  - **Chevrolet Onix Sedán, Onix HB y Tracker (2025–2027), Plan Dual:** 50% de inicial, 60 meses; el crédito se pacta desde 1,60% N.M.V. (20,98% E.A.) y las cuotas 1 a 12 se liquidan al 0%; desde la cuota 13 aplica la tasa del perfil. No es 0% por 5 años. El ejemplo del Onix Sedán 2027 LT MT ($73,87 M) es ilustrativo: cuotas 1–12 ≈ $615.583 + seguro, cuotas 13–60 ≈ $886.610 + seguro, intereses ≈ $13,0 M; la entidad recalcula la cuota 13.
  - **Tesla Model Y:** 0% E.A. fijo a 36 meses con 50% de inicial, pedidos hasta el 31 de diciembre de 2026 y entrega antes del cierre del año, aprobación de Banco Santander; no acumulable con el bono de contado.
  - **Renault Arkana 2026–2027:** 0% M.V. hasta 60 meses con inicial superior al 50%; hasta 72 meses solo para perfiles A y B; vigente del 1 al 31 de diciembre de 2026.
  - **Chevrolet Spark EUV / Captiva EV-PHEV 2026:** 0% y 0 pagos por 12 meses con 50% de inicial, luego tasa fija desde 1,75% N.M.V. (23,14% E.A.) y pago de los intereses diferidos desde el mes 13.
  - **No confirmado:** Montana 2026 y Colorado anuncian “0% por 5 años” en la web de Chevrolet, pero no figuran en las fichas vigentes de GM Financial; Mazda tenía un plan 0% por tramos cuya aprobación vencía el 30 de noviembre de 2026; Kia no incluye tasa 0% en sus legales de diciembre; el 0% de BYD Yuan Plus es de concesionarios puntuales y ese modelo supera los $120 M.
- **Costo de uso:** energía, seguro todo riesgo, impuesto vehicular, SOAT, mantenimiento y revisión técnico-mecánica. Excluye depreciación, parqueadero, peajes, multas y reparaciones fuera de garantía. El avalúo se proyecta en 90% del precio el año 1 y cae 8–10% anual.
- **Combustibles y electricidad:** gasolina corriente por ciudad a octubre de 2026; electricidad residencial de $991/kWh (o $1.450/kWh en carga pública) con 10% de pérdidas de carga.
- **Límites:** precios, promociones y equipamiento cambian por ciudad, lote y mes. Las calificaciones NCAP son de versiones europeas o Latin NCAP según el caso. Las imágenes son de referencia. No es asesoría financiera, tributaria ni legal.

## Estructura

```
rango-70-120/
├── public/
│   ├── cars/            # 26 imágenes de referencia
│   ├── fonts/           # Archivo, Instrument Sans, IBM Plex Mono (woff2)
│   └── favicon.svg
├── src/
│   ├── components/      # Hero, Catalog, VersionLab, CarModal, Compare, Quiz, FinanceLab, CostLab, Guide, Sources
│   ├── data.ts          # 26 fichas de referencia, puntajes, fuentes y créditos
│   ├── versions.ts      # 79 versiones: precios, saltos, equipamiento y veredicto
│   ├── financeData.ts   # vehículos y versiones para el simulador de cuota
│   ├── offers.ts        # ofertas de financiación verificadas y presets
│   ├── lib.ts           # formato, finanzas, TCO, recomendador, CSV de catálogo y versiones
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css       # sistema visual y responsive
├── index.html
└── package.json
```

## Fuentes principales

Cada ficha incluye sus propias fuentes enlazadas. Las fuentes generales están en la sección **Fuentes** del portal; entre ellas:

- La República, “Uno de cada dos carros más vendidos con corte a octubre cuesta menos de $100 millones” (nov. 2026).
- cotiz.autos, catálogo de precios y fichas 2026.
- FullCarro: SOAT 2026, impuesto vehicular 2026, gasolina por ciudad, carga eléctrica, crédito vehicular, leasing, traspaso y Ley de Rescate.
- Fichas técnicas y páginas de versiones oficiales de Toyota, Kia, Mazda, Honda, Renault, MG, Chery, BYD, Chevrolet, Volkswagen, Tesla, Suzuki, Hyundai y Nissan.
- TurboPress, El Carro Colombiano, AutosNoticias, Caribe Motor, Motor.com.co y Autocosmos para contrastar equipamiento por versión.
- Autocosmos, El Carro Colombiano, Autosdeprimera, Niixer, ObservAuto y Cathay EV.
- Euro NCAP y Latin NCAP cuando existe evaluación aplicable.

## Créditos de imágenes

Las fotografías son de referencia y se usan con fines editoriales. Los créditos completos de cada una aparecen en la ficha del carro y en la sección **Fuentes**. Las imágenes de Wikimedia Commons mantienen sus licencias CC BY-SA 4.0 o CC0; las de prensa especializada se atribuyen a su medio o fabricante.
