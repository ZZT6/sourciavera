#!/usr/bin/env node
/**
 * SourciaVera Pinterest 2:3 (1000x1500px) Bulk Infographic Generator
 *
 * Renders 12 high-contrast, mobile-legible Pinterest pins to `pins/*.png`.
 * Supports Playwright if installed; otherwise falls back automatically to an
 * already-installed Chromium / Edge binary via headless screenshot (zero npm deps).
 *
 * Usage:
 *   node scripts/generate-pins.mjs
 *   node scripts/generate-pins.mjs --only=pin-01
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'pins');
const CSV_PATH = path.join(ROOT, 'social-queue', 'pinterest-bulk.csv');
const IMG_DIR = path.join(ROOT, 'images');
const TMP_DIR = path.join(__dirname, '.tmp-pins-render');

const WIDTH = 1000;
const HEIGHT = 1500;

function imgToDataUri(filename) {
  const fullPath = path.join(IMG_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Image not found: ${fullPath}`);
  }
  const ext = path.extname(filename).toLowerCase();
  const mime =
    ext === '.webp'
      ? 'image/webp'
      : ext === '.png'
        ? 'image/png'
        : 'image/jpeg';
  const buf = fs.readFileSync(fullPath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------------------------------------------------------------------------
// 12 Pins Data — Strictly verified against sourciavera.com live pages
// Zero fabricated metrics, zero "/china-sourcing-agent", zero "-20%" or "10%"
// ---------------------------------------------------------------------------
export const PINS = [
  // ===================== ES MACHINERY & RISK (4) =====================
  {
    id: 'pin-01',
    filename: 'pin-01-excavadoras-fat-es.png',
    lang: 'es',
    theme: 'industrial-checklist',
    category: 'MAQUINARIA PESADA · CHINA',
    badge: 'CHECKLIST 5 PUNTOS',
    title: '5 Puntos Antes de Pagar una Excavadora en China',
    subtitle: 'Lo que se verifica en planta antes de liberar el 70% del saldo',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.14)',
    items: [
      {
        num: '01',
        head: 'Motor Diésel Trazable',
        desc: 'Placa metálica original Cummins, Yanmar o Kubota y número de serie validado en bloque.',
      },
      {
        num: '02',
        head: 'Bomba Hidráulica Grabada',
        desc: 'Código fundido en carcasa Kawasaki, Rexroth, Eaton o Nachi. Nunca solo calcomanía.',
      },
      {
        num: '03',
        head: 'Horómetro y Tren de Rodaje',
        desc: 'Confirmar unidad nueva de línea y cero desgaste oculto en rodillos o pintura fresca.',
      },
      {
        num: '04',
        head: 'Prueba FAT con Carga Real',
        desc: 'Ciclo continuo excavando y temperatura de aceite estable. No un video de 10 s en vacío.',
      },
      {
        num: '05',
        head: 'Accesorios y Válvula Auxiliar',
        desc: 'Línea para martillo, cucharones contratados y manuales técnicos según su proforma.',
      },
    ],
    footerTag: 'FILTRO REMOTO GSXT $49 · VERIFICACIÓN EN PLANTA',
    link: 'https://sourciavera.com/es/categorias/equipos-industriales/excavadoras-china',
    board: 'Maquinaria y Verificación de Fábricas China',
    csvTitle: '5 Puntos Antes de Pagar una Excavadora en China | Checklist FAT',
    csvDescription:
      'Antes de transferir el saldo por una excavadora o miniexcavadora en China (1.5 a 22 t), verifique estos 5 conjuntos en planta: placa original de motor, bomba hidráulica grabada, horómetro real, prueba FAT con carga y accesorios. Revise la guía técnica y el protocolo de inspección presencial sin comisiones de fábrica en SourciaVera.',
    keywords:
      'excavadoras china, miniexcavadoras china, inspeccion de maquinaria china, prueba fat excavadora, importar excavadoras mexico, verificar fabrica china',
    publishDate: '2026-12-21T15:00:00',
  },
  {
    id: 'pin-02',
    filename: 'pin-02-trituradoras-fat-es.png',
    lang: 'es',
    theme: 'industrial-spec',
    category: 'RECICLAJE Y METALES · CHINA',
    badge: '480V / 60Hz · FAT',
    title: 'Trituradoras de China: Chequeo 480V / 60Hz',
    subtitle: 'Evite motores 50 Hz y cuchillas blandas antes del embarque',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.14)',
    specHeader: {
      leftLabel: 'RIESGO COMÚN',
      rightLabel: 'EXIGIR EN PLANTA (FAT)',
    },
    rows: [
      {
        label: 'VOLTAJE Y MOTOR',
        bad: 'Motor 380V / 50Hz con placa reimpresa',
        good: '220V / 440V / 480V 60Hz + pinza amperimétrica',
      },
      {
        label: 'CUCHILLAS',
        bad: 'Acero 45# o 65Mn blando sin temple',
        good: 'D2 / Cr12MoV / H13 (54–60 HRC) + prueba Leeb',
      },
      {
        label: 'REDUCTOR',
        bad: 'Caja subdimensionada que colapsa en carga',
        good: 'Planetario o helicoidal endurecido (ZLYJ / ZQ)',
      },
      {
        label: 'PRUEBA FAT',
        bad: 'Video corto girando ejes al aire',
        good: 'Triturando material real + reversa PLC en vivo',
      },
    ],
    footerTag: 'VERIFICACIÓN PRESENCIAL ANTES DEL 70% DE SALDO',
    link: 'https://sourciavera.com/es/categorias/equipos-industriales/trituradoras-industriales-china',
    board: 'Maquinaria y Verificación de Fábricas China',
    csvTitle: 'Trituradoras Industriales de China: Guía 480V/60Hz y FAT',
    csvDescription:
      '¿Cotiza trituradoras de plástico, madera, llanta o metal en China? Confirme en planta el bobinado real 220V/440V/480V 60 Hz, la dureza de cuchillas D2/Cr12MoV (54–60 HRC), el reductor y una prueba FAT con carga real antes de pagar el saldo del 70%. Conozca el protocolo de verificación en planta en SourciaVera.',
    keywords:
      'trituradora industrial china, trituradora de metal china, motores 60hz china, prueba fat maquinaria, inspeccion de fabricas china, reciclaje industrial',
    publishDate: '2026-12-23T16:30:00',
  },
  {
    id: 'pin-03',
    filename: 'pin-03-anticipo-30-caso-es.png',
    lang: 'es',
    theme: 'industrial-compare',
    category: 'CASO REAL · SHANDONG → PANAMÁ',
    badge: 'ROJO VS NEGRO',
    title: 'Pagó 30% de Anticipo y el Vendedor Desapareció',
    subtitle: 'Qué se verificó en 1,700 km hasta Shandong antes de pagar el saldo',
    accent: '#FACC15',
    alert: '#EF4444',
    redTitle: 'ALERTAS EN LA COMPRA',
    redItems: [
      'El vendedor dejó de responder tras el 30% de anticipo.',
      'Otro contacto pidió enviar el 70% en Made-in-China.',
      'Dudas sobre tamaño real y ficha técnica del equipo.',
    ],
    blackTitle: 'CONTROL EN TERRENO',
    blackItems: [
      'Llamada directa aclaró permiso laboral del vendedor.',
      'Viaje de 1,700 km a Liaocheng con video sin editar.',
      'Validación presencial de fábrica y cuenta de cobro.',
    ],
    bottomNote: 'Regla de oro: nunca libere el 70% de saldo por un cambio de cuenta sin verificar la fábrica en persona.',
    footerTag: 'HISTORIA REAL AUTORIZADA · DATOS ANONIMIZADOS',
    link: 'https://sourciavera.com/blog/es/anticipo-30-alibaba-vendedor-desaparecio-incinerador-shandong-panama',
    board: 'Maquinaria y Verificación de Fábricas China',
    csvTitle: 'Pagó 30% en Alibaba y No Respondieron: Caso Real Panamá',
    csvDescription:
      'Un empresario panameño pagó 30% de anticipo por un incinerador en Shandong; luego el vendedor dejó de responder y pidieron transferir el saldo en otra plataforma. Vea cómo una verificación presencial de 1,700 km con video sin editar confirmó la planta real y la cuenta de cobro antes de liberar el 70%.',
    keywords:
      'anticipo alibaba china, vendedor desaparecio alibaba, estafa anticipo china, importar incinerador china, verificacion de fabrica shandong, compras seguras china',
    publishDate: '2026-12-25T14:30:00',
  },
  {
    id: 'pin-04',
    filename: 'pin-04-informe-ejemplo-es.png',
    lang: 'es',
    theme: 'industrial-blueprint',
    category: 'MUESTRA GRATUITA · PDF',
    badge: '10 SECCIONES REALES',
    title: '¿Qué Incluye un Informe de Verificación de Fábrica?',
    subtitle: 'Revise la estructura exacta antes de contratar su visita en China',
    accent: '#FACC15',
    teal: '#2DD4BF',
    items: [
      {
        num: '1–3',
        head: 'Identidad, Licencia GSXT y Tipo',
        desc: 'Resumen ejecutivo, registro legal y si es fábrica real o comercializadora.',
      },
      {
        num: '4–6',
        head: 'Maquinaria, Capacidad y Calidad',
        desc: 'Líneas de producción observadas, capacidad instalada y control interno.',
      },
      {
        num: '7–8',
        head: 'Video sin Editar y Revisión de Precio',
        desc: 'Registro fotográfico y marcas de tiempo junto con referencia comercial.',
      },
      {
        num: '9–10',
        head: 'Alertas Rojas y Próximos Pasos',
        desc: 'Señales de riesgo abiertas y recomendación clara antes de su anticipo.',
      },
    ],
    footerTag: 'DESCARGA DIRECTA SIN REGISTRO · EN ESPAÑOL O INGLÉS',
    link: 'https://sourciavera.com/es/informe-de-ejemplo',
    board: 'Maquinaria y Verificación de Fábricas China',
    csvTitle: 'Informe de Ejemplo de Verificación de Fábrica en China',
    csvDescription:
      'Vea sección por sección qué recibe en un informe presencial de verificación de fábrica: licencia comercial GSXT, si es planta real o intermediario, maquinaria, video sin editar y alertas rojas antes de pagar. Descargue gratis el PDF ilustrativo de muestra en español sin registro en SourciaVera.',
    keywords:
      'informe verificacion fabrica china, auditoria de fabrica pdf, ejemplo reporte inspeccion china, gsxt china, verificar proveedor alibaba',
    publishDate: '2026-12-27T17:00:00',
  },

  // ===================== EN MACHINERY & RISK (4) =====================
  {
    id: 'pin-05',
    filename: 'pin-05-fat-60hz-cold-room-en.png',
    lang: 'en',
    theme: 'industrial-spec',
    category: 'INDUSTRIAL EQUIPMENT · CHINA',
    badge: '480V / 60Hz · FAT',
    title: '60 Hz Cold Room & Compressor FAT Checklist',
    subtitle: 'Catch voltage mismatches and thin panels before balance release',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.14)',
    specHeader: {
      leftLabel: 'COMMON SUBSTITUTION',
      rightLabel: 'ON-SITE FAT CHECK',
    },
    rows: [
      {
        label: 'POWER / MOTOR',
        bad: '380V / 50Hz stock windings or fake sticker',
        good: '220V / 440V / 480V 60Hz + riveted nameplate',
      },
      {
        label: 'PU PANELS',
        bad: 'Foam under 38–42 kg/m³ or thin steel skin',
        good: '0.01 mm cladding check + density verification',
      },
      {
        label: 'LEAK TEST',
        bad: 'Skipping pressure test on copper manifolds',
        good: 'Timed dry nitrogen pressure-decay hold test',
      },
      {
        label: 'WIRING / CRATE',
        bad: 'Undersized AWG cable or unmarked phases',
        good: 'Grounding continuity + export pallet crate check',
      },
    ],
    footerTag: 'GSXT CHECK $49 · PRE-SHIPMENT FAT $399 / MAN-DAY',
    link: 'https://sourciavera.com/blog/commercial-refrigeration-cold-room-china-60hz-compressor-fat-guide',
    board: 'China Machinery FAT & Factory Verification',
    csvTitle: '60 Hz Cold Room & Compressor FAT Checklist (China Imports)',
    csvDescription:
      'Importing walk-in coolers or refrigeration skids from China? Prevent costly 380V/50Hz mismatches and foam downgrades before releasing your 70% balance. Audit riveted motor plates, PU panel cladding thickness, dry nitrogen pressure holds, and export crating with this field-ready FAT guide from SourciaVera.',
    keywords:
      'cold room china, 60hz compressor fat, refrigeration equipment china, factory acceptance test, 480v 60hz inspection, industrial machinery qc china',
    publishDate: '2026-12-22T15:30:00',
  },
  {
    id: 'pin-06',
    filename: 'pin-06-fat-checklist-en.png',
    lang: 'en',
    theme: 'industrial-checklist',
    category: 'MACHINERY INSPECTION · CHINA',
    badge: '5-STEP FAT CHECKLIST',
    title: '5-Step China Machinery FAT Before Final Payment',
    subtitle: 'Lock quality and safety specs while the 70% balance stays with you',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.14)',
    items: [
      {
        num: '01',
        head: 'Power & Cabinet Verification',
        desc: 'Clamp meter & multimeter confirm 480V/60Hz (or PO spec), grounding, and riveted plates.',
      },
      {
        num: '02',
        head: 'Tolerances & Weld Checks',
        desc: '0.01 mm caliper on shafts/plates (±0.1–0.5 mm) plus 500+ lux weld inspection at 50 cm.',
      },
      {
        num: '03',
        head: '2–4 Hour Load Run & Amp Log',
        desc: '30-min dry warmup, then full-load run verifying steady output with zero VFD trips.',
      },
      {
        num: '04',
        head: 'Live E-Stop & Safety Test',
        desc: 'Trigger emergency stops and guard interlocks; verify instant stop and manual reset.',
      },
      {
        num: '05',
        head: 'Signed Punch List & Crating',
        desc: 'Close 100% of defects before ISPM-15 crating and final wire transfer release.',
      },
    ],
    footerTag: 'UNEDITED ON-SITE VIDEO · ZERO SUPPLIER KICKBACKS',
    link: 'https://sourciavera.com/blog/factory-acceptance-test-fat-checklist-industrial-equipment-china',
    board: 'China Machinery FAT & Factory Verification',
    csvTitle: '5-Step China Machinery FAT Checklist Before Balance Payment',
    csvDescription:
      'Never wire the final 70% balance on Chinese industrial equipment based on a 10-second promo video. Run this 5-step Factory Acceptance Test (FAT): verify 480V/60Hz cabinets, 0.01 mm tolerances, a 2–4 hour full-load run, live E-stop safety interlocks, and a signed punch list before ISPM-15 crating.',
    keywords:
      'factory acceptance test checklist, china machinery inspection, 480v 60hz fat test, pre shipment inspection china, industrial equipment qc, balance payment protection',
    publishDate: '2026-12-26T16:00:00',
  },
  {
    id: 'pin-07',
    filename: 'pin-07-deposit-scam-case-en.png',
    lang: 'en',
    theme: 'industrial-compare',
    category: 'REAL CASE · SHANDONG → PANAMA',
    badge: 'RED VS BLACK AUDIT',
    title: '30% Deposit Paid, Alibaba Seller Went Silent',
    subtitle: 'What a 1,700 km on-site verification uncovered before the 70% balance',
    accent: '#FACC15',
    alert: '#EF4444',
    redTitle: 'RED FLAGS TRIGGERED',
    redItems: [
      'Sales contact stopped replying after the 30% deposit.',
      'Another person asked for the 70% on Made-in-China.',
      'Spec sheet and real machine size looked uncertain.',
    ],
    blackTitle: 'ON-SITE VERIFICATION',
    blackItems: [
      'Direct call confirmed the rep was on wedding leave.',
      '1,700 km trip to Liaocheng with unedited shop video.',
      'Factory line and payment account verified in person.',
    ],
    bottomNote: 'Takeaway: pause any platform or bank switch request until the factory and account are verified on site.',
    footerTag: 'AUTHORIZED CASE STUDY · DE-IDENTIFIED RECORDS',
    link: 'https://sourciavera.com/blog/30-percent-deposit-alibaba-seller-vanished-incinerator-shandong-panama-case',
    board: 'China Machinery FAT & Factory Verification',
    csvTitle: '30% Deposit Paid & Seller Vanished: Real China Audit Case',
    csvDescription:
      'A Panamanian buyer paid a 30% deposit on a Shandong incinerator, then his Alibaba rep went silent and another contact asked to send the 70% balance on Made-in-China. See what a 1,700 km on-site visit with unedited video uncovered before releasing a single extra dollar.',
    keywords:
      'alibaba deposit scam, supplier stopped replying alibaba, china payment verification, factory verification case study, shandong machinery audit, deposit protection',
    publishDate: '2026-12-29T15:00:00',
  },
  {
    id: 'pin-08',
    filename: 'pin-08-sample-report-en.png',
    lang: 'en',
    theme: 'industrial-blueprint',
    category: 'FREE SAMPLE REPORT · PDF',
    badge: '10-SECTION BLUEPRINT',
    title: 'Inside a Real China Factory Verification Report',
    subtitle: 'See the exact 10 sections before booking an on-site visit',
    accent: '#FACC15',
    teal: '#2DD4BF',
    items: [
      {
        num: '1–3',
        head: 'Summary, License & Factory Type',
        desc: 'Clear verdict, GSXT business license, and factory vs. trading company proof.',
      },
      {
        num: '4–6',
        head: 'Equipment, Capacity & QC System',
        desc: 'Observed production lines, real workshop capacity, and internal QC process.',
      },
      {
        num: '7–8',
        head: 'Unedited Video & Price Check',
        desc: 'Timestamped photo/video log paired with objective unit-price comparison.',
      },
      {
        num: '9–10',
        head: 'Red Flags & Clear Next Steps',
        desc: 'Open questions, risk findings, and action plan before you wire funds.',
      },
    ],
    footerTag: 'FREE PDF DOWNLOAD · NO SIGN-UP · EN OR ES',
    link: 'https://sourciavera.com/sample-report',
    board: 'China Machinery FAT & Factory Verification',
    csvTitle: 'Sample China Factory Verification Report (Free 10-Section PDF)',
    csvDescription:
      'See what an independent on-site factory verification report includes before paying a supplier in China: GSXT license check, factory vs. trading company evidence, equipment inventory, unedited video timestamps, price check, and red flags. Download the free illustrative PDF with no sign-up required.',
    keywords:
      'factory verification report sample, china factory audit pdf, supplier verification checklist, gsxt check china, factory inspection template',
    publishDate: '2026-12-31T18:00:00',
  },

  // ===================== ES CUSTOM / BADGES B2B (4) =====================
  {
    id: 'pin-09',
    filename: 'pin-09-medallas-b2b-es.png',
    lang: 'es',
    theme: 'b2b-card',
    category: 'SOLO MAYORISTAS · B2B',
    pill: 'MOQ 50–100+ PZS',
    title: 'Medallas Personalizadas Directo de Fábrica en China',
    subtitle: 'Producción por volumen con control de calidad antes de enviar a Latinoamérica',
    imageFile: 'badges-custom-award-medal.webp',
    imageFit: 'contain',
    imageBg: '#FAF3DC',
    imageLabel: 'Imagen ilustrativa',
    bullets: [
      'Aleación de zinc real (50–70 mm, 2–3 mm de grosor) según muestra.',
      'Revisión del grosor de plateado en micras para evitar desgaste.',
      'Cinta grogrén o sublimada (20–38 mm) validada antes del empaque.',
      'Inspección previa al embarque para pedidos de eventos y empresas.',
    ],
    stats: [
      { k: 'MOQ TÍPICO', v: '50–100 pzs' },
      { k: 'PRUEBA DIGITAL', v: '24–48 horas' },
      { k: 'PRODUCCIÓN', v: '10–15 días' },
    ],
    filterNote: 'Atendemos pedidos comerciales B2B por lote (sin venta unitaria).',
    footerTag: 'CONTROL DE CALIDAD EN ORIGEN · ENVÍOS A LATAM',
    link: 'https://sourciavera.com/es/categorias/insignias-medallas-llaveros',
    board: 'Fabricación Personalizada B2B China',
    csvTitle: 'Medallas Personalizadas B2B desde China | Control de Calidad',
    csvDescription:
      'Fabricación por volumen de medallas deportivas y corporativas directo de fábricas verificadas en Dongguan y Yiwu (MOQ típico: 50–100 piezas por diseño). Verificamos aleación de zinc, espesor del plateado, cinta y acabado contra su muestra aprobada antes de despachar a Latinoamérica. Solo compras B2B.',
    keywords:
      'medallas personalizadas mayorista, fabricas medallas china, importar medallas latinoamerica, pines y medallas b2b, control de calidad china',
    publishDate: '2026-12-24T19:00:00',
  },
  {
    id: 'pin-10',
    filename: 'pin-10-pines-esmalte-b2b-es.png',
    lang: 'es',
    theme: 'b2b-card',
    category: 'CONTROL DE ACABADO · B2B',
    pill: 'FÁBRICA DIRECTA',
    title: 'Pines de Esmalte Duro vs. Suave: Evite Sustituciones',
    subtitle: 'Qué revisar en producción masiva antes de enviar lotes desde China',
    finishMatrix: [
      { tag: 'PREMIUM', name: 'Esmalte Duro (Cloisonné)', desc: 'Pulido a ras con el metal. Acabado liso tipo vidrio.', color: '#0F2235' },
      { tag: 'MÁS COMÚN', name: 'Esmalte Suave', desc: 'Color hundido bajo el borde metálico, textura en relieve.', color: '#00796B' },
      { tag: 'SIN ESMALTE', name: 'Troquelado 2D / 3D', desc: 'Solo relieve metálico esculpido con acabado antiguo o pulido.', color: '#475569' },
      { tag: 'PROTEGIDO', name: 'Cúpula de Epoxi', desc: 'Resina transparente sobre impresión para brillo y protección.', color: '#C93A1F' },
    ],
    bullets: [
      'Esmalte duro (cloisonné) liso a ras vs. esmalte suave hundido.',
      'Sujeción acorde al peso: mariposa, caucho o imán en piezas >32 mm.',
      'Comparativa física contra muestra dorada antes de cerrar cajas.',
      'Reporte en español y verificación en origen antes de pagar saldo.',
    ],
    stats: [
      { k: 'MOQ TÍPICO', v: '50–100 pzs' },
      { k: 'DIÁMETRO COMÚN', v: '≤32 mm+' },
      { k: 'CLÚSTERES', v: 'Dongguan / Yiwu' },
    ],
    filterNote: 'Servicio B2B para distribuidores, marcas y agencias (no menudeo).',
    footerTag: 'VERIFICACIÓN EN DONGGUAN Y YIWU · CERO COMISIONES OCULTAS',
    link: 'https://sourciavera.com/es/categorias/insignias-medallas-llaveros',
    board: 'Fabricación Personalizada B2B China',
    csvTitle: 'Pines de Esmalte por Mayor en China: Control de Calidad B2B',
    csvDescription:
      '¿Pide pines corporativos o insignias por lote en China? La sustitución más común es enviar esmalte suave cuando usted pagó esmalte duro (cloisonné). Confirmamos acabado, metal base, sujeción y empaque directo en la fábrica antes del envío a México y Latinoamérica. Servicio exclusivo para pedidos B2B.',
    keywords:
      'pines esmalte duro mayorista, insignias personalizadas china, proveedores pines china, control calidad pines, importar articulos promocionales',
    publishDate: '2026-12-28T18:30:00',
  },
  {
    id: 'pin-11',
    filename: 'pin-11-monedas-nfc-molde-es.png',
    lang: 'es',
    theme: 'b2b-card',
    category: 'PROPIEDAD DEL MOLDE · B2B',
    pill: 'AUDITORÍA DE FÁBRICA',
    title: 'Monedas, Llaveros y NFC: Confirme Quién Tiene el Molde',
    subtitle: 'Proteja su diseño y su reorden al fabricar por volumen en China',
    imageFile: 'badges-nfc-metal-card.webp',
    imageFit: 'cover',
    imageBg: '#EED27E',
    imageLabel: 'Imagen ilustrativa',
    bullets: [
      'Validamos en planta que su proveedor sea dueño real del troquel.',
      'En monedas y tarjetas NFC probamos alcance de lectura y bloqueo.',
      'Confirmación de metal base (zinc, latón o hierro) y doble plateado.',
      'Tiempo estándar: prueba digital 24–48 h y producción 10–15 días.',
    ],
    stats: [
      { k: 'MOQ TÍPICO', v: '50–100 pzs' },
      { k: 'PRUEBA DIGITAL', v: '24–48 horas' },
      { k: 'CONTROL NFC', v: 'Lectura y bloqueo' },
    ],
    filterNote: 'Enfocado en importadores B2B y reórdenes corporativos (no piezas sueltas).',
    footerTag: 'FILTRO DE FÁBRICA ANTES DE PAGAR EL MOLDE',
    link: 'https://sourciavera.com/es/categorias/insignias-medallas-llaveros',
    board: 'Fabricación Personalizada B2B China',
    csvTitle: 'Llaveros, Monedas y Tarjetas NFC por Mayor en China (B2B)',
    csvDescription:
      'Al mandar fabricar monedas conmemorativas, llaveros de aleación de zinc o tarjetas metálicas con NFC en China, la clave entre una fábrica real y un revendedor es quién posee el molde. Verificamos titularidad del troquel, lectura NFC y acabado previo al envío a Latinoamérica. Exclusivo para compras por volumen.',
    keywords:
      'llaveros personalizados mayorista, monedas conmemorativas china, tarjetas nfc metalicas china, molde troquel china, importar personalizados latam',
    publishDate: '2026-12-30T19:30:00',
  },
  {
    id: 'pin-12',
    filename: 'pin-12-empaques-bebidas-b2b-es.png',
    lang: 'es',
    theme: 'b2b-card',
    category: 'EMPAQUE PERSONALIZADO · B2B',
    pill: 'LÍNEA DE PRODUCCIÓN',
    title: 'Empaques para Bebidas desde China: Evite Placas Perdidas',
    subtitle: 'Elija el envase correcto antes de pagar moldes de impresión por volumen',
    imageFile: 'beverage-tetra-pak-carton-es.webp',
    imageFit: 'contain',
    imageBg: '#E6F9ED',
    imageLabel: 'Imagen ilustrativa',
    bullets: [
      'Caja tipo Tetra Pak: exige línea de llenado automática (nunca manual).',
      'Caja gable-top económica: requiere selladora superior semiautomática.',
      'Llenado 100% manual: elija botellas con tapa de rosca compatible.',
      'Control previo de impresión y lote antes del embarque a Latam.',
    ],
    stats: [
      { k: 'TETRA PAK', v: 'Solo máquina' },
      { k: 'GABLE-TOP', v: 'Semiautomática' },
      { k: 'MANUAL 100%', v: 'Tapa de rosca' },
    ],
    filterNote: 'Orientado a plantas de bebidas, marcas e importadores por lote B2B.',
    footerTag: 'VERIFICACIÓN TÉCNICA EN ORIGEN · ANTES DE PAGAR PLACAS',
    link: 'https://sourciavera.com/es/categorias/empaques-bebidas',
    board: 'Fabricación Personalizada B2B China',
    csvTitle: 'Empaques para Bebidas desde China: Guía B2B Antes de Pagar',
    csvDescription:
      'Antes de pagar placas de impresión o muestras por volumen en China para agua, jugo o leche, confirme que el envase sea compatible con su llenado. Tetra Pak requiere máquina automática, gable-top exige selladora semiautomática y el llenado manual pide tapa de rosca. Verifique su planta antes de producir.',
    keywords:
      'empaques bebidas china, envases personalizados mayorista, cajas tetra pak china, botellas tapa rosca china, importar empaques latinoamerica',
    publishDate: '2027-01-01T17:30:00',
  },
];

// ---------------------------------------------------------------------------
// HTML / CSS Templates (2:3 vertical 1000x1500, crisp mobile legibility)
// ---------------------------------------------------------------------------
const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    font-family: "Segoe UI", "Inter", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .watermark {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: lowercase;
  }
`;

function renderIndustrialShell(pin, bodyHtml) {
  const accent = pin.accent || '#FACC15';
  return `<!doctype html>
<html lang="${pin.lang}">
<head>
<meta charset="utf-8" />
<style>
  ${BASE_CSS}
  body { background: #0B0F14; color: #F9FAFB; }
  .canvas {
    background:
      radial-gradient(circle at 88% 8%, rgba(250, 204, 21, 0.14), transparent 36%),
      linear-gradient(180deg, #10161E 0%, #0A0E13 100%);
    padding: 58px 56px 46px 56px;
  }
  /* Subtle technical blueprint grid */
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    pointer-events: none;
  }
  /* Industrial hazard stripe bar at top */
  .hazard {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 16px;
    background: repeating-linear-gradient(
      -45deg,
      ${accent},
      ${accent} 22px,
      #111827 22px,
      #111827 44px
    );
  }
  .inner {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
  }
  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 28px;
  }
  .cat {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #CBD5E1;
  }
  .badge {
    background: ${accent};
    color: #0B0F14;
    font-size: 20px;
    font-weight: 900;
    letter-spacing: 0.08em;
    padding: 10px 20px;
    border-radius: 6px;
    white-space: nowrap;
  }
  h1 {
    font-size: 62px;
    line-height: 1.07;
    font-weight: 900;
    letter-spacing: -0.025em;
    color: #FFFFFF;
    margin-bottom: 20px;
  }
  .subtitle {
    font-size: 28px;
    line-height: 1.32;
    font-weight: 500;
    color: #CBD5E1;
    border-left: 6px solid ${accent};
    padding-left: 20px;
    margin-bottom: 34px;
  }
  .footer {
    border-top: 2px solid rgba(255,255,255,0.14);
    padding-top: 22px;
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .footer-tag {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${accent};
  }
  .watermark {
    color: rgba(255,255,255,0.62);
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="hazard"></div>
    <div class="grid-overlay"></div>
    <div class="inner">
      <div>
        <div class="top-row">
          <div class="cat">${escapeHtml(pin.category)}</div>
          <div class="badge">${escapeHtml(pin.badge)}</div>
        </div>
        <h1>${escapeHtml(pin.title)}</h1>
        <div class="subtitle">${escapeHtml(pin.subtitle)}</div>
        ${bodyHtml}
      </div>
      <div class="footer">
        <div class="footer-tag">${escapeHtml(pin.footerTag)}</div>
        <div class="watermark">sourciavera.com</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function buildIndustrialChecklist(pin) {
  const accent = pin.accent || '#FACC15';
  const cards = pin.items
    .map(
      (it) => `
    <div style="
      display:flex; gap:24px; align-items:flex-start;
      background:rgba(255,255,255,0.05);
      border:1.5px solid rgba(255,255,255,0.13);
      border-left:8px solid ${accent};
      border-radius:12px;
      padding:24px 26px;
    ">
      <div style="
        min-width:68px; height:68px; border-radius:10px;
        background:${accent}; color:#0B0F14;
        font-size:32px; font-weight:900;
        display:flex; align-items:center; justify-content:center;
      ">${escapeHtml(it.num)}</div>
      <div style="flex:1;">
        <div style="font-size:30px; font-weight:800; color:#FFFFFF; margin-bottom:6px; line-height:1.15;">
          ${escapeHtml(it.head)}
        </div>
        <div style="font-size:23px; font-weight:400; color:#D1D5DB; line-height:1.35;">
          ${escapeHtml(it.desc)}
        </div>
      </div>
    </div>`
    )
    .join('\n');
  return renderIndustrialShell(
    pin,
    `<div style="display:flex; flex-direction:column; gap:18px;">${cards}</div>`
  );
}

function buildIndustrialSpec(pin) {
  const rows = pin.rows
    .map(
      (r) => `
    <div style="
      background:rgba(255,255,255,0.045);
      border:1.5px solid rgba(255,255,255,0.14);
      border-radius:14px;
      overflow:hidden;
    ">
      <div style="
        background:#1F2937;
        padding:10px 24px;
        font-size:20px; font-weight:900; letter-spacing:0.12em;
        color:#FACC15;
        border-bottom:1px solid rgba(255,255,255,0.1);
      ">${escapeHtml(r.label)}</div>
      <div style="display:grid; grid-template-columns:1fr 1fr;">
        <div style="padding:22px 22px 22px 24px; border-right:1px solid rgba(255,255,255,0.12); background:rgba(239,68,68,0.08);">
          <div style="font-size:25px; font-weight:700; color:#FCA5A5; line-height:1.32;">
            ✕ ${escapeHtml(r.bad)}
          </div>
        </div>
        <div style="padding:22px 24px 22px 22px; background:rgba(34,197,94,0.08);">
          <div style="font-size:25px; font-weight:700; color:#86EFAC; line-height:1.32;">
            ✓ ${escapeHtml(r.good)}
          </div>
        </div>
      </div>
    </div>`
    )
    .join('\n');

  const body = `
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
      <div style="background:#7F1D1D; color:#FFFFFF; font-size:20px; font-weight:900; letter-spacing:0.08em; padding:12px 18px; border-radius:8px; text-align:center;">
        ${escapeHtml(pin.specHeader.leftLabel)}
      </div>
      <div style="background:#14532D; color:#FFFFFF; font-size:20px; font-weight:900; letter-spacing:0.08em; padding:12px 18px; border-radius:8px; text-align:center;">
        ${escapeHtml(pin.specHeader.rightLabel)}
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:20px;">${rows}</div>
  `;
  return renderIndustrialShell(pin, body);
}

function buildIndustrialCompare(pin) {
  const redLi = pin.redItems
    .map(
      (t) => `
    <div style="display:flex; gap:16px; align-items:flex-start;">
      <div style="min-width:38px; height:38px; border-radius:50%; background:#EF4444; color:#FFFFFF; font-size:22px; font-weight:900; display:flex; align-items:center; justify-content:center; margin-top:2px;">!</div>
      <div style="font-size:26px; line-height:1.32; color:#FEE2E2; font-weight:600;">${escapeHtml(t)}</div>
    </div>`
    )
    .join('\n');

  const blackLi = pin.blackItems
    .map(
      (t) => `
    <div style="display:flex; gap:16px; align-items:flex-start;">
      <div style="min-width:38px; height:38px; border-radius:50%; background:#FACC15; color:#0B0F14; font-size:22px; font-weight:900; display:flex; align-items:center; justify-content:center; margin-top:2px;">✓</div>
      <div style="font-size:26px; line-height:1.32; color:#F3F4F6; font-weight:600;">${escapeHtml(t)}</div>
    </div>`
    )
    .join('\n');

  const body = `
    <div style="display:flex; flex-direction:column; gap:24px;">
      <div style="
        background:linear-gradient(135deg, #2A0F12 0%, #190B0C 100%);
        border:2.5px solid #EF4444;
        border-radius:16px;
        padding:30px 30px 32px 30px;
      ">
        <div style="display:inline-block; background:#EF4444; color:#FFFFFF; font-size:21px; font-weight:900; letter-spacing:0.1em; padding:8px 18px; border-radius:6px; margin-bottom:22px;">
          ${escapeHtml(pin.redTitle)}
        </div>
        <div style="display:flex; flex-direction:column; gap:20px;">${redLi}</div>
      </div>

      <div style="
        background:linear-gradient(135deg, #1A222C 0%, #11161D 100%);
        border:2.5px solid #FACC15;
        border-radius:16px;
        padding:30px 30px 32px 30px;
      ">
        <div style="display:inline-block; background:#FACC15; color:#0B0F14; font-size:21px; font-weight:900; letter-spacing:0.1em; padding:8px 18px; border-radius:6px; margin-bottom:22px;">
          ${escapeHtml(pin.blackTitle)}
        </div>
        <div style="display:flex; flex-direction:column; gap:20px;">${blackLi}</div>
      </div>

      <div style="
        background:rgba(250,204,21,0.12);
        border:1.5px solid rgba(250,204,21,0.5);
        border-radius:12px;
        padding:22px 26px;
        font-size:24px; line-height:1.36; font-weight:700; color:#FEF08A;
      ">
        ${escapeHtml(pin.bottomNote)}
      </div>
    </div>
  `;
  return renderIndustrialShell(pin, body);
}

function buildIndustrialBlueprint(pin) {
  const teal = pin.teal || '#2DD4BF';
  const cards = pin.items
    .map(
      (it) => `
    <div style="
      background:rgba(255,255,255,0.05);
      border:1.5px solid rgba(45,212,191,0.38);
      border-radius:14px;
      padding:28px 30px;
      display:flex; gap:26px; align-items:flex-start;
    ">
      <div style="
        min-width:104px;
        background:rgba(45,212,191,0.16);
        border:2px solid ${teal};
        color:${teal};
        font-size:28px; font-weight:900;
        text-align:center;
        padding:14px 10px;
        border-radius:10px;
      ">${escapeHtml(it.num)}</div>
      <div style="flex:1;">
        <div style="font-size:32px; font-weight:800; color:#FFFFFF; margin-bottom:8px; line-height:1.15;">
          ${escapeHtml(it.head)}
        </div>
        <div style="font-size:25px; color:#CBD5E1; line-height:1.36;">
          ${escapeHtml(it.desc)}
        </div>
      </div>
    </div>`
    )
    .join('\n');

  const body = `
    <div style="display:flex; flex-direction:column; gap:22px;">
      ${cards}
      <div style="
        display:flex; align-items:center; justify-content:space-between;
        background:#FACC15; color:#0B0F14;
        border-radius:12px; padding:22px 28px;
      ">
        <div style="font-size:26px; font-weight:900;">${pin.lang === 'es' ? 'FILTRO REMOTO GSXT' : 'REMOTE GSXT CHECK'}</div>
        <div style="font-size:34px; font-weight:900;">$49 USD · 48h</div>
      </div>
    </div>
  `;
  return renderIndustrialShell(pin, body);
}

function buildB2BCard(pin) {
  let visualBlock = '';
  if (pin.finishMatrix) {
    const tiles = pin.finishMatrix
      .map(
        (m) => `
      <div style="
        background:#FFFFFF;
        border:2px solid #E2E8F0;
        border-top:7px solid ${m.color};
        border-radius:14px;
        padding:24px 24px 22px 24px;
        display:flex; flex-direction:column; gap:10px;
        box-shadow:0 8px 20px rgba(15,34,53,0.05);
      ">
        <span style="
          align-self:flex-start;
          background:${m.color};
          color:#FFFFFF;
          font-size:15px; font-weight:800; letter-spacing:0.08em;
          padding:5px 12px; border-radius:6px;
        ">${escapeHtml(m.tag)}</span>
        <div style="font-size:27px; font-weight:900; color:#0F2235; line-height:1.15;">${escapeHtml(m.name)}</div>
        <div style="font-size:21px; font-weight:500; color:#475569; line-height:1.32;">${escapeHtml(m.desc)}</div>
      </div>`
      )
      .join('\n');
    visualBlock = `<div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:26px;">${tiles}</div>`;
  } else {
    const dataUri = imgToDataUri(pin.imageFile);
    const fit = pin.imageFit || 'cover';
    const bg = pin.imageBg || '#FFFFFF';
    visualBlock = `
      <div class="photo-wrap" style="background:${bg};">
        <img src="${dataUri}" alt="" style="object-fit:${fit};" />
        <div class="img-tag">${escapeHtml(pin.imageLabel)}</div>
      </div>`;
  }

  const bulletsHtml = pin.bullets
    .map(
      (b) => `
    <div style="display:flex; gap:18px; align-items:flex-start;">
      <div style="
        min-width:34px; height:34px; border-radius:8px;
        background:#00796B; color:#FFFFFF;
        font-size:21px; font-weight:900;
        display:flex; align-items:center; justify-content:center;
        margin-top:2px;
      ">✓</div>
      <div style="font-size:25px; line-height:1.32; color:#1E293B; font-weight:600;">${escapeHtml(b)}</div>
    </div>`
    )
    .join('\n');

  const statsHtml = pin.stats
    ? `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:20px;">
        ${pin.stats
          .map(
            (s) => `
          <div style="background:#FFFFFF; border:2px solid #CBD5E1; border-radius:12px; padding:16px 14px; text-align:center;">
            <div style="font-size:15px; font-weight:800; letter-spacing:0.08em; color:#64748B; margin-bottom:6px;">${escapeHtml(s.k)}</div>
            <div style="font-size:23px; font-weight:900; color:#0F2235;">${escapeHtml(s.v)}</div>
          </div>`
          )
          .join('\n')}
      </div>`
    : '';

  return `<!doctype html>
<html lang="${pin.lang}">
<head>
<meta charset="utf-8" />
<style>
  ${BASE_CSS}
  body { background: #F1F5F9; color: #0F2235; }
  .canvas {
    background: linear-gradient(180deg, #F8FAFC 0%, #EDF2F7 100%);
    padding: 50px 54px 44px 54px;
  }
  .top-bar {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 14px;
    background: linear-gradient(90deg, #0F2235 0%, #00796B 65%, #C93A1F 100%);
  }
  .inner {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 22px;
  }
  .cat {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #00796B;
  }
  .pill {
    background: #0F2235;
    color: #FFFFFF;
    font-size: 19px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 10px 20px;
    border-radius: 999px;
  }
  h1 {
    font-size: 54px;
    line-height: 1.09;
    font-weight: 900;
    letter-spacing: -0.025em;
    color: #0F2235;
    margin-bottom: 14px;
  }
  .subtitle {
    font-size: 26px;
    line-height: 1.32;
    color: #475569;
    font-weight: 500;
    margin-bottom: 26px;
  }
  .photo-wrap {
    position: relative;
    width: 100%;
    height: 410px;
    border-radius: 18px;
    overflow: hidden;
    border: 2px solid #CBD5E1;
    box-shadow: 0 18px 40px rgba(15, 34, 53, 0.10);
    margin-bottom: 28px;
    background: #FFFFFF;
  }
  .photo-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .img-tag {
    position: absolute;
    bottom: 14px;
    right: 16px;
    background: rgba(15, 34, 53, 0.78);
    color: #F8FAFC;
    font-size: 16px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 6px;
    letter-spacing: 0.02em;
  }
  .card {
    background: #FFFFFF;
    border: 2px solid #E2E8F0;
    border-left: 8px solid #00796B;
    border-radius: 16px;
    padding: 28px 30px;
    box-shadow: 0 12px 28px rgba(15, 34, 53, 0.06);
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-bottom: 20px;
  }
  .filter-bar {
    background: #0F2235;
    color: #F8FAFC;
    border-radius: 12px;
    padding: 18px 24px;
    font-size: 22px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .dot {
    min-width: 12px; height: 12px; border-radius: 50%; background: #C93A1F;
  }
  .footer {
    border-top: 2px solid #CBD5E1;
    padding-top: 20px;
    margin-top: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .footer-tag {
    font-size: 17px;
    font-weight: 800;
    letter-spacing: 0.07em;
    color: #C93A1F;
  }
  .watermark {
    color: #64748B;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="top-bar"></div>
    <div class="inner">
      <div>
        <div class="meta-row">
          <div class="cat">${escapeHtml(pin.category)}</div>
          <div class="pill">${escapeHtml(pin.pill)}</div>
        </div>
        <h1>${escapeHtml(pin.title)}</h1>
        <div class="subtitle">${escapeHtml(pin.subtitle)}</div>

        ${visualBlock}

        <div class="card">
          ${bulletsHtml}
        </div>

        ${statsHtml}

        <div class="filter-bar">
          <div class="dot"></div>
          <div>${escapeHtml(pin.filterNote)}</div>
        </div>
      </div>

      <div class="footer">
        <div class="footer-tag">${escapeHtml(pin.footerTag)}</div>
        <div class="watermark">sourciavera.com</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function buildPinHtml(pin) {
  switch (pin.theme) {
    case 'industrial-checklist':
      return buildIndustrialChecklist(pin);
    case 'industrial-spec':
      return buildIndustrialSpec(pin);
    case 'industrial-compare':
      return buildIndustrialCompare(pin);
    case 'industrial-blueprint':
      return buildIndustrialBlueprint(pin);
    case 'b2b-card':
      return buildB2BCard(pin);
    default:
      throw new Error(`Unknown theme: ${pin.theme}`);
  }
}

// ---------------------------------------------------------------------------
// Renderer: Playwright if available, else local Chromium/Edge headless CLI
// ---------------------------------------------------------------------------
function findChromiumExecutable() {
  const envPath = process.env.PLAYWRIGHT_CHROME || process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;

  const candidates = [];
  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const mpDir = path.join(localAppData, 'ms-playwright');
    if (fs.existsSync(mpDir)) {
      const shells = fs
        .readdirSync(mpDir)
        .filter((e) => e.startsWith('chromium_headless_shell-'))
        .sort()
        .reverse();
      for (const e of shells) {
        candidates.push(
          path.join(mpDir, e, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')
        );
      }
      const entries = fs
        .readdirSync(mpDir)
        .filter((e) => e.startsWith('chromium-'))
        .sort()
        .reverse();
      for (const e of entries) {
        candidates.push(path.join(mpDir, e, 'chrome-win64', 'chrome.exe'));
      }
    }
  }
  candidates.push(
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  );
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function tryLoadPlaywright() {
  try {
    const pw = await import('playwright');
    return pw.chromium;
  } catch {
    return null;
  }
}

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function writeBulkCsv(pins) {
  fs.mkdirSync(path.dirname(CSV_PATH), { recursive: true });
  const headers = [
    'Title',
    'Media URL',
    'Pinterest board',
    'Thumbnail',
    'Description',
    'Link',
    'Publish date',
    'Keywords',
  ];
  const sorted = [...pins].sort((a, b) => a.publishDate.localeCompare(b.publishDate));
  const lines = [headers.join(',')];
  for (const p of sorted) {
    lines.push(
      [
        p.csvTitle,
        `https://sourciavera.com/pins/${p.filename}`,
        p.board,
        '',
        p.csvDescription,
        p.link,
        p.publishDate,
        p.keywords,
      ]
        .map(csvEscape)
        .join(',')
    );
  }
  fs.writeFileSync(CSV_PATH, lines.join('\r\n') + '\r\n', 'utf8');
  return CSV_PATH;
}

