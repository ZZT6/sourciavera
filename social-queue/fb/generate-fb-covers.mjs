#!/usr/bin/env node
/**
 * SourciaVera Facebook 4:5 (1080x1350px) Documentary Warning Cover Generator
 *
 * Uses real machinery / workshop images from repo `images/`, darkened ~50%
 * with a crisp dark vignette gradient, red alert badge, large white headline,
 * and tiny bottom-right `sourciavera.com` watermark.
 *
 * Usage:
 *   node social-queue/fb/generate-fb-covers.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const IMG_SRC_DIR = path.join(REPO_ROOT, 'images');
const OUT_DIR = path.join(__dirname, 'images');
const TMP_DIR = path.join(__dirname, '.tmp-fb-render');

const WIDTH = 1080;
const HEIGHT = 1350;

const COVERS = [
  {
    id: 'fb-01',
    filename: 'fb-01-en-480v-60hz-trap.jpg',
    bgFile: 'commercial-refrigeration-cold-room-china-60hz-compressor-fat-guide-photo.jpg',
    badge: '480V / 60Hz WARNING',
    kicker: 'SHANDONG & EAST CHINA · MACHINERY CHECK',
    title: 'Don’t Wire the 70% Balance Until You Check This Plate.',
    sub: '380V / 50Hz stock windings still ship with 60Hz stickers.',
    statLeft: 'CHECK #1: RIVETED NAMEPLATE',
    statRight: 'CHECK #2: CLAMP-METER LOAD',
  },
  {
    id: 'fb-02',
    filename: 'fb-02-es-excavadoras-shandong.jpg',
    bgFile: 'cnc-machining-line-real-floor-real.jpg',
    badge: 'ALERTA · MAQUINARIA CHINA',
    kicker: 'SHANDONG / JIANGSU · INSPECCIÓN EN PLANTA',
    title: '3 Cosas que Falsifican en Excavadoras Antes de Embarcar.',
    sub: 'Motor remarcado, bomba sin código fundido y horómetro borrado.',
    statLeft: 'PLACA TROQUELADA REAL',
    statRight: 'PRUEBA FAT CON CARGA',
  },
  {
    id: 'fb-03',
    filename: 'fb-03-bi-remote-check-49.jpg',
    bgFile: 'live-video-factory-verification-inspector-phone.jpg',
    badge: 'BEFORE YOU PAY · ANTES DE PAGAR',
    kicker: 'GUANGZHOU BASE · EN / ES FIELD TEAM',
    title: 'Check the Factory First. $49 Desk Screen · 48h Report.',
    sub: 'Revise la licencia GSXT y la cuenta bancaria antes del anticipo.',
    statLeft: '100% CREDITED TO ON-SITE',
    statRight: 'ZERO FACTORY KICKBACKS',
  },
  {
    id: 'fb-04',
    filename: 'fb-04-en-top10-defects-70pct.jpg',
    bgFile: 'top-10-defects-chinese-industrial-equipment-pre-shipment-check-photo.jpg',
    badge: 'PRE-SHIPMENT AUDIT',
    kicker: 'CHINA INDUSTRIAL EQUIPMENT · BALANCE GATE',
    title: 'Top 10 Machinery Defects That Hide Behind a 10\u2011Second Video.',
    sub: 'Bypassed E-stops, Chinese-only HMI, thin steel, and unstamped crates.',
    statLeft: '30–60 MIN LOAD RUN',
    statRight: 'ISPM-15 CRATE VERIFIED',
  },
  {
    id: 'fb-05',
    filename: 'fb-05-es-trituradoras-60hz-fat.jpg',
    bgFile: 'fabricantes-trituradoras-industriales-china-verificacion-fat-photo.jpg',
    badge: '480V / 60Hz · TRITURADORAS',
    kicker: 'ZHENGZHOU / ANHUI · PRUEBA FAT CON CARGA',
    title: 'Trituradoras de China: 3 Recortes Ocultos Antes del Saldo.',
    sub: 'Motor 50Hz remarcado, cuchillas blandas y video girando al aire.',
    statLeft: 'D2 / Cr12MoV (54–60 HRC)',
    statRight: 'TRITURACIÓN REAL EN FAT',
  },
  {
    id: 'fb-06',
    filename: 'fb-06-bi-live-video-120h.jpg',
    bgFile: 'factory-acceptance-test-fat-checklist-industrial-equipment-china-photo.jpg',
    badge: 'LIVE VIDEO · $120 / HOUR',
    kicker: 'GUANGZHOU & SURROUNDINGS · EN / ES',
    title: 'Walk the Factory Floor Live. You Direct the Camera.',
    sub: 'Recorrido en vivo por WhatsApp o Zoom con grabación en 24h.',
    statLeft: 'MIN. 1 HR · BILINGUAL',
    statRight: 'NO PROMO CLIPS · RAW FEED',
  },
];

function imgToDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.webp' ? 'image/webp' : ext === '.png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHtml(c) {
  const bgUri = imgToDataUri(path.join(IMG_SRC_DIR, c.bgFile));
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    font-family: "Segoe UI", "Inter", "Helvetica Neue", Arial, sans-serif;
    background: #090C10;
    color: #FFFFFF;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative;
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
  }
  .bg-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${c.bgPos || 'center'};
    filter: brightness(0.50) contrast(1.06) saturate(0.78);
    transform: scale(1.03);
  }
  .vignette {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg,
        rgba(8, 11, 16, 0.72) 0%,
        rgba(8, 11, 16, 0.30) 32%,
        rgba(8, 11, 16, 0.78) 62%,
        rgba(8, 11, 16, 0.96) 100%
      );
  }
  .grain-line {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 10px;
    background: #C93A1F;
  }
  .content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 72px 72px 58px 72px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top {
    display: flex;
    flex-direction: column;
    align-items: ${c.badgePos === 'right' ? 'flex-end' : 'flex-start'};
    text-align: ${c.badgePos === 'right' ? 'right' : 'left'};
    gap: 20px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #C93A1F;
    color: #FFFFFF;
    font-size: 24px;
    font-weight: 900;
    letter-spacing: 0.1em;
    padding: 13px 24px;
    border-radius: 4px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  }
  .badge-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #FFFFFF;
  }
  .kicker {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: rgba(255, 255, 255, 0.78);
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
  }
  .bottom {
    display: flex;
    flex-direction: column;
    gap: 26px;
  }
  h1 {
    font-size: 74px;
    line-height: 1.05;
    font-weight: 900;
    letter-spacing: -0.025em;
    color: #FFFFFF;
    text-shadow: 0 6px 28px rgba(0, 0, 0, 0.65);
  }
  .sub {
    font-size: 32px;
    line-height: 1.32;
    font-weight: 500;
    color: rgba(241, 245, 249, 0.92);
    border-left: 6px solid #C93A1F;
    padding-left: 22px;
  }
  .divider {
    width: 100%;
    height: 1.5px;
    background: rgba(255, 255, 255, 0.22);
    margin-top: 8px;
  }
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .checks {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }
  .chip {
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: rgba(255, 255, 255, 0.82);
    border: 1.5px solid rgba(255, 255, 255, 0.3);
    padding: 8px 14px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.35);
  }
  .watermark {
    font-size: 19px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: rgba(255, 255, 255, 0.60);
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-img" src="${bgUri}" alt="" />
    <div class="vignette"></div>
    <div class="grain-line"></div>
    <div class="content">
      <div class="top">
        <div class="badge"><span class="badge-dot"></span>${esc(c.badge)}</div>
        <div class="kicker">${esc(c.kicker)}</div>
      </div>
      <div class="bottom">
        <h1>${esc(c.title)}</h1>
        <div class="sub">${esc(c.sub)}</div>
        <div class="divider"></div>
        <div class="footer">
          <div class="checks">
            <div class="chip">${esc(c.statLeft)}</div>
            <div class="chip">${esc(c.statRight)}</div>
          </div>
          <div class="watermark">sourciavera.com</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function findChromium() {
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
        candidates.push(path.join(mpDir, e, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'));
      }
    }
  }
  candidates.push(
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  );
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function main() {
  const chrome = findChromium();
  if (!chrome) throw new Error('No Chromium binary found.');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_DIR, { recursive: true });

  console.log(`Renderer: ${chrome}`);
  try {
    for (const c of COVERS) {
      const htmlPath = path.join(TMP_DIR, `${c.id}.html`);
      const tmpPng = path.join(TMP_DIR, `${c.id}.png`);
      const outPath = path.join(OUT_DIR, c.filename);
      const profileDir = path.join(TMP_DIR, `p-${c.id}`);
      fs.mkdirSync(profileDir, { recursive: true });
      fs.writeFileSync(htmlPath, buildHtml(c), 'utf8');

      const isShell = path.basename(chrome).toLowerCase().includes('headless-shell');
      execFileSync(
        chrome,
        [
          isShell ? '--headless' : '--headless=new',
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
          `--screenshot=${tmpPng}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: 'pipe', timeout: 30000 }
      );
      // Compress 1080x1350 PNG -> RGB JPEG (quality 82, progressive, optimize, <=250KB target)
      const pyBin = process.platform === 'win32' ? 'python' : 'python3';
      execFileSync(
        pyBin,
        [
          '-c',
          `import sys; from PIL import Image; im=Image.open(sys.argv[1]).convert('RGB'); im.save(sys.argv[2],'JPEG',quality=82,optimize=True,progressive=True)`,
          tmpPng,
          outPath,
        ],
        { stdio: 'pipe', timeout: 15000 }
      );
      console.log(`  [OK] ${c.filename} (${Math.round(fs.statSync(outPath).size / 1024)} KB)`);
    }
  } finally {
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  }
  console.log(`\nDone! Generated ${COVERS.length} covers in ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
