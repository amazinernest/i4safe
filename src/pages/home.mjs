import { site, stats, focusAreas, projects, board, youthExco, collaborators, faqs, fmtDate, tel, pillars } from '../data.mjs';
import { page, photo, btn, eyebrow, esc } from '../layout.mjs';
import { icon } from '../icons.mjs';
import { squiggle, sparkle, routeArt, cradle, megaphoneArt, globeArt, bookArt, blob, dots, arrowDoodle } from '../art.mjs';

export const faqBlock = (items) => `<div class="faq-list">${items
  .map((f, i) => `<div class="faq-item">
    <h3><button class="faq-q" aria-expanded="${i === 0}" aria-controls="faq-${i}" id="faq-q-${i}"><span>${f.q}</span><span class="faq-ic">${icon('plus')}</span></button></h3>
    <div class="faq-a" id="faq-${i}" role="region" aria-labelledby="faq-q-${i}" ${i === 0 ? '' : 'hidden'}><div><p>${f.a}</p></div></div>
  </div>`).join('')}</div>`;

export const counter = (s) => `<span class="num" data-count="${s.value}" data-plain="${s.plain ? 1 : 0}">${s.plain ? s.value : s.value.toLocaleString('en-GB')}</span>${s.suffix ? `<span class="num-suffix">${s.suffix}</span>` : ''}`;

export function newsCard(p, size = '') {
  return `<article class="news-card ${size} reveal">
    <a href="/projects/${p.slug}/" class="nc-media">${photo(p.photo, { alt: p.title, sizes: size === 'lg' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' })}<span class="chip">${p.category}</span></a>
    <div class="nc-body">
      <time datetime="${p.date}">${icon('calendar')} ${fmtDate(p.date)}</time>
      <h3><a href="/projects/${p.slug}/">${p.title}</a></h3>
      ${size === 'lg' ? `<p>${p.excerpt}</p>` : ''}
      <span class="nc-more" aria-hidden="true">Read story ${icon('arrow')}</span>
    </div>
  </article>`;
}

