import type { Car } from './data';

export type UpgradeVerdict = 'base' | 'sube' | 'depende' | 'no';

export interface CarVersion {
  id: string;
  name: string;
  price: number;
  priceNote?: string;
  tagline: string;
  highlights: string[];
  /** Lo que agrega frente a la versión inmediatamente anterior. */
  adds: string[];
  /** Lo que pierde o cambia frente a la versión anterior. */
  loses?: string[];
  upgrade: UpgradeVerdict;
  upgradeNote?: string;
  /** Versión que representa al modelo en el catálogo, el Índice y el TCO. */
  reference?: boolean;
}

export const UPGRADE_LABELS: Record<UpgradeVerdict, string> = {
  base: 'Versión de entrada',
  sube: 'Vale la pena subir',
  depende: 'Depende del uso',
  no: 'Mejor no subir',
};

export const VERSION_DATA: Record<string, CarVersion[]> = {
  /* ------------------------------------------------------------------ */
  /*  Compactos                                                          */
  /* ------------------------------------------------------------------ */
  'mazda-2': [
    {
      id: 'touring',
      name: 'Touring 1.5 AT',
      price: 78_150_000,
      reference: true,
      tagline: 'La entrada automática: 6 airbags, caja 6AT y lo esencial para ciudad.',
      highlights: [
        'Motor 1.5 L Skyactiv-G de 109 hp y 141 Nm',
        'Caja automática de 6 velocidades con modo manual',
        '6 airbags, DSC, TCS, ABS/EBD/BA, HAC y GVC+',
        'Pantalla Mazda Connect de 7" con Android Auto/Apple CarPlay',
        'Rines de aleación de 15", aire acondicionado manual y tapicería en tela',
        'Baúl de 410 L',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la entrada de la gama. Si puedes sumar $3,85 M, la Grand Touring agrega clima automático, control crucero, levas y faros LED automáticos; es el salto más rentable.',
    },
    {
      id: 'grand-touring',
      name: 'Grand Touring 1.5 AT',
      price: 82_000_000,
      tagline: 'Más confort y acabados: clima automático, crucero, levas y faros LED.',
      highlights: [
        'Mismo motor 1.5 L de 109 hp y caja automática 6AT',
        'Aire acondicionado automático y espejo interior antideslumbrante automático',
        'Control crucero, paddle shifters y volante/palanca en cuero',
        'Faros LED con encendido automático y luces altas automáticas',
        'Rines de aleación de 16"',
        'Tapicería de tela con costuras rojas y acentos exteriores negros',
      ],
      adds: [
        'Aire acondicionado automático (vs. manual)',
        'Control crucero',
        'Paddle shifters (levas) y volante/palanca en cuero',
        'Faros LED con encendido automático y luces altas automáticas',
        'Rines de aleación de 16" (vs. 15")',
        'Espejo interior antideslumbrante automático y tapicería con costuras rojas',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $3,85 M ganas clima automático, crucero, levas, faros LED automáticos y rines 16". Es el salto de confort más barato de todo el rango.',
    },
    {
      id: 'grand-touring-lx',
      name: 'Grand Touring LX 1.5 AT',
      price: 86_700_000,
      tagline: 'El tope: suma i-Activsense (punto ciego, tráfico cruzado y frenado de emergencia) y HUD.',
      highlights: [
        'Mismo motor 1.5 L de 109 hp y caja automática 6AT',
        'Paquete i-Activsense: BSM (punto ciego), RCTA (tráfico cruzado trasero), frenado de emergencia en ciudad y luces altas automáticas',
        'Head-up display (HUD) a color sobre el panorámico',
        'Tapicería en cuero y tela con costuras rojas',
        'Rines de aleación de 16" de diseño oscuro',
        'Aire acondicionado automático, control crucero y levas',
      ],
      adds: [
        'Paquete i-Activsense: punto ciego (BSM), tráfico cruzado trasero (RCTA), frenado de emergencia en ciudad y luces altas automáticas',
        'Head-up display (HUD) a color',
        'Tapicería en cuero y tela con costuras rojas',
        'Rines de aleación de 16" de diseño oscuro',
        'Espejo electrocrómico y sensor de lluvia (según ficha)',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Por $4,70 M sobre la Grand Touring es la única forma de tener punto ciego, tráfico cruzado y HUD en el Mazda 2. No es un ADAS completo (no hay crucero adaptativo ni centrado de carril). Vale si haces carretera; para ciudad, la Grand Touring ya cubre lo esencial.',
    },
  ],
  'toyota-yaris': [
    {
      id: 'xl',
      name: 'HEV XL',
      price: 89_900_000,
      reference: true,
      tagline: 'La entrada híbrida: TSS 3.0, 7 airbags y 23,5 km/L desde $89,9 M.',
      highlights: [
        'Híbrido 1.5 L de 116 hp combinados con caja e-CVT',
        '7 airbags y Toyota Safety Sense 3.0: ACC, PCS, LTA y AHB',
        'Pantalla táctil de 9" con CarPlay/Android Auto por cable y 4 parlantes',
        'Clúster TFT de 4,2", aire acondicionado automático y llave inteligente',
        'Rines de aleación de 15", cámara de reversa y freno de estacionamiento electrónico con Auto Hold',
        'Baúl de 270 L y consumo de referencia de 23,5 km/L',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La XL ya trae lo importante: TSS 3.0, 7 airbags y el mismo tren motriz híbrido. Es la versión con mejor relación precio/eficiencia de la gama.',
    },
    {
      id: 'xs',
      name: 'HEV XS',
      price: 95_500_000,
      priceNote: 'Precios entre $95,5 M y $96,9 M según concesionario.',
      tagline: 'Misma mecánica y seguridad; suma luces LED, sensores, pantalla digital y acabados.',
      highlights: [
        'Mismo híbrido 1.5 L de 116 hp, e-CVT y TSS 3.0',
        'Pantalla digital TFT de 7" (vs. 4,2")',
        'Faros altos y bajos LED tipo proyector + exploradoras LED',
        '6 parlantes, 8 sensores de parqueo (4 delanteros + 4 traseros) y PKSB',
        'Timón y palanca en cuero, CarPlay inalámbrico',
        'Rines de aleación de 15" y baúl de 270 L',
      ],
      adds: [
        'Pantalla digital TFT de 7" (vs. 4,2")',
        'Faros altos y bajos LED tipo proyector + exploradoras LED',
        '6 parlantes (vs. 4)',
        '8 sensores de parqueo (4 delanteros + 4 traseros) y asistente de frenado de estacionamiento (PKSB)',
        'Timón y palanca forrados en cuero; Apple CarPlay inalámbrico',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Cuesta $5,6–7,0 M más por confort, visibilidad y sensores, no por seguridad pasiva ni mecánica (el TSS 3.0 ya viene en la XL). Vale si te pesan los sensores y las luces LED; si no, quédate en la XL.',
    },
  ],
  'kia-k3': [
    {
      id: 'desire-mt',
      name: 'Desire MT',
      price: 72_990_000,
      tagline: 'La entrada: completa en seguridad pasiva, pero con lo mínimo en pantalla y acabados.',
      highlights: [
        'Motor 1.6 L MPI de 121 hp y 151 Nm; caja manual de 6 velocidades',
        '6 airbags, ESC, TCS, ABS/EBD, HAC e ISOFIX',
        'Pantalla de 8" con Android Auto/Apple CarPlay inalámbrico y 4 parlantes',
        'Aire acondicionado manual, rines de aluminio de 15" y faros halógenos',
        'Baúl de 544 L (líder del segmento)',
        'Latin NCAP 5★ (2024) y garantía de 7 años o 150.000 km',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la más barata de la gama y ya trae 6 airbags, estabilidad y 5★ Latin NCAP. Si puedes sumar $7,0 M, la Vibrant AT te da caja automática de 6 vel. y rines de 16"; es el salto más rentable para uso urbano.',
    },
    {
      id: 'vibrant-at',
      name: 'Vibrant AT',
      price: 79_990_000,
      tagline: 'El salto a automática: caja de 6 velocidades y rines de 16", con el mismo equipo Desire.',
      highlights: [
        'Mismo motor 1.6 L de 121 hp y 151 Nm',
        'Transmisión automática de 6 velocidades (convertidor de par)',
        'Rines de lujo de 16" y faros halógenos',
        'Pantalla de 8" con CarPlay/Android Auto inalámbrico y 4 parlantes',
        'Aire acondicionado manual, 6 airbags, ESC, TCS y HAC',
        'Baúl de 544 L y garantía de 7 años o 150.000 km',
      ],
      adds: ['Transmisión automática de 6 velocidades', 'Rines de lujo de 16" (vs. 15")', 'Mismo equipamiento Desire'],
      upgrade: 'sube',
      upgradeNote:
        'Por $7,0 M pasas de manual a automática de 6 velocidades; es el salto más rentable para uso urbano. Ojo: sigue sin pantalla grande, cámara ni ADAS.',
    },
    {
      id: 'zenith-at',
      name: 'Zenith AT',
      price: 86_990_000,
      reference: true,
      tagline: 'El punto de equilibrio: pantalla 10,25", clima bizona, LED, rines 17", cámara y sensores.',
      highlights: [
        'Motor 1.6 L de 121 hp y 151 Nm; caja automática de 6 velocidades',
        'Pantalla táctil de 10,25" con conexión inalámbrica y 6 parlantes',
        'Aire acondicionado automático con climatizador bizona',
        'Rines de 17" (205/55 R17) y frenos de disco traseros',
        'Faros, DRL, luces de posición y traseras LED; espejos abatibles eléctricamente',
        'Llave inteligente con botón de encendido, cargador inalámbrico y sensores delanteros y traseros',
        'Cámara de reversa, clúster de supervisión de 4,2", 6 airbags y 5★ Latin NCAP (2024)',
      ],
      adds: [
        'Pantalla táctil de 10,25" con conexión inalámbrica y 6 parlantes',
        'Clúster de supervisión de 4,2"',
        'Aire acondicionado automático con climatizador de bizona',
        'Rines de 17" y frenos de disco traseros (vs. tambor)',
        'Faros delanteros, DRL, luces de posición y traseras LED',
        'Llave inteligente con botón de encendido, cargador inalámbrico y sensores de parqueo delanteros y traseros',
        'Espejos abatibles eléctricamente, calefactables y con direccional integrada',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El mejor punto de equilibrio: $7,0 M sobre la Vibrant compran pantalla de 10,25", clima bizona, LED, rines 17", cámara, sensores y cargador inalámbrico. Es la versión que recomendamos. No incluye AEB ni punto ciego: eso es de la GT Line.',
    },
    {
      id: 'gt-line-at',
      name: 'GT Line AT',
      price: 93_990_000,
      tagline: 'La única con ADAS: AEB, punto ciego y carril, más cuero, levas y acabados deportivos.',
      highlights: [
        'Mismo motor 1.6 L de 121 hp y caja automática de 6 vel.',
        'Paquete ADAS: FCA (AEB), BCA (punto ciego), LKA, LFA y MSLA',
        'Tapicería en cuero GT-Line, volante y palanca en cuero, iluminación ambiental',
        'Levas de cambios (paddle shifters) y ventanas con Auto Up/Down y anti-aprisionamiento',
        'Exploradoras, spoiler trasero, skid plates, pedales en aluminio y detalles deportivos',
        'Parte del equipamiento de la Zenith (pantalla 10,25", clima bizona, rines 17", cámara)',
      ],
      adds: [
        'Paquete ADAS: FCA (frenado autónomo de emergencia), BCA (prevención de colisión en punto ciego), LKA, LFA y MSLA (limitador inteligente)',
        'Tapicería en cuero GT-Line, volante y palanca en cuero',
        'Levas de cambios (paddle shifters)',
        'Iluminación ambiental e interior LED y pedales en aluminio',
        'Exploradoras, spoiler trasero, skid plates y detalles deportivos',
        'Elevavidrios con Auto Up/Down y anti-aprisionamiento',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Por $7,0 M sobre la Zenith es la única forma de tener AEB, punto ciego y asistente de carril en el K3, y suma cuero y acabados deportivos. Vale si valoras seguridad activa y estética; si no, la Zenith ya es completa.',
    },
  ],
  'renault-duster': [
    {
      id: 'zen',
      name: 'Zen 1.6 MT',
      price: 85_990_000,
      tagline: 'La entrada: 1.6 aspirado, caja manual 5 y lo básico en confort.',
      highlights: [
        'Motor 1.6 L de 114 hp y 153 Nm',
        'Caja manual de 5 velocidades, tracción 4x2',
        '6 airbags, ESP, ABS/EBD y asistente de arranque en pendiente',
        'Rines de lámina de 16", aire acondicionado manual y tapicería en tela',
        'Baúl de 475 L y despeje al suelo de 209 mm',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Solo tiene sentido si el presupuesto es el límite. Por $5,0 M más, la Intens suma cámara, pantalla, clima automático, control crucero y rines de aluminio.',
    },
    {
      id: 'intens',
      name: 'Intens 1.6 MT',
      price: 90_990_000,
      tagline: 'El mínimo recomendable: cámara, pantalla Easy Link, clima automático y rines de aluminio.',
      highlights: [
        'Mismo motor 1.6 L de 114 hp y caja manual 5',
        'Pantalla multimedia Easy Link de 8" con Android Auto/Apple CarPlay inalámbrico',
        'Cámara de reversa con sensores traseros',
        'Aire acondicionado automático, control crucero y limitador de velocidad',
        'Rines de aluminio de 16"',
        'Baúl de 475 L',
      ],
      adds: [
        'Rines de aluminio de 16" (vs. lámina)',
        'Cámara de reversa con sensores traseros',
        'Pantalla Easy Link de 8" con Android Auto/Apple CarPlay inalámbrico',
        'Aire acondicionado automático',
        'Control crucero y limitador de velocidad',
        'Tapicería y acabados interiores superiores',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El mejor salto de la gama: por $5,0 M pasas de lo básico a cámara, pantalla, clima automático, crucero y rines de aluminio. Misma mecánica 1.6 MT5; suficiente para ciudad y carretera.',
    },
    {
      id: 'iconic-cvt',
      name: 'Iconic CVT',
      price: 104_990_000,
      reference: true,
      tagline: 'El salto grande: turbo 1.3, caja CVT, punto ciego y confort completo.',
      highlights: [
        'Motor 1.3 L turbo de 154 hp y 250 Nm',
        'Caja automática CVT con modo manual de 8 relaciones, tracción 4x2',
        'Rines de aluminio diamantados de 17"',
        'Alerta de punto ciego (BSW), cargador inalámbrico y llave inteligente Keyless',
        'Luces y limpiaparabrisas automáticos; aire acondicionado automático',
        'Barras de techo gris Megalith, detalles Iconic y baúl de 400 L',
      ],
      adds: [
        'Motor 1.3 L turbo de 154 hp y 250 Nm (vs. 1.6 de 114 hp)',
        'Transmisión automática CVT con modo manual de 8 relaciones',
        'Rines de aluminio diamantados de 17"',
        'Alerta de punto ciego (BSW)',
        'Cargador inalámbrico, llave inteligente Keyless, luces y sensor de lluvia automáticos',
        'Barras de techo gris Megalith y detalles exteriores Iconic',
      ],
      loses: ['El baúl baja de 475 L a 400 L por la motorización turbo y la CVT', 'Sin frenado autónomo de emergencia (la 4x4 2027 sí lo añade)'],
      upgrade: 'sube',
      upgradeNote:
        'Por $14,0 M sobre la Intens obtienes turbo, CVT, punto ciego y confort completo. Es la Duster más equilibrada para uso urbano y viajes; si no necesitas 4x4, es la que recomendamos.',
    },
    {
      id: 'iconic-4x4',
      name: 'Iconic 4x4 MT',
      price: 108_990_000,
      tagline: 'La todoterreno: 4x4 All Mode con bloqueo, caja manual 6 y control de descenso.',
      highlights: [
        'Motor 1.3 L turbo de 154 hp y 250 Nm',
        'Tracción integral 4x4 All Mode con modos 4x2 / Auto / 4x4 Lock',
        'Caja manual de 6 velocidades, control de descenso (HDC) y monitor 4x4',
        'Rines de 17" con acabado oscuro; barras de techo y detalles Iconic',
        'Frenado autónomo de emergencia y alerta de colisión frontal (modelo 2027 según ficha; confirma el VIN)',
        'Ángulos off-road: ataque 31° y salida 33°; despeje de 208 mm',
      ],
      adds: [
        'Tracción integral 4x4 All Mode con modos 4x2 / Auto / 4x4 Lock',
        'Transmisión manual de 6 velocidades (en lugar de CVT)',
        'Control de descenso en pendientes (HDC) y monitor 4x4 con inclinación y brújula',
        'Frenado autónomo de emergencia y alerta de colisión frontal (modelo 2027, según ficha)',
        'Rines de 17" con acabado oscuro y ángulos off-road específicos',
      ],
      loses: ['Pierdes la caja automática CVT: pasa a manual de 6 velocidades', 'El enfoque es más rural que urbano y el baúl se mantiene en 400 L'],
      upgrade: 'depende',
      upgradeNote:
        'Por solo $4,0 M más que la Iconic CVT cambias automática por 4x4 con bloqueo y caja manual 6. Es la mejor compra del rango si vives en zonas destapadas o de montaña; para ciudad, quédate con la CVT.',
    },
  ],
  'volkswagen-taos': [
    {
      id: 'comfortline',
      name: 'Comfortline 250 TSI AT',
      price: 112_990_000,
      priceNote: 'Precio sugerido MY2027; algunos concesionarios lo listan entre $112,99 M y $114,99 M. El MY2026 se publica desde $106,99 M.',
      reference: true,
      tagline: 'La entrada ya viene con 150 hp, caja AT8 y ADAS completo de serie.',
      highlights: [
        'Motor 1.4 TSI turbo de 150 hp y 250 Nm, caja automática de 8 velocidades',
        '6 airbags, ESC, ACC con Stop & Go, Front Assist (AEB), punto ciego, tráfico cruzado y Lane Assist',
        'Pantalla VW Play de 10" con AppConnect inalámbrico y clúster digital de 8"',
        'Aire acondicionado Climatic, cargador inalámbrico, Keyless Entry & Start',
        'Asiento del conductor eléctrico con apoyo lumbar, rines de 18" y baúl de 500 L',
        'Suspensión trasera semiindependiente y 4 USB tipo C',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La Comfortline no es una versión básica: ya trae el motor turbo, la caja AT8 y todo el paquete ADAS. Por $7,0 M más, la Highline agrega techo panorámico, Climatronic bizona y pantalla de instrumentos de 10,25".',
    },
    {
      id: 'highline',
      name: 'Highline 250 TSI AT',
      price: 119_990_000,
      priceNote: 'Precio sugerido MY2027; el MY2026 se publica desde $115,99 M.',
      tagline: 'El tope que sí cabe: techo panorámico, Climatronic bizona, cuero y clúster de 10,25".',
      highlights: [
        'Mismo motor 1.4 TSI de 150 hp, caja AT8 y ADAS completo',
        'Techo corredizo panorámico de cristal',
        'Active Info Display de 10,25" (vs. Virtual Cockpit de 8")',
        'Climatronic de 2 zonas, tapicería en cuero y leatherette, iluminación ambiental',
        'Sistema de sonido con subwoofer, retrovisor sin marco antideslumbrante automático',
        'Parrilla con DRL LED y Dynamic Light Assist (luces dinámicas en curva)',
      ],
      adds: [
        'Techo corredizo panorámico de cristal',
        'Active Info Display de 10,25" (vs. Virtual Cockpit de 8")',
        'Climatronic de 2 zonas (vs. Climatic)',
        'Tapicería en combinación de cuero y leatherette con iluminación ambiental personalizable',
        'Sistema de sonido con subwoofer',
        'Retrovisor interior sin marco antideslumbrante automático',
        'Parrilla con DRL LED y Dynamic Light Assist (luces dinámicas en curva)',
      ],
      loses: ['La tapicería de leatherette de la Comfortline se reemplaza por cuero y leatherette'],
      upgrade: 'sube',
      upgradeNote:
        'Por $7,0 M suma techo panorámico, doble zona climática, clúster de 10,25", cuero y luz dinámica. Si el presupuesto llega a $120 M, es la mejor versión para quedarse.',
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  SUV a gasolina                                                     */
  /* ------------------------------------------------------------------ */
  'kia-seltos': [
    {
      id: 'vibrant',
      name: 'Vibrant 2.0 IVT',
      price: 109_990_000,
      reference: true,
      tagline: 'La entrada de la nueva Seltos: 2.0, IVT, pantalla 12,3" y 6 airbags.',
      highlights: [
        'Motor 2.0 L MPI de 147 hp y 179 Nm, caja IVT (CVT) y tracción delantera',
        '6 airbags, ESC/TCS, ABS/EBD, HSA y freno multicolisión',
        'Pantalla de 12,3" con CarPlay/Android Auto inalámbrico, cámara y sensores',
        'Rines de aluminio de 16" y baúl de 483 L',
        'Modos de manejo Eco y Sport',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La entrada de la gama. Si puedes estirar $10,0 M, la Zenith 2.0 agrega el paquete ADAS completo, techo panorámico, pantalla panorámica de 30" y asientos eléctricos.',
    },
    {
      id: 'zenith',
      name: 'Zenith 2.0 IVT',
      price: 119_990_000,
      tagline: 'El salto de equipamiento: ADAS completo, techo panorámico y pantalla de 30".',
      highlights: [
        'Mismo motor 2.0 L de 147 hp, caja IVT y tracción delantera',
        'Paquete ADAS: ACC con Stop & Go, AEB (FCA), LKA, LFA y punto ciego',
        'Techo panorámico One Touch y pantalla panorámica de 30" (12,3" + 12,3")',
        'Climatizador automático bizona, asientos delanteros eléctricos, calefactables y ventilables',
        'Tapicería en ecocuero, cargador inalámbrico, espejo electrocrómico y portón eléctrico',
      ],
      adds: [
        'Paquete ADAS: ACC con Stop & Go, AEB (FCA), LKA, LFA y punto ciego',
        'Techo panorámico One Touch',
        'Pantalla panorámica de 30" (12,3" + 12,3")',
        'Climatizador automático bizona',
        'Asientos delanteros eléctricos, calefactables y ventilables',
        'Tapicería en ecocuero, cargador inalámbrico, espejo electrocrómico y apertura eléctrica del baúl',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El salto más lógico si te quedas en gasolina: +$10,0 M por el paquete ADAS completo, techo panorámico, pantalla de 30" y asientos eléctricos. Es la versión que más equipamiento agrega por peso.',
    },
    {
      id: 'vibrant-hev',
      name: 'Vibrant Híbrida 1.6 HEV',
      price: 119_990_000,
      priceNote: 'Mismo precio que la Zenith 2.0: eliges entre más equipamiento (Zenith) o motor híbrido (Vibrant HEV).',
      tagline: 'El mismo dinero de la Zenith, pero con motor híbrido autorrecargable.',
      highlights: [
        'Motor 1.6 GDi híbrido (HEV) de ~152–155 hp con caja DCT de 6 velocidades y E-Shift',
        'Rines de 18" bitono, manijas flush y freno de estacionamiento electrónico con Auto Hold',
        'Pantalla integrada de 12,3" + display de A/C de 5" y climatizador automático bizona',
        'ABS + ESC + DBC + HAC + MCB, 6 airbags',
        'Consumo homologado cercano a 70 km/gal (WLTP) y más de 1.000 km de autonomía',
      ],
      adds: [
        'Motor 1.6 GDi híbrido (HEV) de ~152–155 hp con caja DCT de 6 vel. y E-Shift',
        'Freno de estacionamiento electrónico con Auto Hold y controles DBC/MCB',
        'Rines de 18" bitono y manijas ocultas tipo flush',
        'Climatizador automático bizona y pantalla de 12,3" + display de A/C de 5"',
        'Consumo homologado cercano a 70 km/gal y autonomía superior a 1.000 km',
      ],
      loses: [
        'Frente a la Zenith 2.0: pierde el techo panorámico, la pantalla panorámica de 30", los asientos eléctricos/ventilados y el paquete ADAS completo',
        'Frente a la Vibrant 2.0: cuesta $10,0 M más',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Misma plata que la Zenith 2.0: si haces muchos kilómetros en ciudad y te importa el consumo, la híbrida es la compra inteligente; si prefieres pantalla de 30", techo y ADAS, quédate con la Zenith 2.0. Confirma potencia, torque y ADAS de la unidad colombiana: Kia no publica todos los datos locales.',
    },
    {
      id: 'zenith-hev',
      name: 'Zenith Híbrida 1.6 HEV',
      price: 129_990_000,
      tagline: 'La híbrida con techo y acabados premium; se sale del presupuesto.',
      highlights: [
        'Motor 1.6 GDi híbrido con caja DCT de 6 velocidades',
        'Techo panorámico One Touch',
        'Tapicería combinada y asiento del conductor eléctrico con soporte lumbar',
        'Asientos delanteros calefactables',
        'Rines de 18" bitono y pantalla de 12,3"',
      ],
      adds: [
        'Techo panorámico One Touch',
        'Tapicería combinada y asiento del conductor eléctrico con soporte lumbar',
        'Asientos delanteros calefactables',
        'Acabados premium sobre la Vibrant HEV',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango (+$10,0 M sobre la Vibrant HEV). Suma confort, pero no recupera el paquete ADAS completo de la Zenith 2.0; confirma qué asistencias incluye antes de pagar.',
    },
    {
      id: 'x-line-hev',
      name: 'X-Line Híbrida 1.6 HEV',
      price: 136_990_000,
      tagline: 'La híbrida tope: rines 19", cámara 360° y acabados X-Line.',
      highlights: [
        'Motor 1.6 GDi híbrido con caja DCT de 6 velocidades',
        'Rines de 19" y detalles exteriores X-Line',
        'Cámara 360° con monitor de punto ciego',
        'Techo panorámico, tapicería premium y asientos eléctricos (según ficha)',
      ],
      adds: [
        'Rines de 19" (vs. 18")',
        'Cámara 360° con monitor de punto ciego',
        'Detalles exteriores e interiores específicos X-Line',
        'Parte del equipamiento de la Zenith HEV',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango. Es la híbrida más equipada, pero a $136,99 M compite con SUV premium y eléctricos de otro nivel.',
    },
  ],
  'mazda-cx-30': [
    {
      id: 's-20',
      name: 'S 2.0 AT',
      price: 100_000_000,
      priceNote: 'Precio de lanzamiento de la nueva versión de entrada.',
      tagline: 'La nueva entrada: misma mecánica 2.0 y caja AT6, pero sin MHEV y con menos pantalla.',
      highlights: [
        'Motor 2.0 L Skyactiv-G de 153 hp y 200 Nm, caja automática de 6 velocidades',
        '7 airbags, DSC, TCS, ABS/EBD/BA, GVC+, ESS, HAC y TPMS',
        'Rines de aleación de 16" (215/65 R16) y tapicería en tela',
        'Pantalla TFT de 8" con Android Auto/Apple CarPlay con cable',
        'Aire acondicionado manual y panel de instrumentos de 7"',
        'Asistencias limitadas: sin paquete i-Activsense completo ni MHEV',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la CX-30 más barata, pero pierde pantalla de 10,25", rines 18", clima automático, cámara y sensores. Por $8,15 M más, la Touring es un salto que se disfruta todos los días.',
    },
    {
      id: 'touring',
      name: 'Touring 2.0 AT',
      price: 108_150_000,
      reference: true,
      tagline: 'El punto de equilibrio: pantalla 10,25", rines 18", clima dual, cámara y 8 sensores.',
      highlights: [
        'Motor 2.0 L Skyactiv-G de 153 hp y 200 Nm, caja automática 6AT',
        'Pantalla central Mazda Connect de 10,25" con Apple CarPlay inalámbrico y 8 parlantes',
        'Aire acondicionado automático dual con rejillas traseras',
        'Cámara de reversa y 8 sensores de parqueo (delanteros y traseros)',
        'Rines de aleación de 18" (215/55 R18)',
        '7 airbags, Euro NCAP 5★ (2019) e IIHS TSP+',
        'Baúl de 430 L y garantía de 5 años sin límite de kilometraje',
      ],
      adds: [
        'Rines de aleación de 18" (vs. 16")',
        'Pantalla central de 10,25" con Apple CarPlay inalámbrico',
        'Aire acondicionado automático dual con rejillas traseras',
        'Cámara de reversa y 8 sensores de parqueo (delanteros y traseros)',
        'Espejo retrovisor interior con atenuación automática',
        'Apertura inteligente de puertas y encendido por botón',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El punto de equilibrio de la gama: por $8,15 M sobre la S ya tienes pantalla 10,25", rines 18", clima dual, cámara y sensores. Es la CX-30 que recomendamos si no necesitas ADAS.',
    },
    {
      id: 'touring-mhev',
      name: 'Touring 2.0 MHEV',
      price: 114_850_000,
      tagline: 'Misma Touring con hibridación ligera de 24 V y frenado regenerativo.',
      highlights: [
        'Motor 2.0 L e-Skyactiv-G de 153 hp con sistema mild hybrid de 24 V',
        'Generador-arrancador integrado (ISG), batería de iones de litio e i-Stop',
        'Frenado regenerativo y asistencia de torque en aceleraciones',
        'Mismo equipamiento de la Touring 2.0 (pantalla 10,25", rines 18", clima dual)',
        '7 airbags y caja automática 6AT',
      ],
      adds: [
        'Sistema mild hybrid de 24 V con asistente ISG, frenado regenerativo e i-Stop',
        'Asistencia de torque y menor consumo en ciudad (mejora de hasta 15% según Mazda)',
        'Mismo equipamiento de la Touring 2.0',
      ],
      upgrade: 'depende',
      upgradeNote:
        '+$6,7 M por microhibridación de 24 V: ahorra algo de combustible en ciudad, pero no es un híbrido completo y no cambia la experiencia de manejo. Si haces mucha ciudad, calcula si el ahorro justifica el sobreprecio; si no, la Touring 2.0 es suficiente.',
    },
    {
      id: 'grand-touring-mhev',
      name: 'Grand Touring 2.0 MHEV',
      price: 126_800_000,
      tagline: 'La primera con ADAS completo, techo, cuero, HUD y Bose; ya supera el rango.',
      highlights: [
        'Motor 2.0 L MHEV de 153 hp y caja automática 6AT',
        'Paquete i-Activsense completo: AEB, punto ciego (BSM), tráfico cruzado trasero (RCTA) y crucero adaptativo',
        'Techo corredizo eléctrico',
        'Asientos en cuero/vinil-cuero y asiento del conductor eléctrico con memoria',
        'Head-up display (HUD) a color y sistema de audio Bose de 12 parlantes',
        'Rines de 18" y espejo electrocrómico',
      ],
      adds: [
        'Paquete i-Activsense completo: AEB, punto ciego (BSM), tráfico cruzado trasero (RCTA) y crucero adaptativo',
        'Techo corredizo eléctrico',
        'Asientos en cuero/vinil-cuero y asiento del conductor eléctrico con memoria',
        'Head-up display (HUD) a color y sistema de audio Bose de 12 parlantes',
        'Rines de 18" de diseño específico y espejo electrocrómico',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango (+$18,65 M sobre la Touring). Es la primera CX-30 con ADAS completo, techo, cuero y Bose; si eso es indispensable, tendrías que estirar el presupuesto $6,8 M por encima del tope.',
    },
    {
      id: 'grand-touring-lx-mhev',
      name: 'Grand Touring LX 2.0 MHEV',
      price: 137_400_000,
      tagline: 'Acabados premium sobre la Grand Touring: techo panorámico, ventilación y cámara 360°.',
      highlights: [
        'Motor 2.0 L MHEV de 153 hp y caja automática 6AT',
        'Techo corredizo panorámico',
        'Asientos delanteros ventilados y calefactables; tapicería de cuero Napa',
        'Cámara 360° y parqueo asistido (según ficha)',
        'Paquete i-Activsense completo y HUD',
      ],
      adds: [
        'Techo corredizo panorámico',
        'Asientos delanteros ventilados y calefactables',
        'Tapicería de cuero Napa y acabados premium adicionales',
        'Cámara 360° y parqueo asistido (según ficha)',
        'Rines de 18" de diseño exclusivo',
      ],
      upgrade: 'no',
      upgradeNote: 'Fuera de rango. Es un escalón de lujo sobre la Grand Touring; no compensa el sobreprecio dentro de este presupuesto.',
    },
    {
      id: 'carbon-edition-awd',
      name: 'Grand Touring LX 2.5 Carbon Edition AWD',
      price: 146_450_000,
      tagline: 'El tope: motor 2.5 de 186 hp, tracción integral AWD y acabados Carbon Edition.',
      highlights: [
        'Motor 2.5 L Skyactiv-G de 186 hp y 252 Nm',
        'Tracción integral i-Activ AWD',
        'Acabados Carbon Edition: rines oscuros, techo negro y tapicería específica',
        'Parte del equipamiento de la Grand Touring LX (techo panorámico, HUD, ADAS, cuero)',
      ],
      adds: [
        'Motor 2.5 L de 186 hp y 252 Nm (vs. 2.0 de 153 hp)',
        'Tracción integral i-Activ AWD',
        'Acabados Carbon Edition (rines oscuros, techo negro, tapicería específica)',
        'Parte del equipamiento de la Grand Touring LX',
      ],
      loses: [
        'Consumo: motor más grande y AWD (estimado 10,5–11,5 km/L)',
        'Precio muy por encima del rango ($26,45 M sobre el tope)',
      ],
      upgrade: 'no',
      upgradeNote: 'Fuera de rango. Solo para quien busca la CX-30 más potente y con AWD, sin límite de presupuesto.',
    },
  ],
  'honda-hr-v': [
    {
      id: 'x-tyle',
      name: 'X-Tyle 1.5 CVT',
      price: 101_900_000,
      priceNote: 'Precio promocional nov.–dic. 2026; varía con frecuencia y otras listas lo publican hasta en $110,9 M.',
      reference: true,
      tagline: 'La entrada: 119 hp, CVT, 6 airbags, cámara y Magic Seat; sin Honda Sensing.',
      highlights: [
        'Motor 1.5 L i-VTEC de 119 hp y 145 Nm, caja CVT con modo Sport',
        '6 airbags, VSA, HSA, HDC, TPMS y LaneWatch (punto ciego por cámara)',
        'Pantalla de 8" con Apple CarPlay inalámbrico y Android Auto por cable',
        'Climatizador digital de una zona, tapicería en tela y asientos Magic Seat ULT',
        'Rines de 17" bitono, cámara de reversa y baúl de 354 L',
        'Sin Honda Sensing: no incluye AEB, ACC ni centrado de carril',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la entrada más barata al HR-V y ya trae 6 airbags, cámara y Magic Seat. Si buscas seguridad activa, tendrás que subir a la Prestige: +$8,0 M por Honda Sensing, cuero y cargador inalámbrico.',
    },
    {
      id: 'prestige',
      name: 'Prestige 1.5 CVT',
      price: 109_900_000,
      priceNote: 'Precio promocional; otras listas lo publican hasta en $122,9 M. Confirma el precio vigente antes de separar.',
      tagline: 'El salto de seguridad: Honda Sensing completo, cuero, cargador inalámbrico y más confort.',
      highlights: [
        'Mismo motor 1.5 L de 119 hp y caja CVT con modo Sport',
        'Honda Sensing: CMBS (frenado autónomo), ACC, LKAS, LDW y RDM',
        'Tapicería en cuero, volante y palanca en cuero',
        'Cargador inalámbrico para celular y espejo antideslumbrante automático',
        'Exploradoras LED, rines de 17" bitono, levas de cambio y sensores de parqueo',
        'Climatizador automático y asientos Magic Seat ULT',
      ],
      adds: [
        'Honda Sensing: CMBS (frenado autónomo de emergencia), ACC, LKAS, LDW y RDM',
        'Tapicería en cuero, volante y palanca en cuero',
        'Cargador inalámbrico para celular',
        'Exploradoras LED y faros antiniebla LED',
        'Espejo interior antideslumbrante automático y levas de cambio',
        'Sensores de parqueo delanteros y traseros (según ficha)',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $8,0 M sobre la X-Tyle ganas Honda Sensing completo, cuero, cargador inalámbrico, exploradoras y más confort. Si el precio promocional se mantiene, es la versión que recomendamos.',
    },
  ],
  'renault-arkana': [
    {
      id: 'evolution',
      name: 'E-Tech Evolution',
      price: 109_990_000,
      priceNote: 'Renault la publica desde $109,99 M; algunos concesionarios la listan entre $110,19 M y $110,29 M.',
      reference: true,
      tagline: 'La entrada: turbo 1.3 mild hybrid, EDC7, AEB y pantalla 9,3" desde $109,99 M.',
      highlights: [
        'Motor 1.3 L turbo mild hybrid 12V de 140 hp y 260 Nm',
        'Caja automática EDC de doble embrague y 7 velocidades',
        '6 airbags, ESP, AEB, punto ciego, tráfico cruzado, crucero adaptativo y mantenimiento de carril',
        'Pantalla multimedia de 9,3" con replicación inalámbrica y clúster digital de 10,2"',
        'Cargador inalámbrico, cámara de reversa, sensores delanteros y traseros',
        'Rines de aluminio de 17", baúl de 513 L y garantía de 5 años o 100.000 km',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La Evolution ya trae lo esencial: AEB, ACC, punto ciego, cámara, sensores y pantalla 9,3". Si no necesitas techo ni cuero, es la Arkana que mejor encaja en el presupuesto.',
    },
    {
      id: 'esprit-alpine',
      name: 'E-Tech Esprit Alpine',
      price: 125_990_000,
      tagline: 'El tope deportivo: cuero/Alcántara, techo, Bose, cámara 360° y acabados Alpine.',
      highlights: [
        'Mismo motor 1.3 L turbo mild hybrid de 140 hp y EDC7',
        'Rines de 18" de aluminio diamantados esprit Alpine',
        'Sistema de audio premium Bose con 9 parlantes',
        'Cojinería Alcántara esprit Alpine y techo bitono',
        'Sunroof con apertura tipo spoiler',
        'Cámara 360°, sensores laterales, Easy Park Assist, asientos eléctricos y calefactables, volante calefactable',
      ],
      adds: [
        'Rines de 18" de aluminio diamantados esprit Alpine',
        'Sistema de audio premium Bose con 9 parlantes',
        'Cojinería Alcántara esprit Alpine y techo bitono',
        'Sunroof con apertura tipo spoiler',
        'Cámara 360°, sensores laterales y Easy Park Assist',
        'Asientos delanteros eléctricos y calefactables, volante calefactable y detalles Alpine',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango (+$16,0 M sobre la Evolution). Es mucho equipo, pero cuesta 15% más y la Evolution ya trae AEB, ACC y punto ciego. Solo se justifica si el presupuesto no es el límite.',
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  Híbridos                                                           */
  /* ------------------------------------------------------------------ */
  'toyota-corolla': [
    {
      id: 'xli',
      name: 'XLI 1.8 HEV',
      price: 109_900_000,
      reference: true,
      tagline: 'La única híbrida del Corolla que cabe en el rango: 7 airbags y 22 km/L, pero sin Toyota Safety Sense.',
      highlights: [
        'Híbrido 1.8 L de 121 hp combinados con caja e-CVT',
        '7 airbags, VSC, TRC, HAC, ABS/EBD/BA y estructura TNGA',
        'Pantalla táctil de 9"/10" con Apple CarPlay/Android Auto, cámara de reversa y aire digital',
        'Smart Start + Smart Entry, control crucero convencional y TPMS',
        'Rines de acero de 16" (205/55 R16) y faros LED',
        'Sin Toyota Safety Sense: no hay PCS, LTA, AHB ni crucero adaptativo',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la única versión híbrida que cabe en el presupuesto. Ojo: no trae Toyota Safety Sense; eso llega solo en la SEG ($135,2 M). Si la seguridad activa es prioridad, tendrías que salir del rango.',
    },
    {
      id: 'xei',
      name: 'XEI 1.8 HEV',
      price: 122_200_000,
      tagline: 'Sube cuero, rines 17", clima bizona y conectividad inalámbrica, pero sigue sin TSS.',
      highlights: [
        'Mismo híbrido 1.8 L de 121 hp y e-CVT',
        'Rines de aleación de 17" (225/45 R17)',
        'Cojinería en cuero y aire acondicionado automático bizona',
        'Pantalla de 10" con conectividad inalámbrica',
        '7 airbags y estructura TNGA',
        'Sin Toyota Safety Sense: no incluye PCS, LTA, AHB ni ACC',
      ],
      adds: [
        'Rines de aleación de 17" (vs. acero 16")',
        'Cojinería en cuero',
        'Aire acondicionado automático bizona',
        'Pantalla de 10" con conectividad inalámbrica',
      ],
      loses: ['No agrega Toyota Safety Sense: sigue sin PCS, LTA, AHB ni crucero adaptativo'],
      upgrade: 'no',
      upgradeNote:
        'Por $12,3 M más que la XLI ganas acabados y conectividad, pero no la seguridad activa. Además se sale del rango. No es un buen salto si buscas valor.',
    },
    {
      id: 'gr-s',
      name: 'GR-S 2.0',
      price: 131_200_000,
      tagline: 'La deportiva: motor 2.0 de 169 hp, CVT y estética GR-S; deja de ser híbrido.',
      highlights: [
        'Motor 2.0 L de 169 hp y 203 Nm, CVT con 10 relaciones simuladas',
        'Consumo de referencia ~12,8 km/L (7,8 L/100 km), gasolina extra',
        'Estética GR-S: parrilla, faldones, rines y tapicería con diseño deportivo',
        '7 airbags y estructura TNGA',
        'Suspensión y dirección con puesta a punto específica GR-S',
      ],
      adds: [
        'Motor 2.0 L de 169 hp y 203 Nm (vs. híbrido de 121 hp)',
        'Transmisión CVT con 10 relaciones simuladas',
        'Puesta a punto y estética GR-S (parrilla, faldones, rines, tapicería)',
      ],
      loses: [
        'Pierde el sistema híbrido: el consumo sube de ~22 km/L a ~12,8 km/L',
        'Sale del rango (+$21,3 M sobre la XLI)',
      ],
      upgrade: 'no',
      upgradeNote:
        'Solo tiene sentido si buscas deportividad y aceptas salir del rango y renunciar a la hibridación. Para el uso diario, la XLI gasta mucho menos.',
    },
    {
      id: 'seg',
      name: 'SEG 1.8 HEV',
      price: 135_200_000,
      tagline: 'La tope: por fin suma Toyota Safety Sense 3.0, techo, cuero y asiento eléctrico.',
      highlights: [
        'Híbrido 1.8 L de 121 hp y e-CVT',
        'Toyota Safety Sense 3.0: PCS con peatones/ciclistas/motos, LTA, AHB y crucero adaptativo ACC',
        'Techo corredizo panorámico',
        'Asientos en cuero y ajuste eléctrico del conductor',
        'Rines de aleación de 17" bitono',
        'Pantalla de 10", 7 airbags y garantía de 5 años',
      ],
      adds: [
        'Toyota Safety Sense 3.0: PCS, LTA, AHB y crucero adaptativo ACC',
        'Techo corredizo panorámico',
        'Asientos en cuero y ajuste eléctrico del conductor',
        'Rines de aleación de 17" bitono',
        'Regresa al motor híbrido 1.8 de 121 hp',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Es la única forma de tener el Corolla con Toyota Safety Sense, techo y cuero, pero cuesta $25,3 M más que la XLI y se sale del rango. Si la seguridad activa es innegociable, compara con el Yaris HEV XS o el Kia K3 GT Line, que sí caben.',
    },
  ],
  'kia-niro': [
    {
      id: 'desire',
      name: 'Desire HEV',
      price: 115_990_000,
      reference: true,
      tagline: 'La entrada híbrida: 139 hp, DCT6, 7 airbags y pantalla 12,3" desde $115,99 M.',
      highlights: [
        'Híbrido 1.6 L GDi de 139 hp y 265 Nm, caja DCT de 6 velocidades con E-Shift',
        '7 airbags, ESC, TCS, ABS/EBD, HSA, TPMS, EPB con Auto Hold y freno multicolisión',
        'Pantalla central de 12,3" con Apple CarPlay/Android Auto inalámbrico y 6 parlantes',
        'Aire acondicionado automático bizona, cámara de reversa y sensores delanteros y traseros',
        'Rines de aluminio de 16", tapicería en tela y baúl de 425 L',
        'Consumo homologado de 92 km/gal (≈24,3 km/L) y más de 1.000 km de autonomía',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La Desire es la única Niro que cabe en el rango y ya trae 7 airbags, pantalla 12,3", cámara, sensores y clima bizona. Si quieres ADAS, tienes que saltar a la Zenith, que se sale del presupuesto.',
    },
    {
      id: 'zenith',
      name: 'Zenith HEV',
      price: 129_990_000,
      priceNote: 'Kia publica $129,99 M; algunas fichas de concesionario listan $124,99 M. Confirma el precio vigente.',
      tagline: 'El tope: ADAS completo, techo panorámico, rines 18", cuero y asientos eléctricos.',
      highlights: [
        'Mismo híbrido 1.6 L de 139 hp y DCT6',
        'Paquete ADAS: ACC con Stop & Go, AEB (FCA), LKA, LFA, punto ciego (BCA) y tráfico cruzado',
        'Techo panorámico One Touch y rines de aluminio de 18"',
        'Tapicería combinada en ecocuero, asientos delanteros eléctricos y traseros reclinables',
        'Cargador inalámbrico, apertura eléctrica del baúl, espejo electrocrómico y salida de aire trasera',
        'Dial rotativo Shift by Wire y seguro eléctrico para niños',
      ],
      adds: [
        'Paquete ADAS: ACC con Stop & Go, AEB (FCA), LKA, LFA, punto ciego (BCA) y tráfico cruzado',
        'Techo panorámico One Touch y rines de 18"',
        'Tapicería combinada en ecocuero y asientos delanteros eléctricos',
        'Asientos traseros reclinables y salida de aire trasera',
        'Cargador inalámbrico, apertura eléctrica del baúl y espejo electrocrómico',
        'Dial rotativo Shift by Wire y seguro eléctrico para niños',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango (+$14,0 M sobre la Desire). Es la única forma de tener ADAS en el Niro; si eso es indispensable, compara con Kia Seltos Zenith ($119,99 M) o VW Taos Highline ($119,99 M), que sí caben.',
    },
  ],
  'mg-zs': [
    {
      id: 'hybrid-plus-deluxe',
      name: 'Hybrid+ Deluxe',
      price: 109_990_000,
      priceNote: 'Existe precio de "Servicio Especial" desde $106,99 M para la misma versión DLX, con condiciones comerciales específicas; pídelo por escrito.',
      reference: true,
      tagline: 'Una sola versión, muy equipada: 194 hp, ADAS completo y cámara 360°.',
      highlights: [
        'Híbrido 1.5 L + motor eléctrico (HEV+) de 194 hp y 465 Nm combinados',
        'Transmisión automática con selector electrónico y batería de 1,83 kWh',
        '6 airbags, ESP/TCS y paquete ADAS completo MG Pilot: ACC, AEB, LKA, BSM, RCTA, DOW y cámara 360°',
        'Pantalla de 12,3" con CarPlay/Android Auto, clúster digital de 7" y 6 parlantes',
        'Techo panorámico, asiento del conductor eléctrico, cuero sintético, A/C automático y rines de 18"',
        'Garantía de 7 años o 150.000 km; Euro NCAP 4★ (2024)',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'No hay escalón de equipamiento: es una sola versión muy completa. La única decisión es si calificas al precio de Servicio Especial ($106,99 M), que exige condiciones comerciales específicas.',
    },
  ],
  'chery-tiggo-7': [
    {
      id: 'mhev-luxury',
      name: 'MHEV Luxury',
      price: 109_990_000,
      reference: true,
      tagline: 'Una sola versión, muy equipada: no hay escalón que subir.',
      highlights: [
        'Motor 1.5 L turbo + mild hybrid de 48 V: 145 hp y 210 Nm, caja M-CVT',
        '6 airbags, ESP/TCS, ABS/EBD, HAC, HDC y TPMS',
        'Pantalla dual de 24,6" (12,3" + 12,3") con CarPlay/Android Auto inalámbrico y audio Sony de 8 parlantes',
        'Techo panorámico con sunroof, cuero ecológico, asientos delanteros eléctricos y cámara 360° HD',
        'Rines de 18", portón trasero eléctrico, cargador inalámbrico y luz ambiente multicolor',
        'Garantía de 8 años sin límite de kilometraje; baúl de 475 L (hasta 1.500 L)',
        'Sin ADAS avanzado: no incluye AEB, crucero adaptativo ni punto ciego',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'No hay versiones superiores: todo el equipamiento de confort viene de serie. Si lo que buscas es AEB, crucero adaptativo o punto ciego, este modelo no los ofrece; tendrías que mirar otro carro.',
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  Eléctricos                                                         */
  /* ------------------------------------------------------------------ */
  'byd-yuan-up': [
    {
      id: 'gs',
      name: 'GS 45,1 kWh',
      price: 99_990_000,
      reference: true,
      tagline: 'La entrada eléctrica: 174 hp, 380 km NEDC, cámara 360° y pantalla giratoria 12,8".',
      highlights: [
        'Motor eléctrico delantero de 174 hp y 290 Nm; 0–100 km/h en 7,9 s',
        'Batería Blade LFP de 45,1 kWh; autonomía de 380 km (NEDC)',
        'Carga DC hasta 65 kW (~1 h) y AC 5,6 kW (~8 h); V2L',
        '6 airbags, ESC, ABS/EBD, EPB con Auto Hold, TPMS y cámara 360°',
        'Pantalla giratoria de 12,8", clúster de 8,8", asientos delanteros eléctricos y cargador inalámbrico',
        'Baúl de 265 L (1.210 L abatido), rines de 17"',
        'Sin ADAS: solo control crucero convencional',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es la entrada eléctrica más barata del rango y ya trae 174 hp, cámara 360° y pantalla giratoria. Si haces carretera o quieres AEB y crucero adaptativo, el siguiente escalón (Lux) es el que marca la diferencia.',
    },
    {
      id: 'lux',
      name: 'Lux 45,1 kWh',
      price: 114_990_000,
      tagline: 'El salto de seguridad: ADAS completo y techo panorámico, con la misma batería.',
      highlights: [
        'Mismo motor de 174 hp, batería de 45,1 kWh y 380 km NEDC',
        'Paquete ADAS completo: AEB, ACC, mantenimiento y centrado de carril, punto ciego, tráfico cruzado trasero, frenado automático en reversa y reconocimiento de señales',
        'Techo panorámico fijo y barras de techo metalizadas',
        'Cámara 360°, sensores delanteros y traseros, asientos eléctricos y cargador inalámbrico',
        'Pantalla giratoria de 12,8", clúster de 8,8", CarPlay/Android Auto y audio de 6 parlantes',
        'Baúl de 265 L (1.210 L abatido), rines de 17"',
      ],
      adds: [
        'Paquete ADAS completo: AEB, ACC, mantenimiento y centrado de carril, punto ciego, tráfico cruzado trasero, frenado automático en reversa, alerta de colisión trasera y reconocimiento de señales',
        'Techo panorámico fijo',
        'Barras de techo en acabado metalizado',
        'Rediseño de parachoques frontal con radar',
        'Sensor de lluvia y luces; acceso NFC (opcional)',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $15,0 M agregas el paquete ADAS completo y el techo panorámico, sin cambiar batería ni autonomía. Es la versión que convierte al Yuan Up en un eléctrico completo para carretera.',
    },
    {
      id: 'dm-i',
      name: 'DM-i GS (híbrido enchufable)',
      price: 119_990_000,
      priceNote: 'Otra motorización dentro de la misma referencia: híbrido enchufable, no 100% eléctrico.',
      tagline: 'Otra mecánica: súper híbrido enchufable de 209 hp, 100 km EV y 1.100 km de autonomía total.',
      highlights: [
        'Motor 1.5 L a gasolina de 97 hp + motor eléctrico de 194,5 hp; 209 hp combinados',
        'Batería Blade LFP de 18,03 kWh; hasta 100 km en modo eléctrico (NEDC) y 1.100 km totales',
        'Caja automática, tracción delantera, 0–100 km/h en 7,5 s y tanque de 45 L',
        'Carga AC hasta 6,6 kW (~3 h) y función V2L; tracción delantera',
        'Más de 15 ADAS: ACC, AEB, punto ciego, carriles, reconocimiento de señales y luces altas automáticas',
        'Techo panorámico, compuerta trasera eléctrica, cámara 360°, pantalla 12,8" y 6 airbags',
      ],
      adds: [
        'Motorización DM-i: 1.5 L a gasolina + motor eléctrico, 209 hp combinados',
        'Batería de 18,03 kWh y hasta 100 km en modo eléctrico (NEDC)',
        'Autonomía total de hasta 1.100 km y tanque de 45 L',
        'Carga AC hasta 6,6 kW y función V2L',
        'Compuerta trasera eléctrica y techo panorámico',
        'Más de 15 asistencias ADAS (ACC, AEB, punto ciego, carriles, señales)',
      ],
      loses: [
        'Es híbrido enchufable, no 100% eléctrico: requiere gasolina y mantenimiento de motor térmico',
        'Pesa más (≈1.620 kg) y la mecánica es más compleja',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Por $5,0 M más que la Lux obtienes la misma tecnología ADAS, techo y compuerta eléctrica, pero con motor a gasolina y 1.100 km de autonomía. Es la versión para quien quiere electrificación sin depender del enchufe; si puedes cargar en casa y haces trayectos urbanos, la Lux eléctrica es más simple.',
    },
  ],
  'tesla-model-y': [
    {
      id: 'premium-rwd',
      name: 'Premium RWD',
      price: 119_990_000,
      priceNote: 'Precio de lista. Con bono de contado de dic. 2026 queda en $107,99 M; el bono no es acumulable con la financiación 0% a 36 meses.',
      reference: true,
      tagline: 'El Model Y de entrada: 299 hp, 466 km WLTP y el mejor precio por espacio.',
      highlights: [
        'Motor trasero de 299 hp y 440 Nm; 0–100 km/h en 5,9 s',
        'Batería LFP de ~60 kWh y 466 km WLTP',
        'Autopilot, cámara 360°, techo panorámico y baúl de 854 L + frunk de 116 L',
        'Carga DC hasta 175 kW y AC hasta 11 kW',
        '7 airbags y Euro NCAP 5★ (2025)',
        'Garantía de 4 años u 80.000 km; batería y tren motriz 8 años o 160.000 km',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Es el único Model Y que cabe en el rango y el que tiene el bono de contado de diciembre. La versión AWD cuesta $25,0 M más y se sale del presupuesto.',
    },
    {
      id: 'premium-awd',
      name: 'Premium AWD',
      price: 144_990_000,
      tagline: 'Tracción integral y más autonomía; se sale del presupuesto.',
      highlights: [
        'Doble motor eléctrico y tracción integral AWD',
        'Más potencia y aceleración que el RWD',
        'Batería de mayor capacidad y más autonomía WLTP',
        'Mismo equipamiento de tecnología, seguridad y espacio del Model Y',
      ],
      adds: [
        'Segundo motor eléctrico y tracción integral AWD',
        'Mayor potencia y aceleración',
        'Batería de mayor capacidad y autonomía superior a la del RWD',
      ],
      loses: [
        'Precio: +$25,0 M frente al RWD',
        'Sale del rango de $120 M; el bono de contado de diciembre no aplica a esta versión',
      ],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango. Solo se justifica si necesitas AWD y puedes estirar el presupuesto muy por encima de $120 M.',
    },
  ],
  'byd-sealion-7': [
    {
      id: 'rwd',
      name: 'RWD 71,8 kWh',
      price: 116_990_000,
      priceNote: 'Precio de lanzamiento para las primeras 200 unidades; después puede subir.',
      reference: true,
      tagline: 'La entrada: 228 hp, 440 km WLTC, 9 airbags y ADAS completo por $116,99 M.',
      highlights: [
        'Motor eléctrico trasero de 228 hp y 380 Nm; 0–100 km/h en 7,3 s',
        'Batería Blade LFP de 71,8 kWh y 440 km WLTC',
        'Carga DC hasta 110 kW y AC hasta 7 kW; V2L',
        '9 airbags, Euro NCAP 5★ (2025) y ADAS completo con ACC Stop & Go, AEB, punto ciego y cámara 360°',
        'Baúl de 520 L + frunk de 58 L y techo panorámico',
        'Garantía de 6 años o 150.000 km; batería 8 años o 150.000 km',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'La RWD es la única Sealion 7 que cabe en el rango y ya trae 9 airbags, ADAS completo y 440 km WLTC. La AWD duplica la apuesta en potencia, pero cuesta $53,0 M más.',
    },
    {
      id: 'awd',
      name: 'AWD 82,5 kWh',
      price: 169_990_000,
      tagline: 'Doble motor, más de 520 hp y AWD; se sale por completo del presupuesto.',
      highlights: [
        'Doble motor eléctrico con tracción integral AWD y más de 520 hp',
        'Aceleración notablemente superior (0–100 km/h en torno a 4,5 s según ficha internacional)',
        'Batería de mayor capacidad (≈82,5 kWh) y más autonomía',
        'Suspensión y frenos reforzados para el AWD',
        'Mismo equipamiento de seguridad y tecnología de la gama',
      ],
      adds: [
        'Segundo motor eléctrico y tracción integral AWD',
        'Más de 520 hp y aceleración cercana a 4,5 s',
        'Batería de mayor capacidad (≈82,5 kWh) y autonomía superior',
        'Suspensión y frenos reforzados',
      ],
      loses: ['Precio: +$53,0 M frente a la RWD', 'Sale del rango por $50 M'],
      upgrade: 'no',
      upgradeNote:
        'Fuera de rango. Es una versión de desempeño que compite en otra liga de precio; no tiene sentido dentro de un presupuesto de $120 M.',
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  Nuevos finalistas                                                  */
  /* ------------------------------------------------------------------ */
  'chevrolet-onix-sedan': [
    {
      id: 'lt-mt',
      name: 'LT MT',
      price: 73_870_000,
      reference: true,
      tagline: 'El Chevrolet de los $70 y pocos: turbo, 6 airbags y baúl de 500 L.',
      highlights: [
        'Motor 1.0 L turbo de 3 cilindros, 115 hp y 160 Nm; caja manual de 5 velocidades',
        '6 airbags, ESC StabiliTrak, TCS, ABS/EBD, HSA, TPMS e ISOFIX',
        'Smart Key + botón de encendido, pantalla de 8" con CarPlay/Android Auto inalámbricos',
        'OnStar con asistencia 24/7 + Wi-Fi nativo, control crucero y aire acondicionado',
        'Rines de acero de 15", 4 parlantes; sin cámara de reversa ni sensores',
        'Baúl de 500 L, tanque de 44 L y consumo de referencia de 14,8 km/L (MT, Inmetro Brasil)',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Por $4,2 M más, la LT AT suma caja automática de 6 vel., cámara de reversa, pantalla de 11", clúster digital de 8", climatizador digital, 6 parlantes y encendido remoto. Es el salto más lógico si puedes estirar.',
    },
    {
      id: 'lt-at',
      name: 'LT AT',
      price: 78_070_000,
      tagline: 'El salto de tecnología: caja automática 6AT, cámara, pantalla 11", clúster 8" y clima digital.',
      highlights: [
        'Mismo motor 1.0 turbo de 115 hp y 160 Nm; caja automática de 6 velocidades',
        '6 airbags, ESC, TCS, ABS/EBD, HSA, TPMS e ISOFIX',
        'Pantalla multimedia de 11" + clúster digital configurable de 8"',
        'Cámara de reversa, climatizador digital, 6 parlantes y encendido remoto con MyChevrolet App',
        'Smart Key, OnStar + Wi-Fi y control crucero',
        'Rines de acero de 15"; consumo de referencia ~13,2 km/L (AT, Inmetro Brasil)',
      ],
      adds: [
        'Transmisión automática de 6 velocidades',
        'Cámara de reversa',
        'Pantalla multimedia de 11" + clúster digital configurable de 8"',
        'Climatizador digital automático',
        '6 parlantes (vs. 4)',
        'Encendido remoto con MyChevrolet App',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $4,2 M pasas a automático y ganas pantalla 11", clúster digital, cámara y clima automático. Es la versión con mejor relación precio/equipamiento de la gama.',
    },
    {
      id: 'ltz-at',
      name: 'LTZ AT',
      price: 86_070_000,
      tagline: 'Más presencia: rines 16", faros full LED, ecocuero y sensores traseros.',
      highlights: [
        'Mismo motor 1.0 turbo de 115 hp y caja automática 6AT',
        'Rines de aleación de 16" (195/55 R16) y faros delanteros full LED con DRL integradas',
        'Asientos en tela y ecocuero; volante deportivo forrado en ecocuero',
        'Sensores de parqueo posteriores y faros antiniebla LED (según ficha)',
        'Pantalla de 11", clúster digital de 8", cámara de reversa y climatizador digital',
        '6 airbags, ESC, TCS, ABS/EBD, HSA y TPMS; sin ADAS',
      ],
      adds: [
        'Rines de aleación de 16" (vs. acero 15")',
        'Faros delanteros full LED con DRL integradas',
        'Asientos en tela y ecocuero; volante forrado en ecocuero',
        'Sensores de parqueo posteriores',
        'Faros antiniebla LED (según ficha)',
      ],
      upgrade: 'depende',
      upgradeNote:
        '+$8,0 M por diseño (rines 16", LED, ecocuero) y sensores traseros; la mecánica y la pantalla son iguales a la LT AT. Vale si te importa la presencia; si buscas seguridad activa, ninguna versión del Onix la trae.',
    },
    {
      id: 'premier-at',
      name: 'Premier AT',
      price: 90_070_000,
      tagline: 'El tope: punto ciego, sensores delanteros, Easy Park, cargador inalámbrico y tapicería bitono.',
      highlights: [
        'Mismo motor 1.0 turbo de 115 hp y caja automática 6AT',
        'Alerta de punto ciego y sensores de parqueo delanteros y posteriores',
        'Asistente de estacionamiento semi-automático (Easy Park)',
        'Cargador inalámbrico para celular y tapicería premium bitono',
        'Faros antiniebla tipo proyector LED, rines de 16" bitono',
        'Pantalla de 11", clúster digital de 8", cámara de reversa y clima digital',
        'Sin frenado autónomo de emergencia (AEB)',
      ],
      adds: [
        'Alerta de punto ciego',
        'Sensores de parqueo delanteros y posteriores',
        'Asistente de estacionamiento semi-automático (Easy Park)',
        'Cargador inalámbrico para celular',
        'Tapicería premium bitono y faros antiniebla tipo proyector LED',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $4,0 M sobre la LTZ es la única forma de tener punto ciego, sensores delanteros, Easy Park y cargador inalámbrico en el Onix. No incluye frenado autónomo de emergencia.',
    },
  ],
  'renault-kardian': [
    {
      id: 'evolution-mt',
      name: 'Evolution MT',
      price: 79_990_000,
      tagline: 'La entrada: 1.6 de 110 hp, caja manual 5 y pantalla openR de 10".',
      highlights: [
        'Motor 1.6 L SCe de 110 hp y 153 Nm; caja manual de 5 velocidades',
        '6 airbags, ESP, HSA, TPMS, control crucero y limitador de velocidad',
        'Clúster digital de 7" y pantalla openR link de 10" con CarPlay/Android Auto inalámbrico',
        'Faros full LED, aire acondicionado automático, cámara y sensores traseros',
        'Control crucero, limitador de velocidad, rines de 16" flexwheel bitono',
        'Baúl de 410 L y garantía de 3 años o 100.000 km',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Por $12,0 M más, la Evolution EDC cambia el 1.6 aspirado y la caja manual 5 por el 1.0 turbo de 114 hp y 200 Nm con caja automática de doble embrague de 6 vel., levas y TPW. Es el salto que más cambia la experiencia de manejo.',
    },
    {
      id: 'evolution-edc',
      name: 'Evolution EDC',
      price: 91_990_000,
      reference: true,
      tagline: 'El punto de equilibrio: turbo 1.0 de 200 Nm, caja EDC6, levas y pantalla openR 10".',
      highlights: [
        'Motor TCe 1.0 L turbo de 114 hp y 200 Nm; caja automática de doble embrague (EDC) de 6 velocidades',
        'Levas de cambio bajo el volante y alerta de presión de neumáticos (TPW)',
        '6 airbags, ESP, HSA, TPMS, AEB, alerta de distancia, control crucero y limitador',
        'Pantalla openR link de 10" con CarPlay/Android Auto inalámbrico y clúster digital de 7"',
        'Faros full LED, aire acondicionado automático, cámara y sensores traseros, control crucero',
        'Rines de 16" bitono, 4 parlantes, baúl de 410 L',
      ],
      adds: [
        'Motor TCe 1.0 turbo de 114 hp y 200 Nm (vs. 110 hp y 153 Nm)',
        'Caja automática de doble embrague (EDC) de 6 velocidades',
        'Levas de cambio bajo el volante',
        'Alerta de presión de neumáticos (TPW)',
        'Rines flexwheel de 16" bitono y tapicería específica EDC',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El punto de equilibrio: turbo, 200 Nm, caja EDC6 y levas por $12,0 M sobre la manual. Es la Kardian que recomendamos para uso urbano y carretera.',
    },
    {
      id: 'iconic',
      name: 'Iconic',
      price: 101_990_000,
      tagline: 'El tope: 13 ADAS con AEB y cámara 360°, openR 10,1", clúster 10", rines 17" y acabados premium.',
      highlights: [
        'Mismo motor TCe 1.0 turbo de 114 hp y 200 Nm, caja EDC6',
        'Paquete de 13 ADAS: frenado autónomo de emergencia (AEB), alerta de distancia, punto ciego, cámara multivista 360° y más',
        'Sistema multimedia openR link de 10,1" con servicios conectados My Renault',
        'Clúster digital de 10", consola alta con e-shifter y freno de parqueo electrónico',
        'Rines de aleación de 17" diamantados bitono, carrocería bitono y asientos en acabado premium',
        'Iluminación ambiental, Multi-Sense con 3 modos, faros antiniebla LED, sensores delanteros y luces automáticas',
      ],
      adds: [
        'Paquete de 13 ADAS: AEB, alerta de distancia, punto ciego, cámara multivista 360° y más',
        'Sistema multimedia openR link de 10,1" con servicios conectados My Renault',
        'Clúster digital de 10" y consola alta con e-shifter y freno de parqueo electrónico',
        'Rines de aleación de 17" diamantados bitono y carrocería bitono',
        'Asientos en acabado premium, iluminación ambiental y Multi-Sense con 3 modos',
        'Faros antiniebla LED, sensores delanteros, luces automáticas y espejos con iluminación',
      ],
      upgrade: 'sube',
      upgradeNote:
        'Por $10,0 M sobre la EDC es la única forma de tener AEB, cámara 360°, punto ciego y el paquete completo de ADAS, además de pantalla 10,1", rines 17" y acabados premium. Es la Kardian que conviene si valoras seguridad y tecnología.',
    },
  ],
  'chevrolet-tracker': [
    {
      id: 'ls',
      name: 'LS',
      price: 89_940_000,
      tagline: 'La entrada: automática, pantalla 8" y 6 airbags, pero sin AEB ni punto ciego.',
      highlights: [
        'Motor 1.2 L turbo de 3 cilindros, 132 hp y 190 Nm; caja automática de 6 velocidades en todas las versiones',
        '6 airbags, ESC, TCS, ABS/EBD, HSA, TPMS e ISOFIX',
        'Pantalla Chevrolet MyLink de 8" con proyección inalámbrica para smartphones',
        'Faros delanteros y DRL full LED, rines High Vent de 17", cámara de reversa',
        'OnStar 24/7 + Wi-Fi nativo, aire acondicionado y llave con encendido Easy Start',
        'Baúl de 393 L, tanque de 44 L y consumo de referencia de 12,0 km/L (Inmetro Brasil)',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Por $14,24 M más, la LTZ agrega el paquete de seguridad que importa (AEB, alerta de colisión y punto ciego), pantalla 11", clúster digital de 8", clima digital, rines de aluminio y acabados premium. Es el salto más grande y justificado de la gama.',
    },
    {
      id: 'ltz',
      name: 'LTZ',
      price: 104_180_000,
      reference: true,
      tagline: 'El punto de equilibrio: AEB, punto ciego, pantalla 11", clúster 8", clima digital y rines de aluminio.',
      highlights: [
        'Motor 1.2 L turbo de 132 hp y 190 Nm; caja automática de 6 velocidades',
        'Alerta de colisión frontal con frenado autónomo de emergencia (AEB) y alerta de punto ciego',
        'Pantalla MyLink de 11" + clúster digital configurable de 8"',
        'Aire acondicionado digital, rines de aluminio y asientos con detalles de lujo',
        'Proyección inalámbrica para smartphones, OnStar + Wi-Fi y cámara de reversa',
        '6 airbags, ESC, TCS, ABS/EBD, HSA, TPMS; Latin NCAP 5★ (2022)',
        'Baúl de 393 L y consumo de referencia de 12,0 km/L; gasolina extra (92 RON)',
      ],
      adds: [
        'Alerta de colisión frontal con frenado autónomo de emergencia (AEB)',
        'Alerta de punto ciego',
        'Pantalla MyLink de 11" + clúster digital configurable de 8"',
        'Aire acondicionado digital',
        'Rines de aluminio y asientos con detalles de lujo (tela/ecocuero)',
        'Sensores de parqueo (según ficha)',
      ],
      upgrade: 'sube',
      upgradeNote:
        'El punto de equilibrio: +$14,24 M sobre la LS compran AEB, punto ciego, pantalla 11", clúster 8" y clima digital. Es la Tracker que recomendamos.',
    },
    {
      id: 'premier',
      name: 'Premier',
      price: 113_180_000,
      tagline: 'Más confort: techo panorámico, cargador inalámbrico, interior bitono y Easy Park.',
      highlights: [
        'Mismo motor 1.2 turbo de 132 hp, caja automática 6AT y paquete ADAS de la LTZ',
        'Techo solar panorámico',
        'Cargador inalámbrico para celular y proyección inalámbrica',
        'Interior bitono y aire acondicionado digital',
        'Tecnología Easy Park: sensores y asistente de estacionamiento semiautomático',
        'Alerta de colisión frontal con AEB y alerta de punto ciego',
      ],
      adds: [
        'Techo solar panorámico',
        'Cargador inalámbrico para celular',
        'Interior bitono y tapicería premium',
        'Tecnología Easy Park: sensores y estacionamiento asistido',
        'Diseño de rines exclusivo de la versión',
      ],
      upgrade: 'depende',
      upgradeNote:
        '+$9,0 M sobre la LTZ compran techo panorámico, cargador inalámbrico, interior bitono y Easy Park. Son amenidades, no seguridad extra; solo valen si las quieres.',
    },
    {
      id: 'rs',
      name: 'RS',
      price: 115_180_000,
      tagline: 'La deportiva: estética RS en negro brillante, techo bitono y costuras rojas, con el equipo de la Premier.',
      highlights: [
        'Mismo motor 1.2 turbo de 132 hp, caja automática 6AT y paquete ADAS completo',
        'Paquete exterior RS: parrilla, espejos, rieles, bumpers y rines de 17" en negro High Gloss',
        'Techo bitono negro (según color) y carrocería con detalles RS',
        'Tapicería con costuras rojas y detalles interiores RS',
        'Techo panorámico, cargador inalámbrico, aire digital y Easy Park (equipo de la Premier)',
      ],
      adds: [
        'Paquete exterior RS: parrilla, espejos, rieles, bumpers y rines en negro brillante',
        'Techo bitono negro y detalles exteriores RS',
        'Tapicería con costuras rojas y detalles interiores RS',
        'Mismo equipamiento de confort y seguridad que la Premier (sunroof, cargador, Easy Park, ADAS)',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Por solo $2,0 M sobre la Premier cambias el interior bitono por la estética deportiva RS (negro brillante, costuras rojas, techo bitono). Mismo equipo; elige por gusto.',
    },
  ],
  'chevrolet-sonic': [
    {
      id: 'premier',
      name: 'Premier',
      price: 85_880_000,
      priceNote: 'Precio sugerido vigente; al lanzamiento se publicó en $87,99 M. El texto de preventa de la web aún muestra ese valor.',
      reference: true,
      tagline: 'La entrada, ya con ADAS completo, pantalla 11", caja automática y 6 airbags.',
      highlights: [
        'Motor 1.0 L turbo de 115 hp y 160 Nm; caja automática de 6 velocidades con modo manual',
        '6 airbags, ESC, TCS, ABS/EBD, HSA, TPMS e ISOFIX',
        'ADAS completo: AEB, colisión frontal con peatones/ciclistas, punto ciego, centrado y alerta de carril, luces altas automáticas',
        'Control crucero convencional (no adaptativo), cámara de reversa y sensores traseros',
        'Pantalla MyLink de 11" + clúster digital de 8", CarPlay/Android Auto inalámbricos, cargador inalámbrico y OnStar + Wi-Fi',
        'Aire acondicionado digital, rines de 17" bitono, baúl de 392 L y 4 puertos USB',
      ],
      adds: [],
      upgrade: 'base',
      upgradeNote:
        'Por $6,9 M más, la RS agrega techo bitono, parrilla y rines negros brillantes, tapicería con costuras rojas, sensores delanteros/laterales y estacionamiento semiautomático Easy Park. Misma mecánica, misma seguridad ADAS y misma pantalla; el salto es estético y de sensores.',
    },
    {
      id: 'rs',
      name: 'RS',
      price: 92_780_000,
      tagline: 'La deportiva: techo bitono, negro brillante, costuras rojas, sensores delanteros y Easy Park.',
      highlights: [
        'Mismo motor 1.0 turbo de 115 hp, caja automática 6AT y ADAS completo',
        'Techo bitono negro y carrocería con detalles en negro brillante',
        'Parrilla tipo panal, espejos, barras de techo y rines de 17" en negro High Gloss',
        'Tapicería negra Jet Black con costuras rojas, cinturones rojos y logo RS',
        'Sensores de parqueo delanteros, laterales y traseros + asistente semiautomático Easy Park',
        'Luces altas adaptativas',
      ],
      adds: [
        'Techo bitono negro y carrocería con detalles en negro brillante',
        'Parrilla tipo panal, espejos, barras de techo y rines de 17" en negro High Gloss',
        'Tapicería negra Jet Black con costuras rojas, cinturones rojos y logo RS',
        'Sensores de parqueo delanteros, laterales y traseros',
        'Asistente de estacionamiento semiautomático Easy Park',
        'Luces altas adaptativas',
      ],
      upgrade: 'depende',
      upgradeNote:
        'Es la misma camioneta por debajo: mismos 115 hp, misma caja, mismo ADAS. Pagas $6,9 M por estética RS, techo bitono y sensores de estacionamiento. Solo si el look deportivo te importa.',
    },
  ],
};

export function versionsFor(car: Pick<Car, 'id' | 'version' | 'price' | 'priceNote'>): CarVersion[] {
  const versions = VERSION_DATA[car.id];
  if (versions && versions.length > 0) return versions;
  return [
    {
      id: 'base',
      name: car.version,
      price: car.price,
      priceNote: car.priceNote,
      tagline: 'Versión de referencia.',
      highlights: [],
      adds: [],
      upgrade: 'base',
      reference: true,
    },
  ];
}

export function referenceVersion(car: Pick<Car, 'id' | 'version' | 'price' | 'priceNote'>): CarVersion {
  const versions = versionsFor(car);
  return versions.find((v) => v.reference) ?? versions[0];
}

export function versionById(car: Pick<Car, 'id' | 'version' | 'price' | 'priceNote'>, versionId: string): CarVersion {
  return versionsFor(car).find((v) => v.id === versionId) ?? referenceVersion(car);
}
