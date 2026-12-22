import fs from 'node:fs';
import { site, nav, focusAreas, tel } from './data.mjs';
import { icon } from './icons.mjs';
import { sparkle } from './art.mjs';

const manifestPath = new URL('./photos.json', import.meta.url);
export const photos = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
export const missingPhotos = new Set();

// Where the subject sits in each photo, so crops never cut faces.
// Filled in after inspecting every image (x% y%).
const focus = JSON.parse(fs.existsSync(new URL('./focus.json', import.meta.url)) ? fs.readFileSync(new URL('./focus.json', import.meta.url), 'utf8') : '{}');

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Responsive <img> for a locally stored original photograph. */
export function photo(name, { alt = '', cls = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, pos } = {}) {
  const p = photos[name];
  const objectPos = pos || focus[name] || '50% 35%';
  if (!p) {
    missingPhotos.add(name);
    return `<span class="ph ${cls}" role="img" aria-label="${esc(alt)}" style="--pos:${objectPos}"></span>`;
  }
  if (!p.sizes) return `<img class="${cls}" src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(alt)}">`;
  const big = p.sizes[p.sizes.length - 1];
  const srcset = p.sizes.map((s) => `${s.file} ${s.width}w`).join(', ');
  return `<img class="${cls}" src="${big.file}" srcset="${srcset}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(alt)}" style="object-position:${objectPos}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const photoUrl = (name) => (photos[name]?.sizes ? photos[name].sizes.at(-1).file : '/assets/img/og-default.png');

export const logo = (cls = '') =>
  `<a href="/" class="brand ${cls}" aria-label="I4SAFE home"><img src="/assets/img/logo-mark.png" width="233" height="215" alt="" class="brand-mark"><span class="brand-text"><strong>I4SAFE</strong><small>Safe Migration &amp; Social Justice</small></span></a>`;

export function btn(label, href, { variant = 'primary', ic = 'arrow', cls = '', attrs = '' } = {}) {
  return `<a class="btn btn-${variant} ${cls}" href="${href}" ${attrs}><span>${label}</span>${ic ? `<span class="btn-ic">${icon(ic)}</span>` : ''}</a>`;
}

export const eyebrow = (text, tone = '') => `<span class="eyebrow ${tone}">${sparkle()}${text}</span>`;

function header(path) {
  const isActive = (href) => (href === '/' ? path === '/' : path.startsWith(href) || (href === '/about/' && ['/team/', '/youth-chapter/'].some((p) => path.startsWith(p))));
  const items = nav
    .map((item) => {
      const active = isActive(item.href) ? ' aria-current="page"' : '';
      if (!item.children) return `<li><a class="nav-link" href="${item.href}"${active}>${item.label}</a></li>`;
      const wide = item.children.length > 3;
      return `<li class="has-dd">
        <button class="nav-link dd-toggle" aria-expanded="false" aria-controls="dd-${item.label.replace(/\W/g, '')}"${isActive(item.href) ? ' data-active' : ''}>${item.label}${icon('chevron', 'dd-chev')}</button>
        <div class="dd ${wide ? 'dd-wide' : ''}" id="dd-${item.label.replace(/\W/g, '')}">
          <ul>${item.children
            .map((c) => `<li><a href="${c.href}">${c.icon ? `<span class="dd-ic">${icon(c.icon)}</span>` : ''}<span><strong>${c.label}</strong>${c.desc ? `<small>${c.desc}</small>` : ''}</span></a></li>`)
            .join('')}</ul>
          ${wide ? `<a class="dd-foot" href="${item.href}">See all focus areas ${icon('arrow')}</a>` : ''}
        </div>
      </li>`;
    })
    .join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    ${logo()}
    <nav class="main-nav" aria-label="Main">
      <ul class="nav-list">${items}</ul>
    </nav>
    <div class="header-actions">
      <button class="icon-btn" data-search-open aria-label="Search the site">${icon('search')}</button>
      ${btn('Get Involved', '/get-involved/', { variant: 'dark', ic: 'arrowUpRight', cls: 'hide-sm' })}
      <button class="icon-btn menu-btn" data-menu-open aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <div class="mm-head">${logo()}<button class="icon-btn" data-menu-close aria-label="Close menu">${icon('close')}</button></div>
  <nav aria-label="Mobile">
    <ul class="mm-list">
      ${nav
        .map((item, i) =>
          item.children
            ? `<li style="--i:${i}"><details><summary>${item.label}${icon('chevron')}</summary><ul>${item.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('')}</ul></details></li>`
            : `<li style="--i:${i}"><a href="${item.href}">${item.label}</a></li>`
        )
        .join('')}
      <li style="--i:7"><a href="/get-involved/">Get Involved</a></li>
    </ul>
  </nav>
  <div class="mm-foot">
    ${btn('Book an appointment', '/appointment/', { variant: 'primary' })}
    <a class="mm-contact" href="${tel(site.phones[0])}">${icon('phone')} ${site.phones[0]}</a>
  </div>
</div>
<div class="search-overlay" data-search hidden>
  <div class="search-box" role="dialog" aria-modal="true" aria-label="Search">
    <div class="search-field">${icon('search')}<input type="search" placeholder="Search projects, focus areas, people…" aria-label="Search" data-search-input autocomplete="off"><button class="icon-btn" data-search-close aria-label="Close search">${icon('close')}</button></div>
    <ul class="search-results" data-search-results aria-live="polite"></ul>
  </div>
</div>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-cta">
      <div>
        <h2 class="footer-cta-title">Get news from the Migration Hub</h2>
        <p>Occasional updates on our projects, events and opportunities. No spam.</p>
      </div>
      <form class="newsletter" data-form="newsletter" novalidate>
        <label class="sr-only" for="nl-email">Email address</label>
        <input id="nl-email" name="email" type="email" required placeholder="Your email address" autocomplete="email">
        <input type="text" name="company" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-sun" type="submit"><span>Subscribe</span><span class="btn-ic">${icon('send')}</span></button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
    <div class="footer-grid">
      <div class="footer-about">
        ${logo('brand-light')}
        <p>${site.longName} is a registered, non-political, not-for-profit organisation in Nigeria, working to dismantle systemic barriers, challenge inequality and empower marginalised communities.</p>
        <div class="social">
          <a href="${site.social.facebook}" target="_blank" rel="noopener" aria-label="I4SAFE on Facebook">${icon('facebook')}</a>
          <a href="${site.social.linkedin}" target="_blank" rel="noopener" aria-label="I4SAFE on LinkedIn">${icon('linkedin')}</a>
          <a href="${site.whatsapp}" target="_blank" rel="noopener" aria-label="Chat with I4SAFE on WhatsApp">${icon('whatsapp')}</a>
        </div>
      </div>
      <div>
        <h3 class="f-title">Organisation</h3>
        <ul class="f-links">
          <li><a href="/about/">About us</a></li><li><a href="/team/">Our team</a></li><li><a href="/youth-chapter/">Youth Chapter</a></li><li><a href="/projects/">Projects &amp; news</a></li><li><a href="/gallery/">Gallery</a></li>
        </ul>
      </div>
      <div>
        <h3 class="f-title">Focus areas</h3>
        <ul class="f-links">${focusAreas.map((f) => `<li><a href="/focus-areas/${f.slug}/">${f.title}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h3 class="f-title">Get involved</h3>
        <ul class="f-links">
          <li><a href="/get-involved/#membership">Become a member</a></li><li><a href="/get-involved/#volunteer">Volunteer</a></li><li><a href="/get-involved/#partner">Partner with us</a></li><li><a href="/contact/?reason=donate">Donate</a></li><li><a href="/appointment/">Book an appointment</a></li>
        </ul>
      </div>
      <div class="f-contact">
        <h3 class="f-title">Reach us</h3>
        <ul>
          <li>${icon('phone')}<span>${site.phones.map((p) => `<a href="${tel(p)}">${p}</a>`).join('<br>')}</span></li>
          <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
          <li>${icon('pin')}<span>${site.offices[0].lines.join(', ')}</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>2026</span> ${site.longName}. All rights reserved.</p>
      <div class="fb-links"><a href="/privacy/">Privacy policy</a><a href="/contact/">Contact</a><button class="to-top" data-to-top aria-label="Back to top">${icon('arrowUp')}</button></div>
    </div>
  </div>
  <div class="footer-word" aria-hidden="true">I4SAFE</div>
</footer>`;
}

export function page({ path, title, description, body, ogImage, jsonld = [], bodyClass = '' }) {
  const full = path === '/' ? `${site.name} | ${site.longName}` : `${title} | ${site.name}`;
  const canonical = site.url + path;
  const og = ogImage ? site.url + photoUrl(ogImage) : site.url + '/assets/img/og-default.png';
  const org = {
    '@context': 'https://schema.org', '@type': 'NGO', name: site.longName, alternateName: site.name, url: site.url,
    logo: site.url + '/assets/img/logo.png', email: site.email, telephone: site.phones[0], foundingDate: String(site.founded),
    address: { '@type': 'PostalAddress', streetAddress: 'I4Safe Migration Hub, John Mackay Street, Oluode', addressLocality: 'Osogbo', addressRegion: 'Osun State', addressCountry: 'NG' },
    sameAs: Object.values(site.social),
  };
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description || site.description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0B5A4C">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description || site.description)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/favicon.png">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=__V__">
<script type="application/ld+json">${JSON.stringify([org, ...jsonld])}</script>
</head>
<body class="${bodyClass}">
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/site.js?v=__V__" defer></script>
</body>
</html>`;
}

/** Inner page introduction. Variants keep pages from feeling identical. */
export function pageHero({ eyebrowText, title, lead, crumbs = [], art = '', variant = 'tint', tint = 'mint', side = '' }) {
  const bc = crumbs.length
    ? `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${c.label}</li>` : `<li><a href="${c.href}">${c.label}</a></li>`)).join('')}</ol></nav>`
    : '';
  return `<section class="page-hero ph-${variant} bg-${tint}">
  <div class="wrap ph-grid ${side ? 'has-side' : ''}">
    <div class="ph-copy">
      ${bc}
      ${eyebrowText ? eyebrow(eyebrowText) : ''}
      <h1 class="ph-title reveal">${title}</h1>
      ${lead ? `<p class="ph-lead reveal">${lead}</p>` : ''}
    </div>
    ${side ? `<div class="ph-side reveal">${side}</div>` : ''}
  </div>
  ${art}
</section>`;
}
