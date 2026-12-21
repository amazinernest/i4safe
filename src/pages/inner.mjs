import { site, tel, focusAreas, projects, board, advisors, staff, youthExco, pillars, stats, collaborators, faqs, gallery, fmtDate } from '../data.mjs';
import { page, pageHero, photo, btn, eyebrow, esc, photoUrl } from '../layout.mjs';
import { icon } from '../icons.mjs';
import { squiggle, sparkle, routeArt, cradle, megaphoneArt, globeArt, bookArt, blob, dots } from '../art.mjs';
import { faqBlock, counter, newsCard } from './home.mjs';

/* ---------- shared pieces ---------- */
const person = (p, extra = '') => `<article class="person reveal ${extra}">
  <figure class="person-photo">${photo(p.photo, { alt: `Portrait of ${p.name}`, sizes: '(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw', pos: '50% 22%' })}</figure>
  <h3>${p.name}</h3><p>${p.role}</p>
</article>`;

const field = ({ name, label, type = 'text', req = false, full = false, ph = '', options, auto = '', rows, extra = '' }) => {
  const id = `f-${name}-${Math.random().toString(36).slice(2, 6)}`;
  const r = req ? ' required aria-required="true"' : '';
  let ctl;
  if (options) ctl = `<select id="${id}" name="${name}"${r}>${options.map((o) => (Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option value="${o}">${o}</option>`)).join('')}</select>`;
  else if (type === 'textarea') ctl = `<textarea id="${id}" name="${name}" rows="${rows || 5}" placeholder="${ph}"${r} minlength="${req ? 10 : 0}"></textarea>`;
  else ctl = `<input id="${id}" name="${name}" type="${type}" placeholder="${ph}"${auto ? ` autocomplete="${auto}"` : ''}${r} ${extra}>`;
  return `<div class="field ${full ? 'full' : ''}"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>${ctl}<span class="err" aria-live="polite"></span></div>`;
};
const formShell = (type, fields, submit, successTitle, successText) => `<form data-form="${type}" novalidate>
  <div class="form-grid">${fields}</div>
  <input type="text" name="company" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="form-foot">
    <small>Fields marked * are required. We use your details only to respond to you. See our <a href="/privacy/">privacy policy</a>.</small>
    <button class="btn btn-primary" type="submit"><span>${submit}</span><span class="btn-ic">${icon('send')}</span></button>
  </div>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>
<div class="form-success" hidden tabindex="-1"><span class="tick">${icon('check')}</span><h3>${successTitle}</h3><p>${successText}</p></div>`;

const focusOptions = [['', 'Select a focus area'], ...focusAreas.map((f) => [f.slug, f.title]), ['other', 'Something else']];

const bandCta = (title, a, b, tint = 'sun') => `<section class="section" style="padding-top:0"><div class="wrap"><div class="band-cta bg-${tint} reveal"><h2>${title}</h2><div class="btn-row">${a}${b || ''}</div></div></div></section>`;

/* ---------- ABOUT ---------- */
export function about() {
  const side = `<div class="ph-collage">
    <figure class="c1">${photo('hub-project', { alt: 'The I4Safe Migration Hub, Osogbo', eager: true, sizes: '(min-width: 960px) 30vw, 70vw' })}</figure>
    <figure class="c2">${photo('community-dialogue', { alt: 'Annual Community Dialogue participants', sizes: '(min-width: 960px) 24vw, 50vw' })}</figure>
    <div class="float-card floaty"><span class="fc-ic bg-sun">${icon('calendar')}</span><div><strong>Since 2022</strong><small>Registered non-profit</small></div></div>
  </div>`;
  const body = pageHero({
    eyebrowText: 'About I4SAFE', crumbs: [{ label: 'About' }], tint: 'mint', side,
    title: 'Fighting exploitation. Protecting rights. <em>Transforming lives.</em>',
    lead: 'Founded in 2022, Initiatives for Safe Migration and Social Justice is a registered, non-political, not-for-profit organisation committed to a safer, more equitable Nigeria.',
  }) + `
<section class="section">
  <div class="wrap story-split">
    <div>
      ${eyebrow('Who we are')}
      <p class="about-big reveal">We believe every person deserves to pursue opportunity <mark>without sacrificing safety, dignity or fundamental human rights.</mark></p>
    </div>
    <div class="prose reveal">
      <p>We combat human trafficking, irregular migration, smuggling and exploitation through a comprehensive approach that combines direct survivor support, community education, policy advocacy and systemic reform.</p>
      <p>From survivors of trafficking to communities affected by forced displacement, we stand with Nigeria’s most vulnerable, advocating for their rights, supporting their recovery and building pathways to sustainable futures.</p>
      <p>Our SouthWest Regional Office is the I4Safe Migration Hub in Osogbo, Osun State. We also have an office in Ibadan, Oyo State, and a coordinator for the Northern Region.</p>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0" id="mission">
  <div class="wrap mv-big">
    <div class="mv-panel bg-mint reveal">${cradle()}<span class="eyebrow lbl">${sparkle()}Our mission</span><h2>${site.mission}</h2></div>
    <div class="mv-panel bg-sun-soft reveal" style="--d:1">${globeArt()}<span class="eyebrow lbl">${sparkle()}Our vision</span><h2>${site.vision}</h2></div>
  </div>
  <div class="wrap"><div class="value-chips reveal" aria-label="Core values">${['Dignity', 'Safety', 'Equity', 'Inclusion', 'Accountability'].map((v) => `<span>${icon('check')} ${v}</span>`).join('')}</div></div>