async function main() {
  const csvOnly = process.argv.includes('--csv-only');
  if (csvOnly) {
    const p = writeBulkCsv(PINS);
    console.log(`CSV written: ${p}`);
    return;
  }
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlyId = onlyArg ? onlyArg.slice('--only='.length).trim() : null;
  const targets = onlyId ? PINS.filter((p) => p.id === onlyId || p.filename.includes(onlyId)) : PINS;
  if (!targets.length) {
    throw new Error(`No pins matched --only=${onlyId}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_DIR, { recursive: true });

  const pwChromium = await tryLoadPlaywright();
  const generated = [];

  try {
    if (pwChromium) {
      console.log('Renderer: Playwright Chromium');
      const browser = await pwChromium.launch();
      const page = await browser.newPage({
        viewport: { width: WIDTH, height: HEIGHT },
        deviceScaleFactor: 1,
      });
      for (const pin of targets) {
        const html = buildPinHtml(pin);
        await page.setContent(html, { waitUntil: 'load' });
        await page.waitForTimeout(150);
        const outPath = path.join(OUT_DIR, pin.filename);
        await page.screenshot({ path: outPath, fullPage: false });
        generated.push(outPath);
        console.log(`  [OK] ${pin.filename}`);
      }
      await browser.close();
    } else {
      const chromePath = findChromiumExecutable();
      if (!chromePath) {
        throw new Error(
          'Neither Playwright nor a local Chromium/Chrome/Edge executable was found.'
        );
      }
      console.log(`Renderer: Local Chromium CLI (${chromePath})`);
      for (const pin of targets) {
        const html = buildPinHtml(pin);
        const htmlFile = path.join(TMP_DIR, `${pin.id}.html`);
        const outPath = path.join(OUT_DIR, pin.filename);
        fs.writeFileSync(htmlFile, html, 'utf8');

        const profileDir = path.join(TMP_DIR, `profile-${pin.id}`);
        fs.mkdirSync(profileDir, { recursive: true });

        const isHeadlessShell = path
          .basename(chromePath)
          .toLowerCase()
          .includes('headless-shell');
        const args = [
          isHeadlessShell ? '--headless' : '--headless=new',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage',
          '--disable-background-networking',
          '--no-first-run',
          '--disable-sync',
          '--hide-scrollbars',
          '--force-device-scale-factor=1',
          `--user-data-dir=${profileDir}`,
          `--window-size=${WIDTH},${HEIGHT}`,
          `--screenshot=${outPath}`,
          pathToFileURL(htmlFile).href,
        ];
        execFileSync(chromePath, args, { stdio: 'pipe', timeout: 30000 });
        if (!fs.existsSync(outPath) || fs.statSync(outPath).size === 0) {
          throw new Error(`Failed to render ${pin.filename}`);
        }
        generated.push(outPath);
        console.log(`  [OK] ${pin.filename} (${Math.round(fs.statSync(outPath).size / 1024)} KB)`);
      }
    }
  } finally {
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  }

  if (!onlyId) {
    const p = writeBulkCsv(PINS);
    console.log(`CSV synced: ${p}`);
  }
  console.log(`\nDone! Generated ${generated.length} pin(s) in ${OUT_DIR}`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectRun) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
