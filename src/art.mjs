// Original decorative SVG illustrations for I4SAFE. They use CSS custom
// properties so the palette stays in one place (site.css :root).

export const squiggle = (cls = '') => `<svg class="squiggle ${cls}" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 15c40-10 70-10 98-3s52 8 86-2 72-9 110 2" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`;

export const sparkle = (cls = '') => `<svg class="sparkle ${cls}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c1.6 10.4 9.6 18.4 20 20-10.4 1.6-18.4 9.6-20 20C18.4 29.6 10.4 21.6 0 20 10.4 18.4 18.4 10.4 20 0z" fill="currentColor"/></svg>`;

// Dashed migration route with origin and destination pins and a small plane.
export const routeArt = (cls = '') => `<svg class="route-art ${cls}" viewBox="0 0 260 150" aria-hidden="true">
  <path d="M18 128C60 128 60 60 110 62s64 54 104 30 26-66 30-78" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>
  <g transform="translate(18 128)"><circle r="9" fill="var(--c-coral)"/><circle r="3.5" fill="#fff"/></g>
  <g transform="translate(244 14)"><path d="M0 14S-10 4-10-3a10 10 0 0 1 20 0C10 4 0 14 0 14z" fill="var(--c-primary)"/><circle cy="-3" r="3.5" fill="#fff"/></g>
  <g transform="translate(150 82) rotate(-28)"><path d="M-12 0 12-1l-4-3H-2l-6-8h-4l3 8-5 1-3-3h-3l2 6-2 6h3l3-3 5 1-3 8h4l6-8H8l4-3z" fill="var(--c-ink)"/></g>
</svg>`;

// Two cradling hands around a figure: echoes the I4SAFE logo mark.
export const cradle = (cls = '') => `<svg class="cradle ${cls}" viewBox="0 0 200 200" aria-hidden="true">
  <circle cx="100" cy="100" r="96" fill="var(--c-mint)"/>
  <path d="M38 92c6 46 34 70 62 84 28-14 56-38 62-84-20 26-40 36-62 38-22-2-42-12-62-38z" fill="var(--c-primary)"/>
  <circle cx="100" cy="76" r="16" fill="var(--c-sun)"/>
  <path d="M74 120c4-20 14-28 26-28s22 8 26 28c-8 6-17 9-26 9s-18-3-26-9z" fill="var(--c-coral)"/>
  <circle cx="58" cy="50" r="6" fill="var(--c-lilac)"/><circle cx="150" cy="40" r="4" fill="var(--c-coral)"/>
</svg>`;

// Megaphone with speech bubbles for youth advocacy.
export const megaphoneArt = (cls = '') => `<svg class="mega-art ${cls}" viewBox="0 0 220 180" aria-hidden="true">
  <rect x="120" y="14" width="86" height="44" rx="22" fill="var(--c-sun)"/>
  <path d="M138 58l-6 14 20-14z" fill="var(--c-sun)"/>
  <circle cx="146" cy="36" r="5" fill="var(--c-ink)"/><circle cx="163" cy="36" r="5" fill="var(--c-ink)"/><circle cx="180" cy="36" r="5" fill="var(--c-ink)"/>
  <path d="M30 96l90-44v104L30 116z" fill="var(--c-coral)"/>
  <rect x="12" y="92" width="22" height="28" rx="6" fill="var(--c-ink)"/>
  <path d="M46 118l10 40h18l-8-34z" fill="var(--c-ink)"/>
  <ellipse cx="122" cy="104" rx="10" ry="52" fill="var(--c-primary)"/>
  <path d="M150 92h40M150 110h54M150 128h34" stroke="var(--c-primary)" stroke-width="7" stroke-linecap="round"/>
</svg>`;

// Globe with interlinked hands for partnerships.
export const globeArt = (cls = '') => `<svg class="globe-art ${cls}" viewBox="0 0 200 200" aria-hidden="true">
  <circle cx="100" cy="100" r="78" fill="var(--c-sky)"/>
  <path d="M100 22a78 78 0 0 0 0 156M100 22a78 78 0 0 1 0 156M22 100h156M34 62h132M34 138h132" fill="none" stroke="var(--c-primary)" stroke-width="3" opacity=".45"/>
  <path d="M58 56c14 6 18 20 10 30s4 22 18 20 18 14 10 24M132 40c-6 14 4 22 16 22s16 14 8 24" fill="none" stroke="var(--c-primary)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="160" cy="44" r="16" fill="var(--c-sun)"/><circle cx="38" cy="156" r="10" fill="var(--c-coral)"/>
</svg>`;

// Open book with sprouting leaf for awareness and education.
export const bookArt = (cls = '') => `<svg class="book-art ${cls}" viewBox="0 0 200 170" aria-hidden="true">
  <path d="M100 52c-22-14-52-18-80-12v104c28-6 58-2 80 12z" fill="var(--c-peach)" stroke="var(--c-ink)" stroke-width="4" stroke-linejoin="round"/>
  <path d="M100 52c22-14 52-18 80-12v104c-28-6-58-2-80 12z" fill="#fff" stroke="var(--c-ink)" stroke-width="4" stroke-linejoin="round"/>
  <path d="M100 52v104" stroke="var(--c-ink)" stroke-width="4"/>
  <path d="M100 50c0-20 10-34 30-40-2 22-12 34-30 40zM100 50c-2-14-12-24-26-26 2 16 12 24 26 26z" fill="var(--c-primary)"/>
  <path d="M120 74h40M120 92h44M120 110h30" stroke="var(--c-primary)" stroke-width="5" stroke-linecap="round"/>
</svg>`;

// Soft organic blob used behind image clusters.
export const blob = (cls = '', fill = 'var(--c-sun)') => `<svg class="blob ${cls}" viewBox="0 0 200 200" aria-hidden="true"><path fill="${fill}" d="M45.6-58.2C58.4-46.1 67-30.1 71.3-12.6 75.7 4.8 75.8 23.7 67 37.4 58.2 51.2 40.5 59.8 22.4 64.9 4.4 70-14 71.7-30.3 65.4-46.6 59.1-60.9 44.8-68.6 27.6-76.4 10.4-77.6-9.8-70.4-26.2-63.2-42.7-47.6-55.4-31.1-66.5-14.7-77.6 2.6-87.1 17.6-83.7 32.6-80.3 32.8-70.3 45.6-58.2Z" transform="translate(100 100)"/></svg>`;

export const dots = (cls = '') => `<svg class="dots ${cls}" viewBox="0 0 90 60" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i % 6) * 15 + 7}" cy="${Math.floor(i / 6) * 15 + 7}" r="3" fill="currentColor"/>`).join('')}</svg>`;

export const arrowDoodle = (cls = '') => `<svg class="arrow-doodle ${cls}" viewBox="0 0 120 70" aria-hidden="true"><path d="M6 10c20 40 56 54 96 42" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M88 40l16 12-18 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