</section>
<section class="section bg-cream">
  <div class="wrap">
    <div class="sec-head">${eyebrow('How we work')}<h2 class="h2 reveal">Three pillars behind every intervention</h2><p class="lead reveal" style="margin-top:1rem">Alongside our direct work against trafficking, migration risk and exploitation, we give equal weight to promotion, awareness and provision.</p></div>
    <div class="pillar-row">${pillars.map((p, i) => `<div class="pillar reveal" style="--d:${i}"><span class="n">${p.n}</span><h3>${p.title}</h3><p>${p.text}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section impact bg-ink">
  <div class="wrap">
    <div class="sec-head">${eyebrow('In numbers', 'on-dark')}<h2 class="h2 reveal">Real people. <span class="text-sun">Real change.</span></h2></div>
    <div class="impact-visual" style="grid-template-columns:repeat(4,1fr)">${stats.map((s, i) => `<div class="stat-card s${i} reveal" style="--d:${i}"><div class="stat-num">${counter(s)}</div><p>${s.label}</p><small>${s.note}</small></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="team-band"><div>${eyebrow('Governing board')}<h2 class="h2 reveal">Guided by experienced leaders</h2></div>${btn('Meet the full team', '/team/', { variant: 'ghost' })}</div>
    <div class="team-grid">${board.map((p, i) => person(p, i === 0 ? 'lead-person' : '')).join('')}</div>
  </div>
</section>
${bandCta('Want to stand with us? There is a place for you.', btn('Get involved', '/get-involved/', { variant: 'dark' }), btn('Contact us', '/contact/', { variant: 'ghost' }))}`;
  return page({ path: '/about/', title: 'About Us', description: 'Who we are, our mission, vision, values and the three pillars behind every I4SAFE intervention.', body, ogImage: 'hub-project' });
}

/* ---------- TEAM ---------- */
export function team() {
  const body = pageHero({
    eyebrowText: 'Our team', crumbs: [{ label: 'About', href: '/about/' }, { label: 'Our Team' }], tint: 'cream', variant: 'center',
    title: `The people behind <span class="hl-under">the work${squiggle()}</span>`,
    lead: 'A governing board, international advisors and a dedicated team on the ground across the South West and the North.',
    art: `${blob('ph-art', 'var(--c-mint)').replace('class="blob ph-art"', 'class="blob ph-art" style="width:320px;left:-80px;top:20%"')}${sparkle('ph-art').replace('class="sparkle ph-art"', 'class="sparkle ph-art" style="width:34px;right:12%;top:40%;color:var(--c-coral)"')}`,
  }) + `
<section class="section">
  <div class="wrap">
    <div class="team-band"><div>${eyebrow('Governing board')}<h2 class="h2 reveal">Guided by experienced leaders</h2></div><span class="team-count">${board.length} members</span></div>
    <div class="team-grid">${board.map((p, i) => person(p, i === 0 ? 'lead-person' : '')).join('')}</div>
  </div>
</section>
<section class="section bg-sky">
  <div class="wrap">
    <div class="team-band"><div>${eyebrow('Advisors')}<h2 class="h2 reveal">International advisors</h2></div><span class="team-count">${advisors.length} advisors</span></div>
    <div class="team-grid five">${advisors.map((p) => person(p)).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="team-band"><div>${eyebrow('On the ground')}<h2 class="h2 reveal">The team in the field</h2></div><span class="team-count">${staff.length} staff</span></div>
    <div class="team-grid three">${staff.map((p) => person(p)).join('')}</div>
  </div>
</section>
${bandCta('Want to work alongside this team?', btn('Volunteer with us', '/get-involved/#volunteer', { variant: 'dark' }), btn('Book an appointment', '/appointment/', { variant: 'ghost' }), 'mint')}`;
  return page({ path: '/team/', title: 'Our Team', description: 'Meet the I4SAFE governing board, international advisors and field team.', body, ogImage: 'team-olawuyi' });
}

/* ---------- YOUTH ---------- */
export function youth() {
  const side = `<div class="ph-collage">
    <figure class="c1">${photo('youth-chapter', { alt: 'I4SAFE Youth Chapter inauguration', eager: true, sizes: '(min-width: 960px) 30vw, 70vw' })}</figure>
    <figure class="c2" style="background:var(--c-sun);display:grid;place-items:center;padding:1rem">${megaphoneArt()}</figure>
  </div>`;
  const body = pageHero({
    eyebrowText: 'Youth4Safe Migration & Social Justice', crumbs: [{ label: 'About', href: '/about/' }, { label: 'Youth Chapter' }], tint: 'sun-soft', side,
    title: 'Young voices for <span class="hl-box">safe migration</span>',
    lead: 'The Youth Chapter engages, empowers and amplifies the voices of young people in migration and social justice advocacy.',
  }) + `
<section class="section">
  <div class="wrap story-split">
    <div>${eyebrow('About the chapter')}<h2 class="h2 reveal">Young advocates shaping the strategy</h2></div>
    <div class="prose reveal">
      <p>I4SAFE officially inaugurated its Youth Chapter in October 2025 to ensure young people are actively involved in shaping the strategies and interventions that address human trafficking, irregular migration and the exploitation of women and children.</p>
      <p>Members are young professionals and advocates from diverse fields who share a passion for social justice, human rights and community development. They serve as youth ambassadors for safe migration and social inclusion.</p>
    </div>
  </div>
  <div class="wrap"><ul class="youth-roles" style="grid-template-columns:repeat(4,1fr);margin-top:3rem">
    <li class="reveal"><span class="bg-coral">${icon('megaphone')}</span>Awareness campaigns</li>
    <li class="reveal"><span class="bg-primary">${icon('users')}</span>Community outreach</li>
    <li class="reveal"><span class="bg-lilac-strong">${icon('globe')}</span>Digital advocacy</li>
    <li class="reveal"><span class="bg-ink">${icon('scale')}</span>Policy dialogue</li>
  </ul></div>
</section>
<section class="section bg-cream">
  <div class="wrap">
    <div class="team-band"><div>${eyebrow('Youth executives')}<h2 class="h2 reveal">The Youth Exco</h2></div><span class="team-count">${youthExco.length} executives</span></div>
    <div class="team-grid five">${youthExco.map((p, i) => person(p, i === 0 ? 'lead-person yp' : '')).join('')}</div>
  </div>
</section>
${bandCta('Join the movement as a young advocate', btn('Join the Youth Chapter', '/get-involved/?interest=youth#volunteer', { variant: 'dark' }), btn('See our projects', '/projects/', { variant: 'ghost' }))}`;
  return page({ path: '/youth-chapter/', title: 'Youth Chapter', description: 'Youth4Safe Migration and Social Justice: the I4SAFE youth wing and its executives.', body: body.replace('lead-person yp', 'yp'), ogImage: 'youth-chapter' });
}

/* ---------- FOCUS AREAS ---------- */
export function focusIndex() {
  const body = pageHero({
    eyebrowText: 'Focus areas', crumbs: [{ label: 'Focus Areas' }], tint: 'mint',
    title: 'Combating trafficking and exploitation in Nigeria',
    lead: 'We promote social justice and an egalitarian society, with emphasis on curbing trafficking, irregular migration, smuggling and exploitation, protecting migrants’ rights and supporting survivors.',
    art: `<div class="ph-art" style="right:4%;bottom:10%;width:min(320px,30vw)">${routeArt()}</div>`,
  }) + `
<section class="section">
  <div class="wrap fa-index">
    ${focusAreas.map((f, i) => `<a class="fa-row bg-${f.tint} reveal" href="/focus-areas/${f.slug}/">
      <figure class="fa-photo">${photo(f.photo, { alt: '', sizes: '180px' })}</figure>
      <div><span class="num">0${i + 1} · ${icon(f.icon)}</span><h2>${f.title}</h2></div>
      <p>${f.short}</p>
      <span class="fa-go">${icon('arrowUpRight')}</span>
    </a>`).join('')}
  </div>
</section>
${bandCta('Need direct, confidential support?', btn('Book an appointment', '/appointment/', { variant: 'dark' }), btn(site.phones[0], tel(site.phones[0]), { variant: 'ghost', ic: 'phone' }))}`;
  return page({ path: '/focus-areas/', title: 'Focus Areas', description: 'Human trafficking, irregular migration, exploitation, forced displacement and social justice advocacy: the five fronts of I4SAFE’s work.', body });
}

export function focusDetail(f) {
  const rel = projects.filter((p) => p.focus.includes(f.slug)).slice(0, 3);
  const body = pageHero({
    eyebrowText: 'Focus area', crumbs: [{ label: 'Focus Areas', href: '/focus-areas/' }, { label: f.title }], tint: f.tint,
    title: f.title, lead: f.short,
    art: `<div class="ph-art" style="right:5%;top:50%;translate:0 -30%;width:min(220px,26vw);opacity:.9"><div style="display:grid;place-items:center;aspect-ratio:1;border-radius:50%;background:#fff;color:var(--c-primary)">${icon(f.icon).replace('class="ic "', 'class="ic" style="width:45%;height:45%;stroke-width:1.3"')}</div></div>`,
  }) + `
<section class="section">
  <div class="wrap detail-grid">
    <div>
      <figure class="detail-media reveal">${photo(f.photo, { alt: `${f.title}: I4SAFE programme photograph`, sizes: '(min-width: 960px) 60vw, 100vw' })}</figure>
      <div class="prose">
        ${f.body.map((p) => `<p>${p}</p>`).join('')}
        <h2>How we respond</h2>
      </div>
      <ul class="action-list">${f.actions.map((a) => `<li class="reveal"><span class="ai">${icon('check')}</span>${a}</li>`).join('')}</ul>
    </div>
    <aside class="aside-stack">
      <div class="aside-card bg-ink">
        <h3>Talk to our team</h3>
        <ul>
          ${site.phones.map((p) => `<li><a href="${tel(p)}">${icon('phone')} ${p}</a></li>`).join('')}
          <li><a href="mailto:${site.email}">${icon('mail')} ${site.email}</a></li>
          <li><a href="${site.whatsapp}" target="_blank" rel="noopener">${icon('whatsapp')} Chat on WhatsApp</a></li>
        </ul>
        ${btn('Book an appointment', `/appointment/?focus=${f.slug}`, { variant: 'sun', cls: 'btn-sm' })}
      </div>
      <div class="aside-card bg-cream aside-links">
        <h3>Other focus areas</h3>
        ${focusAreas.filter((x) => x.slug !== f.slug).map((x) => `<a href="/focus-areas/${x.slug}/">${x.title} ${icon('arrow')}</a>`).join('')}
      </div>
    </aside>
  </div>
</section>
${rel.length ? `<section class="section bg-cream"><div class="wrap"><div class="team-band"><div>${eyebrow('Related work')}<h2 class="h2 reveal">Projects in this area</h2></div>${btn('All projects', '/projects/', { variant: 'ghost' })}</div><div class="related">${rel.map((p) => newsCard(p)).join('')}</div></div></section>` : ''}`;
  return page({ path: `/focus-areas/${f.slug}/`, title: f.title, description: f.short, body, ogImage: f.photo });
}

/* ---------- PROJECTS ---------- */
export function projectsIndex() {
  const sorted = [...projects].sort((a, b) => b.date.localeCompare(a.date));
  const body = pageHero({
    eyebrowText: 'Projects & news', crumbs: [{ label: 'Projects' }], tint: 'lilac',
    title: 'Latest updates from the field',
    lead: 'Programmes, workshops, community events and news from I4SAFE, one project at a time.',
    art: `<div class="ph-art" style="right:6%;bottom:12%;width:min(260px,26vw)">${bookArt()}</div>`,
  }) + `
<section class="section">
  <div class="wrap">
    <div class="filter-bar" data-filter role="group" aria-label="Filter projects by focus area">
      <button type="button" data-f="all" aria-pressed="true">All</button>
      ${focusAreas.map((f) => `<button type="button" data-f="${f.slug}" aria-pressed="false">${f.title}</button>`).join('')}
    </div>
    <h2 class="sr-only">All projects and news</h2>
    <p class="sr-only" aria-live="polite" data-filter-count></p>
    <div class="proj-grid">
      ${sorted.map((p, i) => newsCard(p, i === 0 ? 'lg' : '').replace('<article class="news-card', `<article data-cat="${p.focus.join(' ')}" class="news-card`)).join('')}
    </div>
  </div>
</section>
${bandCta('Have a project idea worth partnering on?', btn('Partner with us', '/get-involved/#partner', { variant: 'dark' }), btn('Book an appointment', '/appointment/', { variant: 'ghost' }), 'mint')}`;
  return page({ path: '/projects/', title: 'Projects & News', description: 'I4SAFE programmes, workshops and news: Migration Hub, reintegration, Youth Digital Café, youth camp and more.', body });
}

export function projectDetail(p, i, list) {
  const prev = list[i + 1], next = list[i - 1];
  const url = site.url + `/projects/${p.slug}/`;
  const rel = projects.filter((x) => x.slug !== p.slug && x.focus.some((f) => p.focus.includes(f))).slice(0, 3);
  const paras = p.body.map((t, j) => `<p>${t}</p>${j === 1 && p.photo2 ? `<figure class="article-inline-img">${photo(p.photo2, { alt: `${p.short}: additional photograph`, sizes: '(min-width: 960px) 55vw, 100vw' })}</figure>` : ''}`).join('');
  const body = `<section class="article-hero bg-cream" style="border-radius:0 0 clamp(28px,5vw,64px) clamp(28px,5vw,64px);padding-bottom:clamp(2.5rem,2rem+3vw,4.5rem)">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/projects/">Projects</a></li><li aria-current="page">${p.short}</li></ol></nav>
    <div class="article-head">
      <div class="article-meta"><span class="chip">${p.category}</span><time datetime="${p.date}">${icon('calendar')} ${fmtDate(p.date)}</time></div>
      <h1 class="article-title reveal">${p.title}</h1>
    </div>
    <figure class="article-cover reveal">${photo(p.photo, { alt: p.title, eager: true, sizes: '(min-width: 1300px) 1240px, 100vw' })}</figure>
  </div>
</section>
<section class="section">
  <div class="wrap detail-grid">
    <article class="prose">${paras}
      <div class="prev-next">
        ${prev ? `<a href="/projects/${prev.slug}/"><small>← Previous</small><strong>${prev.short}</strong></a>` : '<span></span>'}
        ${next ? `<a class="next" href="/projects/${next.slug}/"><small>Next →</small><strong>${next.short}</strong></a>` : '<span></span>'}
      </div>
    </article>
    <aside class="aside-stack">
      <div class="aside-card bg-mint">
        <h3>At a glance</h3>
        <dl class="fact-cards">${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      </div>
      <div class="aside-card bg-cream">
        <h3>Share this story</h3>
        <div class="share">
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on Facebook">${icon('facebook')}</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${icon('linkedin')}</a>
          <a href="https://wa.me/?text=${encodeURIComponent(p.title + ' ' + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${icon('whatsapp')}</a>
          <button type="button" data-copy aria-label="Copy link">${icon('route')}</button>
        </div>
      </div>
      <div class="aside-card bg-cream aside-links">
        <h3>Focus areas</h3>
        ${p.focus.map((s) => focusAreas.find((f) => f.slug === s)).map((f) => `<a href="/focus-areas/${f.slug}/">${f.title} ${icon('arrow')}</a>`).join('')}
      </div>
    </aside>
  </div>
</section>
${rel.length ? `<section class="section bg-cream"><div class="wrap"><div class="team-band"><div>${eyebrow('Keep reading')}<h2 class="h2 reveal">Related projects</h2></div>${btn('All projects', '/projects/', { variant: 'ghost' })}</div><div class="related">${rel.map((x) => newsCard(x)).join('')}</div></div></section>` : ''}`;
  const jsonld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, datePublished: p.date, image: site.url + photoUrl(p.photo), author: { '@type': 'Organization', name: site.longName }, publisher: { '@type': 'Organization', name: site.longName, logo: { '@type': 'ImageObject', url: site.url + '/assets/img/logo.png' } }, mainEntityOfPage: url }];
  return page({ path: `/projects/${p.slug}/`, title: p.short, description: p.excerpt, body, ogImage: p.photo, jsonld });
}

/* ---------- GALLERY ---------- */
export function galleryPage() {
  const body = pageHero({
    eyebrowText: 'Gallery', crumbs: [{ label: 'Gallery' }], tint: 'peach', variant: 'center',
    title: 'Moments from our work',
    lead: 'Photographs from I4SAFE programmes, outreach and community engagement. Select any image to view it larger.',
  }) + `
<section class="section">
  <div class="wrap">
    <div class="masonry">
      ${gallery.map((g, i) => `<a class="g-item reveal" href="${photoUrl(g)}" data-lb data-alt="I4SAFE activity photograph ${i + 1}" aria-label="Open photograph ${i + 1} of ${gallery.length}">${photo(g, { alt: `I4SAFE activity photograph ${i + 1}`, sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' })}<span class="g-zoom" aria-hidden="true">${icon('plus')}</span></a>`).join('')}
    </div>
  </div>
</section>
<div class="lightbox" data-lightbox hidden role="dialog" aria-modal="true" aria-label="Photo viewer">
  <button class="lb-btn lb-close" aria-label="Close viewer">${icon('close')}</button>
  <button class="lb-btn lb-prev" aria-label="Previous photo">${icon('chevronLeft')}</button>
  <figure><img src="" alt=""><figcaption></figcaption></figure>
  <button class="lb-btn lb-next" aria-label="Next photo">${icon('chevronRight')}</button>
</div>
${bandCta('Want to be part of the next photo?', btn('Get involved', '/get-involved/', { variant: 'dark' }), '', 'mint')}`;
  return page({ path: '/gallery/', title: 'Gallery', description: 'Photographs from I4SAFE programmes, outreach and community engagement.', body, ogImage: gallery[0] });
}

/* ---------- GET INVOLVED ---------- */
export function getInvolved() {
  const contactFields = field({ name: 'name', label: 'Full name', req: true, auto: 'name' }) + field({ name: 'email', label: 'Email address', type: 'email', req: true, auto: 'email' }) + field({ name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel', ph: '+234…' });
  const body = pageHero({
    eyebrowText: 'Get involved', crumbs: [{ label: 'Get Involved' }], tint: 'sun-soft',
    title: `Stand with us for <span class="hl">safer journeys${squiggle()}</span>`,
    lead: 'Become a member, volunteer in your community or partner with us. Every action helps someone choose a safe path.',
  }) + `
<section class="section-sm" style="padding-top:clamp(3rem,2rem+3vw,5rem)">
  <div class="wrap gi-tabs">
    <a class="gi-card bg-mint reveal" href="#membership">${cradle()}<h2>Become a member</h2><p>Professional development, migration governance training, networking and research.</p><span class="fcard-more">Apply ${icon('arrow')}</span></a>
    <a class="gi-card bg-peach reveal" style="--d:1" href="#volunteer">${megaphoneArt()}<h2>Volunteer</h2><p>Outreach on trafficking and irregular migration, events and digital campaigns.</p><span class="fcard-more">Register ${icon('arrow')}</span></a>
    <a class="gi-card bg-sky reveal" style="--d:2" href="#partner">${globeArt()}<h2>Partner with us</h2><p>Collaborate on reintegration, safe-migration information and research.</p><span class="fcard-more">Enquire ${icon('arrow')}</span></a>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="gi-section" id="membership">
      <div>
        ${eyebrow('Membership')}
        <h2 class="h2 reveal">Join a network for safe migration</h2>
        <p class="lead reveal" style="margin-top:1rem">Members gain access to a network working on safe migration, the protection of vulnerable populations and social justice.</p>
        <ul class="benefits">${['Professional development', 'Migration governance training', 'Networking with practitioners', 'Research opportunities', 'Volunteer service and community engagement'].map((b) => `<li class="reveal">${icon('check')} ${b}</li>`).join('')}</ul>
        <p class="note">Eligible applicants are invited to a membership orientation before membership is confirmed. You can also apply by email at <a href="mailto:${site.volunteerEmail}">${site.volunteerEmail}</a>.</p>
      </div>
      <div class="form-card reveal">
        <h3>Membership application</h3><p>Tell us a little about yourself and we will be in touch about orientation.</p>
        ${formShell('membership', contactFields + field({ name: 'location', label: 'State / city', req: true, auto: 'address-level1' }) + field({ name: 'occupation', label: 'Occupation or field', req: true }) + field({ name: 'message', label: 'Why do you want to join?', type: 'textarea', req: true, full: true }), 'Submit application', 'Application received', 'Thank you. Our team will review your application and contact you about the next membership orientation.')}
      </div>
    </div>

    <div class="gi-section" id="volunteer">
      <div>
        ${eyebrow('Volunteer')}
        <h2 class="h2 reveal">Lend your time and voice</h2>
        <p class="lead reveal" style="margin-top:1rem">Volunteers support outreach on trafficking and irregular migration, community dialogues, youth camps and digital advocacy. Young people can join the Youth Chapter.</p>
        <figure class="gi-photo reveal">${photo('youth-camp', { alt: 'Volunteers and participants at the I4SAFE Migration Youth Camp', sizes: '(min-width: 960px) 40vw, 100vw' })}</figure>
      </div>
      <div class="form-card reveal">
        <h3>Volunteer registration</h3><p>Choose how you would like to help.</p>
        ${formShell('volunteer', contactFields + field({ name: 'location', label: 'State / city', req: true }) + field({ name: 'interest', label: 'I am interested in', req: true, full: true, options: [['', 'Select an option'], ['outreach', 'Community outreach & awareness'], ['youth', 'Youth Chapter (Youth4Safe)'], ['digital', 'Digital advocacy & communications'], ['research', 'Research & policy'], ['events', 'Events & logistics']] }) + field({ name: 'availability', label: 'Availability', options: [['', 'Select availability'], 'Weekdays', 'Weekends', 'Remote / online', 'Flexible'] }) + field({ name: 'skills', label: 'Skills or experience' }) + field({ name: 'message', label: 'Anything else we should know?', type: 'textarea', full: true }), 'Register as volunteer', 'Thank you for volunteering', 'We have received your registration. A member of our team will contact you about upcoming activities.')}
      </div>
    </div>

    <div class="gi-section" id="partner">
      <div>
        ${eyebrow('Partnerships')}
        <h2 class="h2 reveal">Work with us</h2>
        <p class="lead reveal" style="margin-top:1rem">We have collaborated with government, international and civil society organisations on reintegration training and safe migration information.</p>
        <ul class="benefits">${collaborators.map((c) => `<li class="reveal">${icon('handshake')} <span>${c.name}<br><small class="note">${c.ref}</small></span></li>`).join('')}</ul>
      </div>
      <div class="form-card reveal">
        <h3>Partnership enquiry</h3><p>Tell us about your organisation and what you have in mind.</p>
        ${formShell('partnership', field({ name: 'name', label: 'Your name', req: true, auto: 'name' }) + field({ name: 'organisation', label: 'Organisation', req: true, auto: 'organization' }) + field({ name: 'email', label: 'Email address', type: 'email', req: true, auto: 'email' }) + field({ name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel' }) + field({ name: 'focus', label: 'Area of interest', full: true, options: focusOptions }) + field({ name: 'message', label: 'Your proposal', type: 'textarea', req: true, full: true }), 'Send enquiry', 'Enquiry sent', 'Thank you. Our team will respond to your partnership enquiry.')}
      </div>
    </div>
  </div>
</section>
<section class="section bg-cream">
  <div class="wrap faq-grid">
    <div class="faq-intro">${eyebrow('FAQ')}<h2 class="h2 reveal">Getting involved</h2><p class="lead reveal">Prefer to donate? Use the contact form and choose “Donate”, or reach us on WhatsApp at ${site.phones[0]}.</p>${btn('Donate', '/contact/?reason=donate', { variant: 'dark', ic: 'heart' })}</div>
    ${faqBlock([faqs[2], faqs[3], faqs[6]])}
  </div>
</section>`;
  return page({ path: '/get-involved/', title: 'Get Involved', description: 'Become a member, volunteer or partner with I4SAFE to make migration safer and society fairer.', body, ogImage: 'youth-camp' });
}

/* ---------- CONTACT ---------- */
export function contact() {
  const body = pageHero({
    eyebrowText: 'Contact us', crumbs: [{ label: 'Contact' }], tint: 'mint',
    title: 'We’re here to help',
    lead: 'A question about our work, a case to report, a donation or a partnership in mind? Reach out. We respond to every message.',
    art: `<div class="ph-art" style="right:5%;top:30%;width:min(200px,22vw)">${cradle()}</div>`,
  }) + `
<section class="section">
  <div class="wrap contact-grid">
    <div class="contact-cards">
      <div class="c-card bg-sun-soft reveal"><span class="ci">${icon('phone')}</span><div><h3>Phone &amp; WhatsApp</h3>${site.phones.map((p) => `<a href="${tel(p)}">${p}</a>`).join('<br>')}<br><a href="${site.whatsapp}" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div>
      <div class="c-card bg-sky reveal"><span class="ci">${icon('mail')}</span><div><h3>Email</h3><a href="mailto:${site.email}">${site.email}</a><br><a href="mailto:${site.volunteerEmail}">${site.volunteerEmail}</a> <small class="note">(membership &amp; volunteering)</small></div></div>
      ${site.offices.map((o) => `<div class="c-card bg-cream reveal"><span class="ci">${icon('pin')}</span><div><h3>${o.name}</h3><p>${o.lines.join('<br>')}</p><a href="${o.map}" target="_blank" rel="noopener">Open in Google Maps ↗</a></div></div>`).join('')}
      <div class="c-card bg-peach reveal"><span class="ci">${icon('shield')}</span><div><h3>Someone in immediate danger?</h3><p>Contact the police or emergency services first, then let us know so we can follow up.</p></div></div>
    </div>
    <div class="form-card reveal">
      <h2>Send us a message</h2><p>We typically respond within 2 business days.</p>
      ${formShell('contact', field({ name: 'name', label: 'Full name', req: true, auto: 'name' }) + field({ name: 'email', label: 'Email address', type: 'email', req: true, auto: 'email' }) + field({ name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel' }) + field({ name: 'reason', label: 'Reason for contact', req: true, options: [['general', 'General enquiry'], ['report', 'Report a case'], ['volunteer', 'Volunteer'], ['donate', 'Donate'], ['partnership', 'Partnership'], ['media', 'Media']] }) + field({ name: 'message', label: 'Message', type: 'textarea', req: true, full: true }), 'Send message', 'Message sent', 'Thank you for reaching out. We typically respond within 2 business days.')}
    </div>
  </div>
</section>`;
  return page({ path: '/contact/', title: 'Contact Us', description: 'Contact I4SAFE in Osogbo or Ibadan by phone, WhatsApp, email or our contact form.', body, jsonld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact I4SAFE' }] });
}

/* ---------- APPOINTMENT ---------- */
export function appointment() {
  const body = pageHero({
    eyebrowText: 'Book an appointment', crumbs: [{ label: 'Appointment' }], tint: 'lilac',
    title: 'Talk to our team, privately and safely',
    lead: 'Whether you need direct support, want to report a case or are exploring a partnership, book a time and we will follow up personally.',
  }) + `
<section class="section">
  <div class="wrap contact-grid">
    <div>
      ${eyebrow('How it works')}
      <h2 class="h2 reveal" style="font-size:clamp(1.8rem,1.4rem+1.5vw,2.6rem)">Three steps to a confidential conversation</h2>
      <ol class="appt-steps">
        <li class="reveal"><span class="sn">1</span><div><h3>Choose a focus area</h3><p>So we can route you to the right specialist.</p></div></li>
        <li class="reveal"><span class="sn">2</span><div><h3>Pick a date and time</h3><p>In person at one of our offices, or by phone.</p></div></li>
        <li class="reveal"><span class="sn">3</span><div><h3>We confirm with you</h3><p>A member of our team will contact you to confirm the details.</p></div></li>
      </ol>
      <div class="c-card bg-sun-soft reveal"><span class="ci">${icon('phone')}</span><div><h3>Prefer to call?</h3><a href="${tel(site.phones[0])}">${site.phones[0]}</a><br><a href="mailto:${site.email}">${site.email}</a></div></div>
    </div>
    <div class="form-card reveal">
      <h2>Book your appointment</h2><p>Your request is confidential.</p>
      ${formShell('appointment', field({ name: 'focus', label: 'Focus area', req: true, full: true, options: focusOptions }) + field({ name: 'name', label: 'Full name', req: true, auto: 'name' }) + field({ name: 'phone', label: 'Phone number', type: 'tel', req: true, auto: 'tel' }) + field({ name: 'email', label: 'Email (optional)', type: 'email', auto: 'email' }) + field({ name: 'meeting', label: 'Meeting type', req: true, options: [['', 'Select meeting type'], ['osogbo', 'In person: Osogbo, Osun State'], ['ibadan', 'In person: Ibadan, Oyo State'], ['phone', 'Phone call']] }) + field({ name: 'date', label: 'Preferred date', type: 'date', req: true, extra: 'data-min-tomorrow' }) + field({ name: 'time', label: 'Preferred time', req: true, options: [['', 'Select a time'], ['morning', 'Morning (9am–12pm)'], ['afternoon', 'Afternoon (12pm–3pm)'], ['late', 'Late afternoon (3pm–5pm)']] }) + field({ name: 'message', label: 'Anything we should know beforehand?', type: 'textarea', full: true }), 'Request appointment', 'Appointment requested', 'Thank you. A member of our team will contact you to confirm your appointment.')}
    </div>
  </div>
</section>`;
  return page({ path: '/appointment/', title: 'Book an Appointment', description: 'Book a confidential appointment with I4SAFE in Osogbo, Ibadan or by phone.', body });
}

/* ---------- PRIVACY ---------- */
export function privacy() {
  const body = pageHero({ eyebrowText: 'Legal', crumbs: [{ label: 'Privacy policy' }], tint: 'cream', title: 'Privacy policy', lead: 'How I4SAFE handles the information you share with us through this website.' }) + `
<section class="section"><div class="wrap"><div class="prose">
  <p>Initiatives for Safe Migration and Social Justice (“I4SAFE”, “we”) respects your privacy. This policy explains what we collect through i4safemsj.net and how we use it.</p>
  <h2>What we collect</h2>
  <ul>${['Details you choose to send through our contact, appointment, membership, volunteer, partnership and newsletter forms, such as your name, email address, phone number and message.', 'Basic technical information needed to deliver the website securely, such as your IP address, which our hosting provider may log for a limited time.'].map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
  <h2>How we use it</h2>
  <p>We use form information only to respond to you, arrange appointments, process membership and volunteer applications, follow up on partnership enquiries and, if you subscribe, send occasional updates. We do not sell your information.</p>
  <h2>Sensitive information</h2>
  <p>If you report a case or ask for support, please share only what you are comfortable sharing. Such information is handled confidentially by our team and shared with other agencies only where needed to protect someone from harm or where the law requires it.</p>
  <h2>Photographs</h2>
  <p>Photographs on this website show I4SAFE activities. If you appear in a photograph and would like it removed, contact us and we will act promptly.</p>
  <h2>Your choices</h2>
  <p>You can ask us to access, correct or delete the information you have given us, or unsubscribe from updates at any time, by emailing <a href="mailto:${site.email}">${site.email}</a>.</p>
  <h2>Contact</h2>
  <p>Questions about this policy can be sent to <a href="mailto:${site.email}">${site.email}</a> or by phone on <a href="${tel(site.phones[0])}">${site.phones[0]}</a>.</p>
</div></div></section>`;
  return page({ path: '/privacy/', title: 'Privacy Policy', description: 'How I4SAFE handles information shared through its website.', body });
}

/* ---------- 404 ---------- */
export function notFound() {
  const body = `<section class="nf"><div class="wrap">
    ${routeArt()}
    <p class="nf-code">404</p>
    <h1 class="h2" style="margin:1rem 0">This route doesn’t lead anywhere</h1>
    <p class="lead" style="max-width:520px;margin:0 auto 2rem">The page may have moved when our website was redesigned. Try one of these safe paths instead.</p>
    <div class="btn-row" style="justify-content:center">${btn('Back to home', '/', { variant: 'primary' })}${btn('Our projects', '/projects/', { variant: 'ghost' })}${btn('Contact us', '/contact/', { variant: 'ghost' })}</div>
  </div></section>`;
  return page({ path: '/404', title: 'Page not found', description: 'Page not found.', body });
}