export function home() {
  const hub = projects.find((p) => p.slug.includes('hub-project'));
  const reint = projects.find((p) => p.slug.includes('reintegration'));
  const cafe = projects.find((p) => p.slug.includes('digital-cafe'));
  const latest = [...projects].sort((a, b) => b.date.localeCompare(a.date));

  const hero = `<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <span class="badge hero-in" style="--d:0"><span class="badge-dot"></span>Registered non-profit · Osogbo, Nigeria</span>
      <h1 class="hero-title hero-title-in">Championing <span class="hl">safe migration${squiggle()}</span> and social justice for all.</h1>
      <p class="hero-lead hero-in" style="--d:2">We combat human trafficking, irregular migration and exploitation in Nigeria through survivor support, community education and policy reform, so that migration is a choice made safely, not a risk taken out of desperation.</p>
      <div class="hero-ctas hero-in" style="--d:3">
        ${btn('Explore our work', '/focus-areas/', { variant: 'primary' })}
        ${btn('Get involved', '/get-involved/', { variant: 'ghost', ic: 'heart' })}
      </div>
      <div class="hero-trust hero-in" style="--d:4">
        <div class="avatars">${board.slice(0, 4).map((b) => `<span>${photo(b.photo, { alt: '', sizes: '48px' })}</span>`).join('')}</div>
        <p><strong>Board, staff &amp; 5 international advisors</strong><br>working from Osogbo and Ibadan</p>
      </div>
    </div>
    <div class="hero-visual" aria-label="Photographs of I4SAFE programmes">
      ${blob('hero-blob', 'var(--c-sun)')}
      ${routeArt('hero-route')}
      <figure class="hv hv-a hero-in" style="--d:2">${photo('gallery-01', { alt: 'Trainees at a hands-on skills session at the I4Safe Migration Hub', eager: true, sizes: '(min-width: 1024px) 26vw, 60vw' })}</figure>
      <figure class="hv hv-b hero-in" style="--d:3">${photo('youth-chapter', { alt: 'Olayinka Boluwatife, President of the I4SAFE Youth Chapter', eager: true, sizes: '(min-width: 1024px) 18vw, 40vw', pos: '50% 28%' })}</figure>
      <figure class="hv hv-c hero-in" style="--d:4">${photo('reintegration-a', { alt: 'Graduation of returnees from the Reintegration Project in Osogbo', sizes: '(min-width: 1024px) 20vw, 45vw' })}</figure>
      <div class="float-card fc-stat hero-in floaty" style="--d:5">
        <span class="fc-ic bg-coral">${icon('heart')}</span>
        <div><strong>2,000+</strong><small>women &amp; children supported</small></div>
      </div>
      <div class="float-card fc-note hero-in floaty slow" style="--d:6">
        <span class="fc-ic bg-primary">${icon('graduation')}</span>
        <div><strong>25 returnees</strong><small>trained &amp; equipped · Oct 2025</small></div>
      </div>
      <div class="float-pill hero-in" style="--d:7">${sparkle()} Youth Chapter launched</div>
    </div>
  </div>
</section>`;

  const about = `<section class="section about-home">
  <div class="wrap split">
    <div class="about-visual reveal">
      ${dots('about-dots')}
      <figure class="ab-main">${photo('gallery-14', { alt: 'Staff at the entrance of the I4Safe Migration Hub', sizes: '(min-width: 1024px) 38vw, 90vw' })}</figure>
      <figure class="ab-sub">${photo('germany-workshop', { alt: 'Information session on safe migration routes to Germany, Ibadan', sizes: '(min-width: 1024px) 20vw, 45vw' })}</figure>
      <div class="ab-year"><span>Since</span><strong>2022</strong><small>Registered in Nigeria</small></div>
    </div>
    <div class="about-copy">
      ${eyebrow('Who we are')}
      <h2 class="h2 reveal">Fighting exploitation. Protecting rights. <em>Transforming lives.</em></h2>
      <p class="lead reveal">Founded in 2022, Initiatives for Safe Migration and Social Justice is a registered non-profit committed to a safer, more equitable Nigeria. We stand with survivors of trafficking and with communities affected by forced displacement, advocating for their rights and building pathways to sustainable futures.</p>
      <div class="mv-grid">
        <div class="mv-card bg-mint reveal"><span class="mv-ic">${icon('shield')}</span><h3>Our mission</h3><p>${site.mission}</p></div>
        <div class="mv-card bg-sun-soft reveal"><span class="mv-ic">${icon('globe')}</span><h3>Our vision</h3><p>${site.vision}</p></div>
      </div>
      <ul class="values reveal" aria-label="Core values">
        <li>${icon('check')} Dignity</li><li>${icon('check')} Safety</li><li>${icon('check')} Equity</li><li>${icon('check')} Inclusion</li>
      </ul>
      ${btn('Learn more about us', '/about/', { variant: 'dark' })}
    </div>
  </div>
</section>`;

  const focus = `<section class="section focus-home bg-cream" id="focus">
  <div class="wrap">
    <div class="sec-head center">
      ${eyebrow('Our focus areas')}
      <h2 class="h2 reveal">Five fronts, <span class="hl-under">one goal${squiggle('sq-coral')}</span></h2>
      <p class="lead reveal">A Nigeria where every person can pursue opportunity without sacrificing safety, dignity or fundamental rights.</p>
    </div>
    <div class="focus-grid">
      ${focusAreas
        .map((f, i) => `<a class="focus-card bg-${f.tint} reveal" style="--d:${i}" href="/focus-areas/${f.slug}/">
          <span class="fcard-ic">${icon(f.icon)}</span>
          <h3>${f.title}</h3>
          <p>${f.short}</p>
          <span class="fcard-more">Read more ${icon('arrowUpRight')}</span>
        </a>`)
        .join('')}
      <div class="focus-card focus-cta reveal" style="--d:5">
        ${cradle('fcta-art')}
        <h3>Need direct, confidential support?</h3>
        <p>Talk to our team in Osogbo, Ibadan or by phone.</p>
        ${btn('Book an appointment', '/appointment/', { variant: 'sun' })}
      </div>
    </div>
  </div>
</section>`;

  const progItem = (p, i, tag, extra) => `<article class="prog ${i % 2 ? 'flip' : ''}">
    <div class="prog-media reveal">
      <figure class="pm-main">${photo(p.photo, { alt: p.title, sizes: '(min-width: 1024px) 45vw, 100vw' })}</figure>
      ${extra || ''}
      <span class="prog-label">${icon('pin')} ${tag}</span>
    </div>
    <div class="prog-copy">
      <span class="prog-num" data-n="0${i + 1}" aria-hidden="true"></span>
      <span class="chip chip-line">${p.category}</span>
      <h3 class="h3 reveal">${p.short}</h3>
      <p class="reveal">${p.excerpt}</p>
      <dl class="prog-facts reveal">${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${btn(`Learn more<span class="sr-only"> about the ${p.short}</span>`, `/projects/${p.slug}/`, { variant: 'link' })}
    </div>
  </article>`;

  const programmes = `<section class="section programmes">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Programmes & projects')}<h2 class="h2 reveal">Work you can see on the ground</h2></div>
      <div><p class="lead reveal">From a migration think-tank in Osogbo to digital skills across seven states, our programmes turn research and advocacy into practical support.</p>${btn('All projects', '/projects/', { variant: 'ghost' })}</div>
    </div>
    <div class="prog-list">
      ${progItem(hub, 0, 'Osogbo, Osun State', `<div class="pm-float bg-lilac">${bookArt()}<span>Research · Policy · Advocacy</span></div>`)}
      ${progItem(reint, 1, 'Osogbo · Oct 2025', `<figure class="pm-sub">${photo('gallery-04', { alt: 'Returnees during the business development training', sizes: '(min-width: 1024px) 18vw, 40vw' })}</figure>`)}
      ${progItem(cafe, 2, '7 states', `<div class="pm-float bg-sun">${icon('lightbulb')}<span>Coding · AI · Design · Data</span></div>`)}
    </div>
  </div>
</section>`;

  const impact = `<section class="section impact bg-ink" id="impact">
  <div class="wrap impact-grid">
    <div class="impact-copy">
      ${eyebrow('Our impact', 'on-dark')}
      <h2 class="h2 reveal">Real people. <span class="text-sun">Real change.</span></h2>
      <p class="lead reveal">Every intervention follows the same sequence: promotion of better policy, awareness in communities, and direct provision for the people affected.</p>
      <ol class="pillars-mini">${pillars.map((p) => `<li class="reveal"><span>${p.n}</span><div><strong>${p.title}</strong><p>${p.text.split('.')[0]}.</p></div></li>`).join('')}</ol>
    </div>
    <div class="impact-visual">
      <div class="stat-grid">
        ${stats.map((s, i) => `<div class="stat-card s${i} reveal" style="--d:${i}">
          <div class="stat-num">${counter(s)}</div>
          <p>${s.label}</p><small>${s.note}</small>
        </div>`).join('')}
      </div>
      <figure class="impact-photo reveal">${photo('gallery-11', { alt: 'Participants at an I4SAFE safe migration session', sizes: '(min-width: 1024px) 30vw, 90vw' })}</figure>
    </div>
  </div>
</section>`;

  const youth = `<section class="section youth bg-sun-soft">
  <div class="wrap youth-grid">
    <div class="youth-copy">
      ${eyebrow('Youth4Safe Migration & Social Justice')}
      <h2 class="h2 reveal">Young voices shaping <span class="hl-box">safer futures</span></h2>
      <p class="lead reveal">Our Youth Chapter brings together young professionals and advocates who share a passion for social justice, human rights and community development, serving as youth ambassadors for safe migration and social inclusion.</p>
      <ul class="youth-roles">
        <li class="reveal"><span class="bg-coral">${icon('megaphone')}</span>Awareness campaigns</li>
        <li class="reveal"><span class="bg-primary">${icon('users')}</span>Community outreach</li>
        <li class="reveal"><span class="bg-lilac-strong">${icon('globe')}</span>Digital advocacy</li>
        <li class="reveal"><span class="bg-ink">${icon('scale')}</span>Policy dialogue</li>
      </ul>
      <div class="btn-row">${btn('Join the Youth Chapter', '/get-involved/?interest=youth#volunteer', { variant: 'dark' })}${btn('Meet the Youth Exco', '/youth-chapter/', { variant: 'link' })}</div>
    </div>
    <div class="youth-visual reveal">
      ${megaphoneArt('youth-art')}
      <figure class="yv-main">${photo('youth-chapter', { alt: 'Olayinka Boluwatife, Youth Chapter President, at the inauguration', sizes: '(min-width: 1024px) 34vw, 90vw', pos: '50% 30%' })}</figure>
      <div class="yv-stack">${youthExco.slice(1, 5).map((y) => `<figure>${photo(y.photo, { alt: y.name, sizes: '120px' })}</figure>`).join('')}</div>
      <div class="float-card yv-card floaty"><span class="fc-ic bg-sun">${icon('spark')}</span><div><strong>Inaugurated</strong><small>October 2025</small></div></div>
    </div>
  </div>
</section>`;

  const steps = [
    { n: '01', t: 'Become a member', d: 'Join a network working on safe migration and social justice, with training in migration governance, networking and research opportunities.', href: '/get-involved/#membership', art: cradle(), tint: 'mint', cta: 'Apply for membership' },
    { n: '02', t: 'Join as a volunteer', d: 'Support outreach on trafficking and irregular migration, community events and digital campaigns in your own community.', href: '/get-involved/#volunteer', art: megaphoneArt(), tint: 'peach', cta: 'Register to volunteer' },
    { n: '03', t: 'Partner with us', d: 'Work alongside us as government, civil society or international partners did on reintegration and safe migration workshops.', href: '/get-involved/#partner', art: globeArt(), tint: 'sky', cta: 'Start a partnership' },
  ];
  const involve = `<section class="section involve">
  <div class="wrap">
    <div class="sec-head center">
      ${eyebrow('How to get involved')}
      <h2 class="h2 reveal">Three ways to stand with us</h2>
    </div>
    <div class="steps">
      ${steps.map((s, i) => `<article class="step bg-${s.tint} reveal" style="--d:${i}">
        <span class="step-n">${s.n}</span>
        <div class="step-art">${s.art}</div>
        <h3>${s.t}</h3><p>${s.d}</p>
        ${btn(s.cta, s.href, { variant: 'dark', cls: 'btn-sm' })}
      </article>${i < 2 ? `<span class="step-arrow" aria-hidden="true">${arrowDoodle()}</span>` : ''}`).join('')}
    </div>
  </div>
</section>`;

  // Verified project stories (no invented testimonials).
  const stories = [
    { p: reint, quote: 'Each of the 25 returnees left the ten-day programme with business skills and their own start-up equipment, from electric sewing machines to make-up kits and clippers.', who: 'Reintegration Project', where: 'Osogbo, October 2025' },
    { p: projects.find((x) => x.slug.includes('germany')), quote: 'Participants heard directly from the Nigerian-German Centre and the Migrant Resource Centre about legal work and study routes, and about labour rights at home.', who: 'Safe Migration Workshop', where: 'Ibadan, August 2024' },
    { p: projects.find((x) => x.slug.includes('child-sexual')), quote: 'Teachers trained on child sexual abuse material now run sessions in their own schools, each with a handbook that keeps the curriculum consistent.', who: 'CSAM Awareness Project', where: 'April 2024' },
    { p: projects.find((x) => x.slug.includes('community-dialogue')), quote: 'Young people, community leaders, policymakers and civil society came together around one theme: Let’s Talk About Social Justice.', who: 'Annual Community Dialogue', where: 'October 2025' },
  ];
  const storiesSec = `<section class="section stories bg-lilac">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Stories from the field')}<h2 class="h2 reveal">What change looks like</h2></div>
      <div class="car-ctrls"><button class="car-btn" data-car-prev aria-label="Previous story">${icon('chevronLeft')}</button><button class="car-btn" data-car-next aria-label="Next story">${icon('chevronRight')}</button></div>
    </div>
    <div class="carousel" data-carousel aria-roledescription="carousel" aria-label="Project stories">
      <div class="car-track">
        ${stories.map((s, i) => `<article class="story" aria-roledescription="slide" aria-label="${i + 1} of ${stories.length}">
          <figure class="story-media">${photo(s.p.photo, { alt: s.p.title, sizes: '(min-width: 1024px) 22vw, 80vw' })}</figure>
          <div class="story-body">
            <span class="story-q">${icon('quote')}</span>
            <p>${s.quote}</p>
            <div class="story-meta"><strong>${s.who}</strong><span>${s.where}</span></div>
            <a class="story-link" href="/projects/${s.p.slug}/">Read the full story ${icon('arrow')}</a>
          </div>
        </article>`).join('')}
      </div>
    </div>
    <div class="car-dots" data-car-dots></div>
  </div>
</section>`;

  const news = `<section class="section news">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('News & events')}<h2 class="h2 reveal">Latest from I4SAFE</h2></div>
      <div>${btn('View all news', '/projects/', { variant: 'ghost' })}</div>
    </div>
    <div class="news-grid">
      ${newsCard(latest[0], 'lg')}
      <div class="news-side">${latest.slice(1, 4).map((p) => newsCard(p, 'row')).join('')}</div>
    </div>
  </div>
</section>`;

  const partners = `<section class="section-sm partners">
  <div class="wrap">
    <p class="partners-title">We have worked alongside</p>
  </div>
  <div class="marquee" aria-label="Collaborating organisations">
    <ul class="marquee-track">${[...collaborators, ...collaborators].map((c, i) => `<li ${i >= collaborators.length ? 'aria-hidden="true"' : ''}><span class="pm-mark">${icon('globe')}</span><span><strong>${c.name}</strong><small>${c.ref}</small></span></li>`).join('')}</ul>
  </div>
</section>`;

  const faq = `<section class="section faq bg-cream">
  <div class="wrap faq-grid">
    <div class="faq-intro">
      ${eyebrow('FAQ')}
      <h2 class="h2 reveal">Questions people ask us</h2>
      <p class="lead reveal">Can’t find what you need? Our team responds to every message.</p>
      <div class="faq-contact reveal">
        ${cradle('faq-art')}
        <a href="${tel(site.phones[0])}">${icon('phone')} ${site.phones[0]}</a>
        <a href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
      </div>
    </div>
    ${faqBlock(faqs.slice(0, 6))}
  </div>
</section>`;

  const cta = `<section class="section final-cta">
  <div class="wrap">
    <div class="cta-card">
      ${sparkle('cta-sp1')}${sparkle('cta-sp2')}${routeArt('cta-route')}
      <div class="cta-copy">
        <h2 class="h2">Together, we can make migration safer and society <span class="text-sun">fairer.</span></h2>
        <p>Volunteer, become a member, partner with us or support our work. Every action helps someone choose a safe path.</p>
        <div class="btn-row">${btn('Get involved', '/get-involved/', { variant: 'sun' })}${btn('Donate', '/contact/?reason=donate', { variant: 'outline-light', ic: 'heart' })}</div>
      </div>
      <div class="cta-photos">
        <figure class="cp1">${photo('youth-camp', { alt: 'I4SAFE Migration Youth Camp participants', sizes: '(min-width: 1024px) 18vw, 40vw' })}</figure>
        <figure class="cp2">${photo('csam-awareness', { alt: 'Teachers at the CSAM community awareness training', sizes: '(min-width: 1024px) 14vw, 30vw' })}</figure>
      </div>
    </div>
  </div>
</section>`;

  return page({
    path: '/',
    title: 'Home',
    description: 'I4SAFE (Initiatives for Safe Migration and Social Justice) combats human trafficking, irregular migration and exploitation in Nigeria through survivor support, community education and policy reform.',
    ogImage: 'reintegration-a',
    bodyClass: 'is-home',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.slice(0, 6).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }],
    body: hero + about + focus + programmes + impact + youth + involve + storiesSec + news + partners + faq + cta,
  });
}
