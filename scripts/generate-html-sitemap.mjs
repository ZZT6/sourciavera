#!/usr/bin/env node
/**
 * Generates bilingual static HTML sitemaps from all indexable pages in the repo:
 *   - /site-map            (site-map.html)
 *   - /es/mapa-del-sitio   (es/mapa-del-sitio.html)
 *
 * Uses the exact same inclusion/exclusion rules as scripts/generate-sitemap.mjs
 * (skips noindex, sitemap:exclude, vercel.json redirects, 404/drafts, docs/scripts/images).
 *
 * Usage:
 *   node scripts/generate-html-sitemap.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://sourciavera.com';
const SKIP_DIRS = new Set(['.git', '.github', '.claude', '.vercel', 'node_modules', 'api', 'scripts', 'images', 'sourciavera.com-audit', 'docs']);
const SKIP_BASENAME = /^(404|500|test|draft|drafts|tmp)$|^[_.]|^(draft|test)[-_]|[-_](draft|drafts)$/i;
const SELF_URLS = new Set(['/site-map', '/es/mapa-del-sitio']);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!SKIP_DIRS.has(ent.name)) walk(path.join(dir, ent.name), out);
    } else if (ent.isFile() && ent.name.endsWith('.html')) {
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

function toUrl(rel) {
  let u = '/' + rel.replace(/\\/g, '/').replace(/\.html$/, '');
  if (u === '/index') return '/';
  if (u.endsWith('/index')) u = u.slice(0, -'/index'.length);
  return u;
}

function hasNoindex(html) {
  const metas = html.match(/<meta\b[^>]*>/gi) || [];
  return metas.some((tag) =>
    /\bname\s*=\s*["']?(?:robots|googlebot|bingbot)["']?/i.test(tag) &&
    /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag)
  );
}

function redirectSources() {
  const set = new Set();
  const vj = path.join(ROOT, 'vercel.json');
  if (!fs.existsSync(vj)) return set;
  const data = JSON.parse(fs.readFileSync(vj, 'utf8'));
  for (const r of data.redirects || []) {
    if (typeof r.source === 'string' && !/[*?:()]/.test(r.source)) {
      set.add(r.source.replace(/\/+$/, '') || '/');
    }
  }
  return set;
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&middot;/g, '·')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractMeta(html, url) {
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  let title = titleMatch ? decodeHtml(titleMatch[1]) : (h1Match ? decodeHtml(h1Match[1].replace(/<[^>]+>/g, ' ')) : url);
  title = title
    .replace(/\s*\|\s*SourciaVera\s*$/i, '')
    .replace(/\s*[—–-]\s*SourciaVera\s*$/i, '')
    .trim() || url;

  let date = '';
  const dpMatch = html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (dpMatch) date = dpMatch[1];
  else {
    const dmMatch = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
    if (dmMatch) date = dmMatch[1];
  }
  return { url, title, date };
}

function collectPages() {
  const redirects = redirectSources();
  const pages = [];
  for (const file of walk(ROOT).sort()) {
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    const base = path.basename(rel, '.html');
    const url = toUrl(rel);
    if (SELF_URLS.has(url)) continue;
    if (SKIP_BASENAME.test(base)) continue;
    if (redirects.has(url)) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (hasNoindex(html)) continue;
    if (/<!--\s*sitemap:exclude\s*-->/i.test(html)) continue;
    pages.push(extractMeta(html, url));
  }
  return pages;
}

function extractChrome(templateFile, lang) {
  const html = fs.readFileSync(path.join(ROOT, templateFile), 'utf8').replace(/\r\n/g, '\n');
  const gtagMatch = html.match(/(<!-- Google tag[\s\S]*?<\/script>\n<script src="\/js\/sv-site\.js" defer><\/script>)/);
  const headerMatch = html.match(/(<div class="sv-header"[\s\S]*?)(?=<div class="page-header")/);
  const footerMatch = html.match(/(<div class="sv-footer"[\s\S]*?)(?=\n<script type="module">)/);
  const cookieMatch = html.match(/(<script type="module">[\s\S]*?<\/script>\n<script>[\s\S]*?<\/script>)/);

  if (!gtagMatch || !headerMatch || !footerMatch || !cookieMatch) {
    throw new Error(`Failed to extract site chrome from ${templateFile}`);
  }

  let header = headerMatch[1].trim();
  // Remove active indicator from About link
  header = header.replace(/\s+aria-current="page"/g, '');
  // Point language switcher to /site-map <-> /es/mapa-del-sitio
  if (lang === 'en') {
    header = header.replace('href="/es/about"', 'href="/es/mapa-del-sitio"');
  } else {
    header = header.replace('href="/about"', 'href="/site-map"');
  }

  const footer = footerMatch[1].trim();
  return {
    gtag: gtagMatch[1].trim(),
    header,
    footer,
    cookieScript: cookieMatch[1].trim(),
  };
}

function sortByOrder(items, preferredUrls = []) {
  const rank = new Map(preferredUrls.map((u, i) => [u, i]));
  return [...items].sort((a, b) => {
    const ra = rank.has(a.url) ? rank.get(a.url) : 9999;
    const rb = rank.has(b.url) ? rank.get(b.url) : 9999;
    if (ra !== rb) return ra - rb;
    return a.title.localeCompare(b.title);
  });
}

function sortBlogsDesc(items) {
  return [...items].sort((a, b) => {
    if (a.url === '/blog' || a.url === '/blog/es') return -1;
    if (b.url === '/blog' || b.url === '/blog/es') return 1;
    if (a.date && b.date && a.date !== b.date) return b.date.localeCompare(a.date);
    if (a.date && !b.date) return -1;
    if (!a.date && b.date) return 1;
    return a.title.localeCompare(b.title);
  });
}

function renderSection(id, title, subtitle, items, showDate = false) {
  if (!items.length) return '';
  const listHtml = items.map((p) => {
    const dateTag = showDate && p.date ? `<span class="sm-date">${escHtml(p.date)}</span>` : '';
    return `<li><a href="${escHtml(p.url)}"><span class="sm-link-title">${escHtml(p.title)}</span>${dateTag}</a></li>`;
  }).join('\n');
  return `<section class="sm-sec" id="${escHtml(id)}">
  <div class="sm-sec-head">
    <div>
      <h2>${escHtml(title)}</h2>
      ${subtitle ? `<p class="sm-sec-sub">${escHtml(subtitle)}</p>` : ''}
    </div>
    <span class="sm-count">${items.length}</span>
  </div>
  <ul class="sm-grid${showDate ? ' sm-grid-blog' : ''}">
${listHtml}
  </ul>
</section>`;
}

const STYLE_BLOCK = `<style>
.sm-hero{background:var(--navy,#0D2240);color:#fff;padding:3rem 0 2.5rem;border-bottom:3px solid var(--coral,#C93A1F)}
.sm-wrap{max-width:80rem;margin:0 auto;padding:0 1.5rem}
.sm-tag{display:inline-block;background:var(--coral,#C93A1F);color:#fff;font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;padding:0.28rem 0.75rem;font-weight:600;margin-bottom:0.9rem}
.sm-hero h1{font-size:clamp(1.75rem,3.6vw,2.5rem);font-weight:700;line-height:1.18;margin:0 0 0.75rem;color:#fff}
.sm-hero p{color:rgba(255,255,255,0.82);font-size:0.98rem;max-width:46rem;margin:0 0 1.4rem;line-height:1.65}
.sm-pills{display:flex;flex-wrap:wrap;gap:0.55rem}
.sm-pills a{display:inline-flex;align-items:center;gap:0.35rem;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);color:#fff;text-decoration:none;font-size:0.84rem;padding:0.42rem 0.85rem;border-radius:3px;transition:background 0.15s,border-color 0.15s}
.sm-pills a:hover{background:var(--coral,#C93A1F);border-color:var(--coral,#C93A1F);color:#fff}
.sm-pills a.sm-pill-alt{border-color:rgba(245,200,66,0.55);color:#F5C842}
.sm-pills a.sm-pill-alt:hover{background:#F5C842;color:#0D2240;border-color:#F5C842}
.sm-main{padding:2.75rem 0 3.5rem;background:var(--white,#FFFDF8)}
.sm-sec{margin-bottom:2.75rem;scroll-margin-top:5.5rem}
.sm-sec:last-child{margin-bottom:0}
.sm-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:1rem;padding-bottom:0.75rem;margin-bottom:1.15rem;border-bottom:2px solid var(--border,#E8E0D5)}
.sm-sec-head h2{font-size:1.35rem;font-weight:700;color:var(--navy,#0D2240);margin:0;line-height:1.25}
.sm-sec-sub{margin:0.3rem 0 0;font-size:0.88rem;color:var(--muted,#5A5A5A);line-height:1.5}
.sm-count{flex-shrink:0;background:var(--light,#FFF8F0);border:1px solid var(--border,#E8E0D5);color:var(--navy,#0D2240);font-size:0.8rem;font-weight:700;padding:0.2rem 0.65rem;border-radius:999px}
.sm-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.65rem 1.25rem}
.sm-grid li{min-width:0}
.sm-grid a{display:flex;justify-content:space-between;align-items:baseline;gap:0.75rem;padding:0.62rem 0.85rem;background:#fff;border:1px solid var(--border,#E8E0D5);border-left:3px solid var(--teal,#00796B);border-radius:3px;color:var(--navy,#0D2240);text-decoration:none;font-size:0.92rem;line-height:1.45;transition:border-color 0.15s,background 0.15s}
.sm-grid a:hover{border-left-color:var(--coral,#C93A1F);background:var(--light,#FFF8F0);color:var(--coral,#C93A1F)}
.sm-link-title{min-width:0;overflow-wrap:anywhere}
.sm-date{flex-shrink:0;font-size:0.76rem;color:var(--muted,#5A5A5A);font-variant-numeric:tabular-nums}
.sm-note{margin-top:2.5rem;padding:1.25rem 1.5rem;background:var(--light,#FFF8F0);border:1px solid var(--border,#E8E0D5);border-left:4px solid var(--coral,#C93A1F);border-radius:3px;font-size:0.9rem;color:var(--navy,#0D2240);line-height:1.65}
.sm-note a{color:var(--coral,#C93A1F);font-weight:600;text-decoration:underline}
@media(max-width:768px){
  .sm-hero{padding:2.2rem 0 2rem}
  .sm-grid{grid-template-columns:1fr}
  .sm-sec-head{align-items:flex-start}
}
</style>`;

function buildSpanishPage(pages) {
  const chrome = extractChrome('es/about.html', 'es');
  const esPages = pages.filter((p) => p.url === '/es' || p.url.startsWith('/es/') || p.url === '/blog/es' || p.url.startsWith('/blog/es/'));
  const enCore = pages.filter((p) => !p.url.startsWith('/es') && !p.url.startsWith('/blog/'));

  const coreServiceUrls = new Set([
    '/es', '/es/verificacion-fabricas', '/es/verificacion-fabrica-videollamada-en-vivo',
    '/es/agente-de-compras-china', '/es/supervision-fabricas-china', '/es/proceso-de-compra-china',
    '/es/lotes-pequenos', '/es/modelos-de-colaboracion', '/es/que-verificamos',
    '/es/por-que-sourciavera', '/es/como-elegir', '/es/aliados',
  ]);
  const toolTrustUrls = new Set([
    '/es/normas-de-inspeccion', '/es/informe-de-ejemplo', '/es/casos-de-exito',
    '/es/imparcialidad', '/es/glosario-importacion', '/es/about', '/es/contacto',
    '/es/prensa', '/es/enlaces', '/es/privacy', '/es/terms',
  ]);

  const secServices = sortByOrder(
    esPages.filter((p) => coreServiceUrls.has(p.url)),
    [...coreServiceUrls]
  );
  const secCountries = sortByOrder(
    esPages.filter((p) => p.url.startsWith('/es/verificacion-fabricas/')),
    ['/es/verificacion-fabricas/mexico', '/es/verificacion-fabricas/espana', '/es/verificacion-fabricas/colombia', '/es/verificacion-fabricas/chile', '/es/verificacion-fabricas/panama']
  );
  const secCategories = sortByOrder(
    esPages.filter((p) => p.url === '/es/categorias' || p.url.startsWith('/es/categorias/')),
    ['/es/categorias', '/es/categorias/autopartes', '/es/categorias/equipos-industriales']
  );
  const secTools = sortByOrder(
    esPages.filter((p) => toolTrustUrls.has(p.url) || p.url.startsWith('/es/herramientas/') || p.url.startsWith('/es/datos/')),
    ['/es/normas-de-inspeccion', '/es/informe-de-ejemplo', '/es/casos-de-exito', '/es/herramientas/evaluacion-riesgo-proveedor-chino', '/es/herramientas/calculadora-cubicaje-contenedor-costo-inspeccion']
  );
  const used = new Set([...secServices, ...secCountries, ...secCategories, ...secTools].map((p) => p.url));
  const secGuides = sortByOrder(
    esPages.filter((p) => !used.has(p.url) && p.url.startsWith('/es/'))
  );
  const secBlogs = sortBlogsDesc(
    esPages.filter((p) => p.url === '/blog/es' || p.url.startsWith('/blog/es/'))
  );
  const enQuick = sortByOrder(
    enCore.filter((p) => ['/', '/verification-services', '/china-sourcing-agent', '/inspection-standards', '/sample-report', '/case-studies', '/blog'].includes(p.url)),
    ['/', '/verification-services', '/china-sourcing-agent', '/inspection-standards', '/sample-report', '/case-studies', '/blog']
  );
  enQuick.unshift({ url: '/site-map', title: 'Full English HTML Sitemap (All English Pages & Blog Guides)', date: '' });

  const totalEs = secServices.length + secCountries.length + secCategories.length + secTools.length + secGuides.length + secBlogs.length;
  const title = 'Mapa del Sitio HTML en Español | SourciaVera';
  const desc = `Índice completo de ${totalEs} páginas en español de SourciaVera: verificación de fábricas en China, compras para Latinoamérica y España, herramientas y guías.`;
  const canonical = `${ORIGIN}/es/mapa-del-sitio`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description: desc,
        inLanguage: 'es',
        isPartOf: { '@id': `${ORIGIN}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${ORIGIN}/es` },
          { '@type': 'ListItem', position: 2, name: 'Mapa del sitio', item: canonical },
        ],
      },
    ],
  }, null, 2);

  return `<!DOCTYPE html>
<html lang="es">
<head>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<meta charset="UTF-8">
${chrome.gtag}
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escHtml(title)}</title>
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<meta name="description" content="${escHtml(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${ORIGIN}/site-map">
<link rel="alternate" hreflang="es" href="${canonical}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}/site-map">
<link rel="alternate" type="application/rss+xml" title="SourciaVera Blog (Español)" href="${ORIGIN}/es/rss.xml">
<meta property="og:title" content="${escHtml(title)}">
<meta property="og:site_name" content="SourciaVera">
<meta property="og:description" content="${escHtml(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:image" content="${ORIGIN}/og-image-es.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escHtml(title)}">
<meta name="twitter:description" content="${escHtml(desc)}">
<meta name="twitter:image" content="${ORIGIN}/og-image-es.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.1.0/dist/cookieconsent.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.1.0/dist/cookieconsent.css"></noscript>
<link rel="stylesheet" href="/assets/css/site.css?v=20261030">
${STYLE_BLOCK}
<script type="application/ld+json">
${ld}
</script>
</head>
<body>
${chrome.header}
<header class="sm-hero">
  <div class="sm-wrap">
    <span class="sm-tag">Directorio Completo · Español</span>
    <h1>Mapa del Sitio de SourciaVera</h1>
    <p>Acceso directo a las ${totalEs} páginas indexables en español para compradores e importadores de México, Latinoamérica y España: servicios de verificación de fábricas en China, categorías industriales, herramientas gratuitas y guías prácticas.</p>
    <nav class="sm-pills" aria-label="Secciones del mapa del sitio">
      <a href="#servicios">Servicios (${secServices.length})</a>
      <a href="#paises">Por país (${secCountries.length})</a>
      <a href="#categorias">Categorías (${secCategories.length})</a>
      <a href="#herramientas">Herramientas y casos (${secTools.length})</a>
      ${secGuides.length ? `<a href="#guias-prevencion">Guías anti-estafa (${secGuides.length})</a>` : ''}
      <a href="#blog-es">Blog en español (${secBlogs.length})</a>
      <a href="#english-hub" class="sm-pill-alt">English Sitemap</a>
    </nav>
  </div>
</header>
<main class="sm-main">
  <div class="sm-wrap">
    ${renderSection('servicios', 'Servicios de Verificación y Compras en China', 'Páginas principales de verificación remota ($49), auditoría en planta ($499/día-persona), muestras y abastecimiento en Guangzhou.', secServices)}
    ${renderSection('paises', 'Verificación de Fábricas por País', 'Guías adaptadas a requisitos locales de aduanas, etiquetado y cumplimiento para importadores en Latinoamérica.', secCountries)}
    ${renderSection('categorias', 'Categorías de Productos y Maquinaria', 'Inspección y control de calidad técnico por rubro: autopartes, maquinaria industrial, construcción y más.', secCategories)}
    ${renderSection('herramientas', 'Herramientas Gratuitas, Informes, Datos y Confianza', 'Calculadoras gratuitas sin registro (AQL, CBM, test de riesgo), informe de ejemplo en PDF y casos verificados.', secTools)}
    ${renderSection('guias-prevencion', 'Guías Anti-Estafa y Prevención Antes de Pagar', 'Protocolos paso a paso para comprobar proveedores en Alibaba/1688, cuentas bancarias, certificados y contratos antes de transferir anticipos.', secGuides)}
    ${renderSection('blog-es', 'Blog en Español — Guías y Análisis Completos', 'Artículos técnicos sobre inspección de calidad, Incoterms, aduanas, normas NOM/CE y gestión de fábricas en China, ordenados por fecha.', secBlogs, true)}
    ${renderSection('english-hub', 'Sección en Inglés (English Directory)', 'Acceso rápido a las páginas principales en inglés y al mapa completo en idioma inglés.', enQuick)}
    <div class="sm-note">
      <strong>Versiones técnicas para buscadores y lectores RSS:</strong>
      <a href="/sitemap.xml">Sitemap XML</a> ·
      <a href="/es/rss.xml">Feed RSS en Español</a> ·
      <a href="/rss.xml">Feed RSS en Inglés</a> ·
      <a href="/site-map">English HTML Sitemap</a>
    </div>
  </div>
</main>
${chrome.footer}
${chrome.cookieScript}
</body>
</html>
`;
}

function buildEnglishPage(pages) {
  const chrome = extractChrome('about.html', 'en');
  const enPages = pages.filter((p) => !p.url.startsWith('/es/') && p.url !== '/es' && !p.url.startsWith('/blog/es'));
  const esCore = pages.filter((p) => p.url === '/es' || p.url.startsWith('/es/'));

  const coreServiceUrls = new Set([
    '/', '/verification-services', '/live-video-factory-verification',
    '/china-sourcing-agent', '/supply-chain-supervision-china', '/china-sourcing-process',
    '/small-batch', '/engagement-models', '/what-we-verify',
    '/why-sourciavera', '/how-to-choose', '/partners',
  ]);
  const toolTrustUrls = new Set([
    '/inspection-standards', '/sample-report', '/case-studies',
    '/impartiality', '/import-glossary', '/about', '/contact',
    '/press', '/links', '/privacy', '/terms',
  ]);

  const secServices = sortByOrder(
    enPages.filter((p) => coreServiceUrls.has(p.url)),
    [...coreServiceUrls]
  );
  const secCountries = sortByOrder(
    enPages.filter((p) => p.url.startsWith('/verification-services/')),
    ['/verification-services/mexico', '/verification-services/usa', '/verification-services/canada', '/verification-services/uk', '/verification-services/australia']
  );
  const secCategories = sortByOrder(
    enPages.filter((p) => p.url === '/categories' || p.url.startsWith('/categories/')),
    ['/categories', '/categories/auto-parts', '/categories/industrial-machinery']
  );
  const secTools = sortByOrder(
    enPages.filter((p) => toolTrustUrls.has(p.url) || p.url.startsWith('/tools/') || p.url.startsWith('/data/')),
    ['/inspection-standards', '/sample-report', '/case-studies', '/import-glossary']
  );
  const used = new Set([...secServices, ...secCountries, ...secCategories, ...secTools].map((p) => p.url));
  const secBlogs = sortBlogsDesc(
    enPages.filter((p) => p.url === '/blog' || p.url.startsWith('/blog/'))
  );
  const secOther = sortByOrder(
    enPages.filter((p) => !used.has(p.url) && p.url !== '/blog' && !p.url.startsWith('/blog/'))
  );
  const esQuick = sortByOrder(
    esCore.filter((p) => ['/es', '/es/verificacion-fabricas', '/es/agente-de-compras-china', '/es/normas-de-inspeccion', '/es/informe-de-ejemplo', '/es/casos-de-exito'].includes(p.url)),
    ['/es', '/es/verificacion-fabricas', '/es/agente-de-compras-china', '/es/normas-de-inspeccion', '/es/informe-de-ejemplo', '/es/casos-de-exito']
  );
  esQuick.unshift({ url: '/es/mapa-del-sitio', title: 'Mapa del Sitio Completo en Español (Todas las Páginas y Guías)', date: '' });

  const totalEn = secServices.length + secCountries.length + secCategories.length + secTools.length + secOther.length + secBlogs.length;
  const title = 'HTML Sitemap — All Pages & Guides | SourciaVera';
  const desc = `Browse all ${totalEn} English pages on SourciaVera: China factory verification, sourcing guides, free AQL tools, sample reports, and inspection checklists.`;
  const canonical = `${ORIGIN}/site-map`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description: desc,
        inLanguage: 'en',
        isPartOf: { '@id': `${ORIGIN}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'HTML Sitemap', item: canonical },
        ],
      },
    ],
  }, null, 2);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<meta charset="UTF-8">
${chrome.gtag}
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escHtml(title)}</title>
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<meta name="description" content="${escHtml(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${canonical}">
<link rel="alternate" hreflang="es" href="${ORIGIN}/es/mapa-del-sitio">
<link rel="alternate" hreflang="x-default" href="${canonical}">
<link rel="alternate" type="application/rss+xml" title="SourciaVera Blog" href="${ORIGIN}/rss.xml">
<meta property="og:title" content="${escHtml(title)}">
<meta property="og:site_name" content="SourciaVera">
<meta property="og:description" content="${escHtml(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:image" content="${ORIGIN}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escHtml(title)}">
<meta name="twitter:description" content="${escHtml(desc)}">
<meta name="twitter:image" content="${ORIGIN}/og-image.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.1.0/dist/cookieconsent.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.1.0/dist/cookieconsent.css"></noscript>
<link rel="stylesheet" href="/assets/css/site.css?v=20261030">
${STYLE_BLOCK}
<script type="application/ld+json">
${ld}
</script>
</head>
<body>
${chrome.header}
<header class="sm-hero">
  <div class="sm-wrap">
    <span class="sm-tag">Full Directory · English</span>
    <h1>SourciaVera HTML Sitemap</h1>
    <p>Direct links to all ${totalEn} indexable English pages across China factory verification, on-site inspection, sourcing services, free ISO 2859-1 AQL tools, sample reports, and importer guides.</p>
    <nav class="sm-pills" aria-label="Sitemap sections">
      <a href="#services">Services (${secServices.length})</a>
      <a href="#countries">By Country (${secCountries.length})</a>
      <a href="#categories">Categories (${secCategories.length})</a>
      <a href="#tools">Tools &amp; Reports (${secTools.length})</a>
      <a href="#blog-en">Blog Guides (${secBlogs.length})</a>
      <a href="#spanish-hub" class="sm-pill-alt">Mapa en Español</a>
    </nav>
  </div>
</header>
<main class="sm-main">
  <div class="sm-wrap">
    ${renderSection('services', 'Core Verification & Sourcing Services', 'Remote supplier checks ($49), sample consolidation ($199), on-site factory audits ($499/person-day), and end-to-end sourcing.', secServices)}
    ${renderSection('countries', 'Factory Verification by Country', 'Country-specific import verification guides for buyers in North America, Latin America, Europe, and Oceania.', secCountries)}
    ${renderSection('categories', 'Product Categories', 'Technical QC checkpoints by industry vertical: auto parts, heavy machinery, building materials, and consumer goods.', secCategories)}
    ${renderSection('tools', 'Free Tools, Reports, Case Studies & Trust', 'No-login AQL calculator, downloadable PSI checklist PDF, redacted 10-section sample report, and real factory case studies.', secTools)}
    ${renderSection('other-en', 'Additional English Guides', 'Specialized importer checklists and verification resources.', secOther)}
    ${renderSection('blog-en', 'English Blog Guides & Briefings', 'Practical sourcing, inspection, customs, and supplier verification guides sorted by publication date.', secBlogs, true)}
    ${renderSection('spanish-hub', 'Versión en Español (Spanish Directory)', 'Quick links to our core Spanish pages for Latin America and Spain, plus the full Spanish HTML sitemap.', esQuick)}
    <div class="sm-note">
      <strong>Machine-readable feeds for search engines:</strong>
      <a href="/sitemap.xml">XML Sitemap</a> ·
      <a href="/rss.xml">English RSS Feed</a> ·
      <a href="/es/rss.xml">Spanish RSS Feed</a> ·
      <a href="/es/mapa-del-sitio">Mapa del Sitio en Español</a>
    </div>
  </div>
</main>
${chrome.footer}
${chrome.cookieScript}
</body>
</html>
`;
}

const pages = collectPages();
const esHtml = buildSpanishPage(pages);
const enHtml = buildEnglishPage(pages);

fs.writeFileSync(path.join(ROOT, 'site-map.html'), enHtml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'es', 'mapa-del-sitio.html'), esHtml, 'utf8');
console.log(`HTML sitemaps generated: site-map.html (${enHtml.length} bytes), es/mapa-del-sitio.html (${esHtml.length} bytes) from ${pages.length} indexable pages.`);
