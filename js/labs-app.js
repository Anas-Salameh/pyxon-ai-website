/* PYXON AI Labs app: router, page templates and scroll behaviour. No build step, no dependencies. */
(() => {
'use strict';
const D = window.LAB, L = D.links;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (REDUCE) document.documentElement.classList.add('reduce');

/* ---------- icons (same set as pyxon.com) ---------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.2l2.7 2.7L16 9.5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.4 2.4L15.5 10"/>',
  context: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  stack: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".5"/>',
  swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  flow: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.3 7l7.4 4M8.3 17l7.4-4"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19l7-7"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 10h8M8 14h5"/>',
  wave: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  note: '<path d="M7 3h9l4 4v14H7z"/><path d="M16 3v4h4M10 12h7M10 16h5"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c2 2 10 2 12 0v-4.5M22 9v6"/>'
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.context}</svg>`;
const arrow = ic('arrow', 'ic arr');
const extIc = ic('ext', 'ic');

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const words = s => s.split(' ').map((w, i) => `<span class="word" style="--i:${i}"><span>${w}</span></span>`).join(' ');
const label = t => `<div class="thread-label">${t}</div>`;
const playIc = '<svg class="ic play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a.6.6 0 0 0 .92.5l10.6-6.8a.6.6 0 0 0 0-1L8.92 4.7A.6.6 0 0 0 8 5.2z" fill="currentColor"/></svg>';
const filmSec = () => !D.film ? '' : `
<section class="sec tight" id="sec-film"><div class="wrap">
  <div class="split head"><div>${label('The Labs on film')}<h2 class="h2" data-split>${words('From a question to PYXON-Eye, in one thread.')}</h2></div><p class="lead" data-reveal>${D.film.seconds} seconds on how work moves through the Labs: published research, Arabic-first models, public benchmarks, one shared meaning for data, governance, and then the platform.</p></div>
  <div class="window film" id="filmWin" data-reveal>
    <video id="film" playsinline preload="none" poster="assets/img/film-poster.webp" aria-label="PYXON AI Labs film: Research that ships"></video>
    <button type="button" class="film-sound" id="filmSound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6l4.9 4V5.5l-4.9 4H4z" fill="currentColor"/><path d="M16 8.6a5 5 0 0 1 0 6.8M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Turn sound on</button>
    <button type="button" class="film-play" id="filmPlay"><span class="disc">${playIc}</span><span class="tx"><b>Play the film</b><small>${D.film.seconds} seconds, with sound</small></span></button>
  </div>
</div></section>`;
/* Language handover: if this site was opened with ?lang=xx, links to pyxon.com keep it. */
const LANG = (location.search.match(/[?&]lang=(\w+)/) || [])[1];
const com = url => (LANG && /^https:\/\/pyxon\.com\//.test(url)) ? url.replace('https://pyxon.com/', `https://pyxon.com/?lang=${LANG}`) : url;
const url = k => com(L[k] || D[k] || k);
const out = (k, text, cls = 'link') => `<a class="${cls}" href="${url(k)}" target="_blank" rel="noopener">${text} ${extIc}</a>`;
const initials = n => n.replace(/^Dr\.\s*/, '').split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

/* ---------- shared blocks ---------- */
const ribbon = () => `
<svg class="rib" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="rg1" x1="0" x2="1"><stop offset="0" stop-color="#5B3A9E" stop-opacity="0"/><stop offset=".22" stop-color="#D9CFF0" stop-opacity=".8"/><stop offset=".45" stop-color="#A893DC" stop-opacity=".75"/><stop offset=".68" stop-color="#7F9FD9" stop-opacity=".8"/><stop offset=".84" stop-color="#C9D6EE" stop-opacity=".7"/><stop offset="1" stop-color="#144799" stop-opacity="0"/></linearGradient>
    <linearGradient id="rg2" x1="0" x2="1"><stop offset="0" stop-color="#5B3A9E" stop-opacity="0"/><stop offset=".3" stop-color="#5B3A9E" stop-opacity=".55"/><stop offset=".65" stop-color="#144799" stop-opacity=".55"/><stop offset="1" stop-color="#0E6FD6" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M0 150 C260 250 430 360 720 372 C1010 384 1210 250 1440 120 L1440 148 C1220 300 1010 452 720 440 C430 428 250 290 0 172 Z" fill="url(#rg1)"/>
  <path d="M0 168 C250 286 430 420 720 434 C1010 448 1220 300 1440 146" fill="none" stroke="url(#rg2)" stroke-width="1.5"/>
</svg>`;
const interlude = a => `<section class="interlude">${ribbon()}<div class="wrap"><p class="h1 il" data-split>${words(a)}</p></div></section>`;

const balsamCards = () => `<div class="balsam">${D.balsam.map(c => `
  <div class="card" data-reveal><h4>${c.cat}</h4><div class="bars">${c.rows.map(r => `
    <div class="b ${r[2] ? 'me' : ''}"><span>${r[0]}</span><em>${r[1].toFixed(3)}</em><i><b data-w="${Math.round(r[1] * 100)}"></b></i></div>`).join('')}
  </div></div>`).join('')}</div>`;

const balsamSec = (more) => `
<section class="sec linen" id="sec-proof"><div class="wrap">
  <div class="split head bal-head"><div>${label('Balsam benchmark')}<h2 class="h2" data-split>${words('Measured on the Balsam benchmark of the King Salman Global Academy for Arabic Language.')}</h2></div>
  <div data-reveal><div class="giant"><span class="num" data-count="1.5" data-dec="1">1.5</span><span class="unit">B</span></div><p class="lead">Runs on a device or one CPU server, and scores ahead of models up to 150 times its size.</p></div></div>
  ${balsamCards()}
  <div class="grid g2" style="margin-top:30px"><div data-reveal><div class="h4">Measured, not claimed</div><p class="body" style="margin-top:6px">Balsam v2, the Arabic LLM benchmark of the King Salman Global Academy for Arabic Language.</p></div><div data-reveal><div class="h4">Clear about the scope</div><p class="body" style="margin-top:6px">Category wins, not the overall average: built for extraction, transfer and summarisation inside your context.</p></div></div>
  <div style="display:flex;gap:26px;flex-wrap:wrap;margin-top:26px">${out('balsam', 'Balsam leaderboard, version 2')}${more ? `<a class="link" href="#models-eval">The RAG evaluation ${arrow}</a>` : ''}</div>
</div></section>`;

const cabinet = () => `
<div class="cab" data-cab>
  <div class="cab-tabs" role="tablist" aria-label="Model families">${D.models.map((m, i) => `
    <button type="button" role="tab" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}" data-tab="${m.id}"><span class="icon">${ic(m.icon)}</span><span>${m.tab}</span>${ic('arrow', 'ic')}</button>`).join('')}
  </div>
  <div>${D.models.map((m, i) => `
    <div class="cab-pane ${i === 0 ? 'on' : ''}" role="tabpanel" data-pane="${m.id}">
      <div class="window"><img src="${m.img}" alt="${esc(m.alt)}" loading="lazy"></div>
      <h3 class="h3">${m.title}</h3>
      <p>${m.text}</p>
      <dl class="facts">${m.facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
      ${m.links.length ? `<div class="lk">${m.links.map(l => out(l[1], l[0])).join('')}</div>` : ''}
    </div>`).join('')}
  </div>
</div>`;

const personCard = p => `<a class="person" href="${p.url}" target="_blank" rel="noopener" data-reveal><span class="mono sm" aria-hidden="true">${initials(p.name)}</span><span><b>${p.name}</b><span>${p.role}</span></span>${extIc}</a>`;

const nexts = list => `<section class="sec tight"><div class="wrap">${label('Keep going')}<div class="nexts">${list.map(n => `<a href="#${n[0]}" data-reveal><span><small>${n[2]}</small>${n[1]}</span>${arrow}</a>`).join('')}</div></div></section>`;

const handover = () => `
<section class="handover">
  <div class="bg"><img src="assets/img/labs-flask.webp" alt="A blue ribbon rising from a glass flask on an oak table" loading="lazy"></div>
  <div class="wrap">
    ${label('The next room')}
    <h2 class="h1" data-split>${words('Follow the ribbon to PYXON-Eye.')}</h2>
    <p class="lead" data-reveal>See how this research becomes real-time decisions, on one platform, inside your environment.</p>
    <div class="acts" data-reveal>${out('com', 'Go to PYXON.com', 'btn')}${out('contact', 'Book a walkthrough', 'btn ghost')}</div>
  </div>
</section>`;

const pgHero = (o) => `
<section class="pg-hero"><div class="wrap">
  <div>
    <div class="crumbs"><a href="#home">PYXON AI Labs</a><span>/</span><span>${o.crumb}</span></div>
    ${label(o.label)}
    <h1 class="h1" data-split>${words(o.title)}</h1>
    <p class="lead" data-reveal>${o.lead}</p>
    <div class="cta" data-reveal>${o.cta || ''}</div>
  </div>
  <div class="window" data-reveal><img src="${o.img}" alt="${esc(o.alt)}"></div>
</div></section>`;

/* ---------- HOME ---------- */
function pageHome() {
  const spots = [
    { x: 26.4, y: 60, t: 'Research', d: 'Two papers published by Springer, four more in progress.', go: '#research' },
    { x: 55.4, y: 71, t: 'Benchmarks', d: 'Measured on Balsam, the public Arabic LLM benchmark.', go: '#home-proof', up: 1 },
    { x: 70.6, y: 76, t: 'Models', d: 'Language, vision, speech and embeddings, Arabic-first.', go: '#models', up: 1 },
    { x: 91.5, y: 36, t: 'The next room', d: 'PYXON-Eye, on PYXON.com. This is where the thread is woven.', href: 'platform', edge: 1 }
  ];
  return `
<section class="lab-hero" id="sec-top">
  <div class="hero-win" id="heroWin">
    <div class="hero-art"><img class="art" src="assets/img/key-hero.webp" alt="A sunlit lab bench: a thread rises from a glass flask and becomes a blue ribbon that flows toward a loom in the next room" fetchpriority="high">
    ${spots.map(s => `<div class="spot ${s.up ? 'up' : ''} ${s.edge ? 'edge' : ''}" style="left:${s.x}%;top:${s.y}%">${s.href ? `<a class="dot" href="${url(s.href)}" target="_blank" rel="noopener" aria-label="${s.t}"></a>` : `<a class="dot" href="${s.go}" aria-label="${s.t}"></a>`}<div class="tip"><b>${s.t}</b>${s.d}</div></div>`).join('')}</div>
  </div>
  <div class="hero-veil" aria-hidden="true"></div>
  <div class="wrap hero-over">
    <div class="hero-head">
      ${label('PYXON AI Labs')}
      <h1 class="h-mega" data-split>${words('Research that ships.')}</h1>
    </div>
    <p class="lead hero-lead">The research engine behind PYXON-Eye. Arabic-first models, measured in public and shipped into the platform.</p>
    <div class="cta hero-cta"><a class="btn" href="#models">Meet the models ${arrow}</a>${D.film ? `<a class="link film-link" href="#home-film">${playIc}<span>Watch the film<i>, ${D.film.seconds} seconds</i></span></a>` : ''}</div>
  </div>
</section>

<section class="sec tight" id="sec-numbers"><div class="wrap">
  <div class="split head"><div>${label('The Labs in numbers')}<h2 class="h2" data-split>${words('Everything here was built, tested and counted.')}</h2></div><p class="lead" data-reveal>Papers, models, packages and applications from one research team. Open any number to see the work behind it.</p></div>
  <div class="nums">
    ${D.numbers.map((n, i) => `<a href="#${n.go}${n.sec ? '-' + n.sec : ''}" data-reveal style="--d:${(i % 4) * .07}s"><div class="v"><span data-count="${n.v}">${n.v}</span></div><b>${n.label}</b><p>${n.note}</p></a>`).join('')}
    <a class="wide" href="#models" data-reveal style="--d:.21s"><div class="v">Custom embeddings</div><b>Per industry, in Arabic</b><p>A dedicated embedding model for each industry’s language.</p></a>
  </div>
</div></section>

${filmSec()}

<section class="sec linen" id="sec-path"><div class="wrap">
  <div class="split head"><div>${label('How work moves here')}<h2 class="h2" data-split>${words('Research. Build. Ship.')}</h2></div><p class="lead" data-reveal>One thread runs through the Labs: a question becomes a paper, the paper becomes a model, and the model goes to work in PYXON-Eye.</p></div>
  <svg class="path-thread" viewBox="0 0 1200 46" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pt" x1="0" x2="1"><stop offset="0" stop-color="#5B3A9E"/><stop offset=".55" stop-color="#144799"/><stop offset="1" stop-color="#0E6FD6"/></linearGradient></defs><path d="M0 30 C150 2 300 44 450 24 S750 4 900 26 S1100 40 1200 14" stroke="url(#pt)" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-draw/></svg>
  <div class="path3">${D.path.map((s, i) => `
    <div class="pstep" data-reveal style="--d:${i * .1}s">
      <div class="ph"><img src="${s.img}" alt="${esc(s.alt)}" loading="lazy"><span class="n"><i>${s.n}</i>${s.k}</span></div>
      <div class="tx"><h3 class="h3">${s.title}</h3><p>${s.text}</p>${s.href ? out(s.href, s.cta) : `<a class="link" href="#${s.go}">${s.cta} ${arrow}</a>`}</div>
    </div>`).join('')}
  </div>
</div></section>

<section class="sec" id="sec-semantic"><div class="wrap feat">
  <div class="window" data-reveal><img src="assets/img/key-semantic.webp" alt="Fine threads from many different objects pass through one glass pane and leave as a single blue ribbon" loading="lazy"></div>
  <div>
    ${label('New from the Labs')}
    <h2 class="h2" data-split>${words('PYXON-Eye as a native semantic layer.')}</h2>
    <p class="lead" data-reveal>One governed layer of shared business meaning above every source. Your data stays where it lives.</p>
    <ul class="ticks" data-reveal>${D.slWhy.map(w => `<li>${ic('check')}<span><b>${w.title}.</b> ${w.text}</span></li>`).join('')}</ul>
    <div class="acts" data-reveal><a class="btn" href="#semantic-layer">How it works ${arrow}</a></div>
  </div>
</div></section>

<section class="sec linen" id="sec-models"><div class="wrap">
  <div class="split head"><div>${label('Models')}<h2 class="h2" data-split>${words('Four model families, built Arabic-first.')}</h2></div><p class="lead" data-reveal>Native Arabic reasoning, not translation. Small enough to run on a device, strong enough to be measured in public.</p></div>
  ${cabinet()}
</div></section>

${balsamSec(true)}
${interlude('Measured, not claimed.')}

<section class="sec" id="sec-apps"><div class="wrap">
  <div class="split head"><div>${label('Applications')}<h2 class="h2" data-split>${words('From a model to something you can use.')}</h2></div><p class="lead" data-reveal>Four applications built on the Labs models. Each one runs where your data lives.</p></div>
  <div class="apps">${D.apps.map((a, i) => `
    <div class="app ${a.soon ? 'soon' : ''}" data-reveal style="--d:${(i % 2) * .1}s">
      <div class="ph"><img src="${a.img}" alt="${esc(a.alt)}" loading="lazy"></div>
      <div class="tx"><span class="chip ${a.soon ? 'lab' : 'live'}">${a.tag}</span><h3 class="h3">${a.name}</h3><p>${a.text}</p>${a.href ? out(a.href, a.cta) : ''}</div>
    </div>`).join('')}
  </div>
</div></section>

<section class="sec linen" id="sec-open"><div class="wrap feat flip">
  <div class="window" data-reveal><img src="assets/img/key-governance.webp" alt="A blue ribbon passing neatly through three glass gates, beside brass calibration weights" loading="lazy"></div>
  <div>
    ${label('Open source')}
    <h2 class="h2" data-split>${words('Score AI against national policy before it goes live.')}</h2>
    <p class="lead" data-reveal>PYXON Governance is a library and CLI for country-aware AI governance scoring, on SDAIA and UAE benchmarks. Free on PyPI and npm.</p>
    <div style="display:grid;gap:10px;margin-top:26px;max-width:460px" data-reveal>
      <div class="code"><code>pip install pyxon-governance</code><button type="button" data-copy="pip install pyxon-governance">Copy</button></div>
      <div class="code"><code>npm install @pyxon/governance</code><button type="button" data-copy="npm install @pyxon/governance">Copy</button></div>
    </div>
    <div class="acts" data-reveal><a class="btn" href="#tools">All open tools ${arrow}</a>${out('shield', 'PYXON-Shield on PYXON.com', 'btn ghost')}</div>
  </div>
</div></section>

<section class="sec" id="sec-bridge"><div class="wrap">
  <div class="split head"><div>${label('Two sites, one house')}<h2 class="h2" data-split>${words('The Labs spins the thread. PYXON.com weaves it.')}</h2></div><p class="lead" data-reveal>PYXON.AI is where the technology is researched and measured. PYXON.com is where it becomes a platform and solutions. Every line below takes you to the matching page.</p></div>
  <div class="window bridge-win" data-reveal><img src="assets/img/key-bridge.webp" alt="Two arched rooms: a lab bench on the left, a loom on the right, joined by one blue ribbon" loading="lazy"><span class="tag l">PYXON.AI, the Labs</span><span class="tag r">PYXON.com, the loom</span></div>
  <div class="loomrows">${D.bridge.map(b => `
    <a class="loomrow" href="${url(b.href)}" target="_blank" rel="noopener" data-reveal>
      <div class="lab"><small>In the Labs</small>${b.lab}</div><div class="wire" aria-hidden="true"></div>
      <div class="loom"><small>On PYXON.com</small><b>${b.loom}</b><span>${b.note}</span></div><span class="go">${extIc}</span>
    </a>`).join('')}
  </div>
</div></section>

<section class="sec linen" id="sec-people"><div class="wrap feat">
  <div class="window" data-reveal><img src="assets/img/key-join.webp" alt="A row of oak stools at a lab bench, a folded blue ribbon resting on the nearest one" loading="lazy"></div>
  <div>
    ${label('Join the Labs')}
    <h2 class="h2" data-split>${words('There is a seat at the bench.')}</h2>
    <p class="lead" data-reveal>Scientists, engineers and open contributors work side by side here, and publish under their own names.</p>
    <div class="acts" data-reveal><a class="btn" href="#team-join">Join the Labs ${arrow}</a><a class="btn ghost" href="#team">Meet the team</a></div>
  </div>
</div></section>
${handover()}`;
}

/* ---------- SEMANTIC LAYER ---------- */
function pageSemantic() {
  return `
${pgHero({ crumb: 'Semantic layer', label: 'From the Labs, by Dr. Hamza Salem', title: 'PYXON-Eye as a native semantic layer.', lead: 'Shared business meaning above every source, built by mathematics, without moving your data.', img: 'assets/img/key-semantic.webp', alt: 'Fine threads from many different objects pass through one glass pane and leave as a single blue ribbon', cta: `${out('platform', 'PYXON-Eye on PYXON.com', 'btn')}<a class="btn ghost" href="#semantic-layer-why">Why PYXON-Eye</a>` })}

<section class="sec tight" id="sec-what"><div class="wrap sl">
  <div>
    ${label('The idea')}
    <h2 class="h2" data-split>${words('What is a semantic layer?')}</h2>
    <p class="lead" data-reveal style="max-width:46ch">An architectural component that sits between source data and its consumers, and translates physical data structures (tables, joins, columns) into shared business meaning.</p>
    <p class="body" data-reveal style="margin-top:22px">Every dashboard, notebook and AI agent has to turn tables into meaning. Without a shared layer, each one does it its own way. With one, they all ask the same governed layer and get the same answer.</p>
  </div>
  <div class="sl-dia" data-mode="with" data-reveal>
    <div class="sl-toggle" role="group" aria-label="Compare"><button type="button" data-mode="without">Without the layer</button><button type="button" class="on" data-mode="with">With the layer</button></div>
    <div class="sl-flow">
      <span class="sl-node src">Source data</span><span class="sl-pipe"></span>
      <div class="sl-box"><b>Semantic layer</b>
        <div class="r"><span class="sl-node">Dimensions</span><span class="sl-node">Measures</span><span class="sl-node">Governance</span></div>
        <div class="r"><span class="sl-node">Joins</span><span class="sl-node">Filters</span></div>
        <div class="r"><span class="sl-node">Materialization</span></div>
      </div>
      <span class="sl-pipe"></span>
      <div class="sl-out"><span class="sl-node">Dashboards<small data-w="One shared meaning" data-wo="Its own logic">One shared meaning</small></span><span class="sl-node">Notebooks<small data-w="One shared meaning" data-wo="Its own logic">One shared meaning</small></span><span class="sl-node">AI and LLM agents<small data-w="One shared meaning" data-wo="Its own logic">One shared meaning</small></span></div>
    </div>
    <p class="sl-cap" data-w="One governed layer translates the data once. Every consumer gets the same meaning." data-wo="Each consumer rebuilds the logic itself: three tools, three versions of the same data.">One governed layer translates the data once. Every consumer gets the same meaning.</p>
  </div>
</div></section>

<section class="sec linen"><div class="wrap">
  <div class="split head"><div>${label('The field today')}<h2 class="h2" data-split>${words('Capable options, each with a condition.')}</h2></div><p class="lead" data-reveal>Semantic layers are now a serious category. The established routes ask for something in return.</p></div>
  <div class="mk">${D.slMarket.map((m, i) => `<div data-reveal style="--d:${i * .07}s"><b>${m.title}</b><p>${m.text}</p></div>`).join('')}</div>
</div></section>

<section class="sec" id="sec-why"><div class="wrap">
  <div class="split head"><div>${label('Why PYXON-Eye can lead')}<h2 class="h2" data-split>${words('A single semantic context, without moving your data.')}</h2></div><p class="lead" data-reveal>PYXON-Eye unifies disparate data sources into a single semantic context, powered by mathematics.</p></div>
  <div class="grid g4">${D.slWhy.map((w, i) => `<div class="card" data-reveal style="--d:${i * .07}s"><div class="icon">${ic(w.icon)}</div><div class="h4">${w.title}</div><p>${w.text}</p></div>`).join('')}</div>
</div></section>

${interlude('Your data never moves. Its meaning does.')}

<section class="sec linen" id="sec-platform"><div class="wrap">
  <div class="split head"><div>${label('Inside the PYXON-Eye platform')}<h2 class="h2" data-split>${words('Where the layer lives.')}</h2></div><p class="lead" data-reveal>On PYXON.com this layer has a name: PYXON-CORE, the Contextual Intelligence and Reasoning Engine. It sits between your connected sources and the agents and solutions above them.</p></div>
  <div class="plat" data-reveal>
    <span class="cap">SOVEREIGN AND SECURE</span>
    <p class="frame-note">Everything inside this frame runs <b>in your environment</b>. Sensitive data is masked before any AI model sees it.</p>
    <div class="grid2">
      <div class="llm"><b>LLM</b><span>AI model layer. LLM-agnostic, local and cloud controlled</span></div>
      <div class="ly">${D.layers.map(l => `<div class="layer ${l.core ? 'core' : ''}"><span class="n">${l.n}</span><div><b>${l.name}</b><span class="sub">${l.sub}</span><div class="chips">${l.chips.map(c => `<span>${c}</span>`).join('')}</div></div></div>`).join('')}</div>
    </div>
    <div class="foot"><span>Data flows up: <b>connect, understand, act, domain solutions</b></span><span class="pw">POWERED BY PYXON LABS</span></div>
  </div>
  <div style="margin-top:28px" data-reveal>${out('platform', 'The full platform story on PYXON.com')}</div>
</div></section>

<section class="sec" id="sec-deploy"><div class="wrap">
  <div class="split head"><div>${label('We offer and deploy')}<h2 class="h2" data-split>${words('Three ways to run it. All of them yours.')}</h2></div><p class="lead" data-reveal>The layer works with any LLM, so the deployment follows your data rules, not the other way round.</p></div>
  <div class="grid g3">${D.deploy.map((d, i) => `<div class="card" data-reveal style="--d:${i * .08}s"><div class="icon">${ic(d.icon)}</div><div class="h4">${d.title}</div><p>${d.text}</p></div>`).join('')}</div>
</div></section>
${nexts([['models', 'The models behind it', 'Next'], ['research', 'The research behind it', 'Then'], ['tools', 'Open tools you can run', 'Or try']])}
${handover()}`;
}

/* ---------- MODELS ---------- */
function pageModels() {
  const cols = ['Model', 'Acc', 'Exact', 'Cont.', 'F1', 'Lat.', 'Size'];
  const best = [null, Math.max, Math.max, Math.max, Math.max, Math.min, null];
  const bestV = best.map((f, i) => f ? f(...D.ragEval.map(r => r[i])) : null);
  const fmt = (v, i) => i === 0 ? v : i <= 3 ? v + '%' : i === 4 ? v.toFixed(3) : i === 5 ? v.toFixed(2) + ' s' : v.toFixed(1) + ' GB';
  return `
${pgHero({ crumb: 'Models', label: 'Models', title: 'Smaller and better models.', lead: 'Arabic-first language, vision, speech and embedding models that run on a device or one CPU server.', img: 'assets/img/key-scale.webp', alt: 'A small blue spool outweighing a large stone on a brass balance', cta: `<a class="btn" href="#models-families">See the four families ${arrow}</a><a class="btn ghost" href="#models-eval">The evaluation</a>` })}

<section class="sec tight" id="sec-families"><div class="wrap">
  <div class="split head"><div>${label('Four families')}<h2 class="h2" data-split>${words('Language, vision, speech and meaning.')}</h2></div><p class="lead" data-reveal>Native Arabic reasoning, not translation. Pick a family to see what it does and where to get it.</p></div>
  ${cabinet()}
</div></section>

${balsamSec(false)}

<section class="sec" id="sec-eval"><div class="wrap">
  <div class="split head"><div>${label('RAG evaluation')}<h2 class="h2" data-split>${words('The accuracy of a 7B model, at a third of the size.')}</h2></div><p class="lead" data-reveal>In the Labs RAG evaluation, a 1.6 GB PYXON model matches a 7B Arabic model on answer accuracy and answers about nine times faster.</p></div>
  <div class="kpis">
    <div class="kpi" data-reveal><div class="v"><span data-count="55">55</span>%</div><p>Answer accuracy, level with a 7B Arabic model.</p></div>
    <div class="kpi" data-reveal style="--d:.08s"><div class="v"><span data-count="0.37" data-dec="2">0.37</span> s</div><p>Per answer, against 3.33 s for the 7B model.</p></div>
    <div class="kpi" data-reveal style="--d:.16s"><div class="v"><span data-count="1.6" data-dec="1">1.6</span> GB</div><p>On disk, less than a third of 5.1 GB.</p></div>
  </div>
  <div class="tbl-wrap" data-reveal>
    <div class="tbl-scroll"><table class="tbl" id="ragTbl">
      <thead><tr>${cols.map((c, i) => `<th scope="col" ${i === 1 ? 'aria-sort="descending"' : ''}><button type="button" data-col="${i}">${c}</button></th>`).join('')}</tr></thead>
      <tbody>${D.ragEval.map(r => `<tr class="${r[7] ? 'me' : ''}">${r.slice(0, 7).map((v, i) => `<td data-v="${i === 0 ? esc(v) : v}" class="${bestV[i] !== null && v === bestV[i] ? 'best' : ''}">${fmt(v, i)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <p class="tbl-note">Source: PYXON AI Labs RAG evaluation, 2026. Acc: answer accuracy. Exact: exact match. Cont.: answer contained in the response. Lat.: latency per answer. Bold marks the best value in each column. Select a column to sort.</p>
  </div>
  <div class="grid g2" style="margin-top:30px"><div data-reveal><div class="h4">Measured, not claimed</div><p class="body" style="margin-top:6px">Ten models, one evaluation, every number shown, including the ones where a larger model is ahead.</p></div><div data-reveal><div class="h4">Clear about the scope</div><p class="body" style="margin-top:6px">Level on accuracy and exact match. The 7B model still leads on F1 and on contained answers.</p></div></div>
</div></section>

<section class="sec linen" id="sec-demos"><div class="wrap">
  <div class="split head"><div>${label('In the Labs')}<h2 class="h2" data-split>${words('Research you can try.')}</h2></div><p class="lead" data-reveal>Work in progress, shown early. Each one started as a question about Arabic that general models answer badly.</p></div>
  <div class="grid g4">${D.demos.map((d, i) => `<div class="card" data-reveal style="--d:${i * .07}s;display:flex;flex-direction:column;align-items:flex-start"><div class="icon">${ic(d.icon)}</div><div class="h4">${d.title}</div><p style="flex:1;margin-bottom:18px">${d.text}</p>${out(d.link, d.cta)}</div>`).join('')}</div>
</div></section>
${nexts([['research', 'The papers behind the models', 'Next'], ['tools', 'Models you can run today', 'Try'], ['semantic-layer', 'The semantic layer', 'Also']])}
${handover()}`;
}

/* ---------- RESEARCH ---------- */
function pageResearch() {
  return `
${pgHero({ crumb: 'Research', label: 'Research', title: 'Original research, published and in review.', lead: 'Two papers published by Springer at AINA 2026, and four more in progress.', img: 'assets/img/key-research.webp', alt: 'Cloth-bound journals on an oak shelf, a blue ribbon marking the open one', cta: `${out('paper1', 'Read on Springer', 'btn')}${out('blogs', 'All articles on pyxon.ai', 'btn ghost')}` })}

<section class="sec tight" id="sec-papers"><div class="wrap">
  <div class="head">${label('Papers')}<h2 class="h2" data-split>${words('Peer reviewed first. Product second.')}</h2></div>
  <div class="papers">${D.papers.map(p => `<div class="paper" data-reveal><span class="st ${p.status === 'Published' ? 'pub' : ''}">${p.status}</span><div><h4>${p.title}</h4><p>${p.note}</p><p class="small">${p.venue}</p></div>${p.key ? out(p.key, 'Springer', 'btn ghost sm') : '<span></span>'}</div>`).join('')}</div>
  <p class="note" style="margin-top:22px" data-reveal>A fourth paper in progress will be listed here when it is submitted.</p>
</div></section>

<section class="sec linen" id="sec-articles"><div class="wrap">
  <div class="split head"><div>${label('Articles')}<h2 class="h2" data-split>${words('The work, explained.')}</h2></div><p class="lead" data-reveal>Plain-language write-ups of what the Labs built, how it was tested and how to run it.</p></div>
  <div class="arts">${D.articles.map(a => `<a class="art" href="${url(a.link)}" target="_blank" rel="noopener" data-reveal><span class="d">${a.date}</span><h4>${a.title}</h4><span class="go">${extIc}</span></a>`).join('')}</div>
</div></section>

<section class="sec" id="sec-collab"><div class="wrap">
  <div class="split head"><div>${label('Co-authors and collaborators')}<h2 class="h2" data-split>${words('The people we publish with.')}</h2></div><p class="lead" data-reveal>Advisors, scientists and collaborators who work with Dr. Hamza Salem and the Labs. Each name opens a Google Scholar profile.</p></div>
  <div class="people">${D.collaborators.map(personCard).join('')}</div>
</div></section>

<section class="sec linen" id="sec-moments"><div class="wrap">
  <div class="head">${label('In the room')}<h2 class="h2" data-split>${words('Where the Labs has shown its work.')}</h2></div>
  <div class="moments">${D.moments.map((m, i) => `<div class="card" data-reveal style="--d:${i * .08}s"><div class="d">${m.date}</div><div class="h4">${m.title}</div><p>${m.text}</p><p class="pl">${m.place}</p></div>`).join('')}</div>
  <div style="margin-top:28px" data-reveal>${out('news', 'All news on PYXON.com')}</div>
</div></section>
${nexts([['models', 'The models the research produced', 'Next'], ['tools', 'Open tools you can run', 'Try'], ['team', 'The team', 'Meet']])}
${handover()}`;
}

/* ---------- OPEN TOOLS ---------- */
function pageTools() {
  return `
${pgHero({ crumb: 'Open tools', label: 'Open source and free tools', title: 'Install it. Run it. Check it.', lead: 'Packages, models and tools from the Labs that anyone can use today, free.', img: 'assets/img/key-governance.webp', alt: 'A blue ribbon passing neatly through three glass gates, beside brass calibration weights', cta: `<a class="btn" href="#tools-governance">PYXON Governance ${arrow}</a><a class="btn ghost" href="#tools-models">Open models</a>` })}

<section class="sec tight" id="sec-governance"><div class="wrap feat">
  <div>
    ${label('PYXON Governance')}
    <h2 class="h2" data-split>${words('Score AI against national policy before it goes live.')}</h2>
    <p class="lead" data-reveal>A library and CLI for country-aware AI governance scoring, on SDAIA and UAE benchmarks. It turns policy into controls you can run against an LLM or a RAG system.</p>
    <dl class="facts" data-reveal>
      <div><dt>Frameworks</dt><dd>Saudi Arabia (SDAIA), the UAE and the European Union</dd></div>
      <div><dt>Systems</dt><dd>LLM and RAG deployment profiles</dd></div>
      <div><dt>You get</dt><dd>A combined score, a grade, per-control results and side-by-side model comparison</dd></div>
    </dl>
    <div class="acts" data-reveal>${out('pypi', 'PyPI', 'btn')}${out('npm', 'npm', 'btn ghost')}${out('blogGov', 'Read the article', 'btn ghost')}</div>
  </div>
  <div class="term" data-reveal>
    <div class="bar"><i></i><i></i><i></i><span>pyxon-gov</span></div>
<pre><span class="c"># install, for Python or JavaScript</span>
<span class="p">$</span> pip install pyxon-governance
<span class="p">$</span> npm install @pyxon/governance

<span class="c"># score one model against Saudi rules</span>
<span class="p">$</span> pyxon-gov assess llama3.2:latest --country SAU --governance-prompt

<span class="c"># compare two models against UAE rules</span>
<span class="p">$</span> pyxon-gov compare llama3.2:latest qwen2.5-coder:7b --country ARE</pre>
  </div>
</div></section>

<section class="sec linen" id="sec-models"><div class="wrap">
  <div class="split head"><div>${label('Open models')}<h2 class="h2" data-split>${words('One command, on your own machine.')}</h2></div><p class="lead" data-reveal>Free models from the Labs on Ollama. They run locally, so nothing you type leaves your device.</p></div>
  <div class="grid g3 tool">${D.tools.map((t, i) => `<div class="card" data-reveal style="--d:${i * .08}s"><div class="hd"><div class="icon">${ic(t.icon)}</div><span class="chip lab">${t.kind}</span></div><div class="h4">${t.title}</div><p>${t.text}</p><div class="code"><code>${esc(t.cmd)}</code><button type="button" data-copy="${esc(t.cmd)}">Copy</button></div>${out(t.link, t.cta)}</div>`).join('')}</div>
</div></section>

<section class="sec" id="sec-free"><div class="wrap">
  <div class="split head"><div>${label('Free tools')}<h2 class="h2" data-split>${words('Built for our own work, open to yours.')}</h2></div><p class="lead" data-reveal>Practical tools for anyone planning, costing or governing an AI deployment.</p></div>
  <div class="grid g3">${D.free.map((t, i) => `<a class="card" href="${url(t.link)}" target="_blank" rel="noopener" data-reveal style="--d:${i * .08}s"><div class="icon">${ic(t.icon)}</div><div class="h4">${t.title}</div><p style="margin-bottom:18px">${t.text}</p><span class="link">${t.cta} ${extIc}</span></a>`).join('')}</div>
</div></section>
${nexts([['models', 'How these models perform', 'Next'], ['research', 'The research behind them', 'Then'], ['team', 'Contribute with the team', 'Join']])}
${handover()}`;
}

/* ---------- TEAM + JOIN ---------- */
function pageTeam() {
  return `
${pgHero({ crumb: 'Team', label: 'Team', title: 'The people at the bench.', lead: 'Scientists, engineers and collaborators building Arabic-first AI, and the seat that is open for you.', img: 'assets/img/key-join.webp', alt: 'A row of oak stools at a lab bench, a folded blue ribbon resting on the nearest one', cta: `<a class="btn" href="#team-join">Join the Labs ${arrow}</a><a class="btn ghost" href="#research">Read the research</a>` })}

<section class="sec tight" id="sec-lab"><div class="wrap">
  <div class="head">${label('The Labs')}<h2 class="h2" data-split>${words('One lead. One bench. One thread.')}</h2></div>
  <div class="lead-card" data-reveal><span class="mono" aria-hidden="true">${initials(D.lead.name)}</span><div><h3 class="h3">${D.lead.name}</h3><p class="blue" style="font-variation-settings:'wdth' 100,'wght' 640;margin-top:4px">${D.lead.role}</p><p class="body" style="margin-top:10px">${D.lead.text}</p></div></div>
  <p class="lead" data-reveal style="margin-top:28px;max-width:60ch">He works with a team of AI engineers across the four model families: language, vision, speech and embeddings.</p>
</div></section>

<section class="sec linen" id="sec-collab"><div class="wrap">
  <div class="split head"><div>${label('Co-authors and collaborators')}<h2 class="h2" data-split>${words('The people we publish with.')}</h2></div><p class="lead" data-reveal>Advisors, scientists and collaborators who work with Dr. Hamza Salem and the Labs. Each name opens a Google Scholar profile.</p></div>
  <div class="people">${D.collaborators.map(personCard).join('')}</div>
</div></section>

<section class="sec" id="sec-join"><div class="wrap">
  <div class="split head"><div>${label('Join the Labs')}<h2 class="h2" data-split>${words('Three ways in.')}</h2></div><p class="lead" data-reveal>Bring a question, a skill or a pull request. Choose the door that fits.</p></div>
  <div class="joins">${D.joinPaths.map((j, i) => `<div class="card" data-reveal style="--d:${i * .08}s"><div class="h4">${j.title}</div><p style="margin-top:10px">${j.text}</p>${out(j.link, j.cta)}</div>`).join('')}</div>
  <div class="feat mt" style="align-items:start">
    <div data-reveal>
      <div class="h3">Or write to the team.</div>
      <p class="body" style="margin-top:12px">Tell us what you work on. This opens your own email app with the message ready to send to ${D.hr}. Nothing is stored on this website.</p>
    </div>
    <form class="contact" id="joinForm" data-reveal novalidate>
      <label>Full name<input name="name" autocomplete="name" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label class="full">I want to join as<select name="as"><option>A scientist</option><option>An engineer</option><option>An open contributor</option></select></label>
      <label class="full">Skills, stack and what you want to work on<textarea name="msg"></textarea></label>
      <div class="sub"><button class="btn" type="submit">Open my email ${arrow}</button><button class="btn ghost" type="button" id="joinCopy">Copy the message</button><span class="hint">Send it to <a class="link" href="mailto:${D.hr}">${D.hr}</a></span></div>
    </form>
  </div>
</div></section>
${handover()}`;
}

/* ---------- router ---------- */
const routes = { home: pageHome, 'semantic-layer': pageSemantic, models: pageModels, research: pageResearch, tools: pageTools, team: pageTeam };
const titles = {
  home: 'PYXON AI Labs | Research that ships', 'semantic-layer': 'PYXON-Eye as a native semantic layer | PYXON AI Labs', models: 'Models | PYXON AI Labs',
  research: 'Research | PYXON AI Labs', tools: 'Open tools | PYXON AI Labs', team: 'Team and joining | PYXON AI Labs'
};
const railItems = [['top', 'Start'], ['numbers', 'In numbers'], ['path', 'Research, build, ship'], ['semantic', 'Semantic layer'], ['models', 'Models'], ['proof', 'Balsam'], ['apps', 'Applications'], ['open', 'Open source'], ['bridge', 'Lab to loom'], ['people', 'Join']];
/* Addresses are plain names: #models is a page, #models-eval is a section of it. */
const routeNames = ['semantic-layer', 'research', 'models', 'tools', 'team', 'home'];
const parse = () => { const h = location.hash.replace(/^#/, ''); const r = routeNames.find(n => h === n || h.startsWith(n + '-')); return r ? { r, s: h.slice(r.length + 1) } : { r: 'home', s: '' }; };
let current = null;

function render() {
  const { r, s } = parse();
  let fresh = false;
  if (r !== current) {
    fresh = true;
    current = r;
    $('#main').innerHTML = routes[r]();
    document.body.dataset.route = r;
    document.title = titles[r];
    $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === r));
    $('#rail').innerHTML = r === 'home' ? railItems.map(i => `<a href="#home-${i[0]}" data-rail="${i[0]}"><i></i><span>${i[1]}</span></a>`).join('') : '';
    bind();
    if (!s) window.scrollTo({ top: 0, behavior: 'instant' });
    setPyxi(r);
  }
  if (s) { const t = $('#sec-' + s); if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: REDUCE || fresh ? 'instant' : 'smooth', block: 'start' })); }
  closeMenu();
  onScroll();
}

/* ---------- loops: a still becomes a film only when its file exists, the visitor allows motion and data is not being saved ---------- */
const LITE = REDUCE || (navigator.connection && navigator.connection.saveData);
const SMALLV = Math.min(screen.width, screen.height) < 700 || innerWidth < 900;
const vfile = n => `assets/video/${n}${SMALLV ? '-m' : ''}.mp4`;
const ONCE = ['bridge'];
let vio;
function loops(root) {
  if (LITE || !D.videos.length) return;
  if (!vio) vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target, once = v.dataset.once;
    if (e.isIntersecting && (!once || e.intersectionRatio >= .45)) {
      if (v.ended) return;
      if (!v.src) v.src = v.dataset.src;
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    } else if (!e.isIntersecting && v.src) v.pause();
  }), { rootMargin: '200px 0px', threshold: [.05, .45] });
  $$('img[src*="assets/img/key-"]', root).forEach(img => {
    const name = (img.getAttribute('src').match(/key-([a-z]+)\.webp/) || [])[1];
    if (!name || !D.videos.includes(name) || img.nextElementSibling?.classList.contains('loopv')) return;
    const v = document.createElement('video');
    v.className = 'loopv'; v.muted = true; v.loop = !ONCE.includes(name); v.playsInline = true; v.preload = 'none';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.disablePictureInPicture = true; v.setAttribute('disableremoteplayback', '');
    v.dataset.src = vfile(name); if (!v.loop) v.dataset.once = '1';
    v.addEventListener('playing', () => v.classList.add('on'), { once: true });
    v.addEventListener('error', () => v.remove(), { once: true });
    img.after(v); vio.observe(v);
  });
}

/* ---------- the Labs film: starts by itself when the visitor reaches it, pauses when they scroll away ----------
   Browsers only allow sound after the visitor has clicked or tapped the page. Until then the film starts silent,
   with its captions on and a "Turn sound on" button. With reduced motion or data saving it waits for the play button. */
let fio;
function bindFilm() {
  const v = $('#film'), b = $('#filmPlay'), w = $('#filmWin'), sb = $('#filmSound');
  if (fio) { fio.disconnect(); fio = null; }
  if (!v || !b) return;
  let auto = false, userPaused = false, done = false, ours = false;
  const cap = on => { const t = v.textTracks[0]; if (t) t.mode = on ? 'showing' : 'disabled'; };
  const load = () => {
    if (v.src) return;
    v.src = vfile('film');
    try {
      const t = s => { const m = Math.floor(s / 60), r = (s % 60).toFixed(3).padStart(6, '0'); return `00:${String(m).padStart(2, '0')}:${r}`; };
      const vtt = 'WEBVTT\n\n' + D.film.cues.map(c => `${t(c[0])} --> ${t(c[1])} line:7% position:3% align:start size:62%\n${c[2]}`).join('\n\n');
      const tr = document.createElement('track');
      tr.kind = 'captions'; tr.srclang = 'en'; tr.label = 'English'; tr.src = URL.createObjectURL(new Blob([vtt], { type: 'text/vtt' }));
      v.append(tr);
    } catch (e) {}
  };
  const silent = on => { v.muted = on; w.classList.toggle('silent', on); cap(on); };
  const start = withSound => {
    load(); v.controls = true; w.classList.add('playing'); done = false; userPaused = false;
    const quiet = () => { silent(true); const q = v.play(); if (q && q.catch) q.catch(() => { w.classList.remove('playing'); v.controls = false; }); };
    if (!withSound) return quiet();
    silent(false);
    const p = v.play(); if (p && p.catch) p.catch(quiet);
  };
  b.addEventListener('click', () => { auto = false; if (done) v.currentTime = 0; start(true); v.focus({ preventScroll: true }); });
  if (sb) sb.addEventListener('click', () => { v.currentTime = 0; silent(false); const p = v.play(); if (p && p.catch) p.catch(() => silent(true)); });
  v.addEventListener('volumechange', () => { if (!v.muted && w.classList.contains('silent')) { w.classList.remove('silent'); cap(false); } });
  v.addEventListener('pause', () => { if (!ours && !v.ended) userPaused = true; ours = false; });
  v.addEventListener('play', () => { userPaused = false; });
  v.addEventListener('ended', () => { done = true; w.classList.remove('playing', 'silent'); v.controls = false; $('b', b).textContent = 'Play it again'; });
  v.addEventListener('error', () => { w.classList.remove('playing', 'silent'); v.controls = false; $('b', b).textContent = 'The film could not load'; });
  if (LITE) return;
  fio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio >= .6) {
      if (done || userPaused) return;
      if (!v.src) { auto = true; start(!!(navigator.userActivation && navigator.userActivation.hasBeenActive)); }
      else if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    } else if (e.intersectionRatio < .25 && v.src && !v.paused) { ours = true; v.pause(); }
  }), { threshold: [0, .25, .6] });
  fio.observe(w);
}

/* ---------- per-page bindings ---------- */
let io, ioOnce;
function bind() {
  if (io) io.disconnect();
  if (ioOnce) ioOnce.disconnect();
  if (vio) vio.disconnect();
  loops($('#main'));
  bindFilm();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('[data-reveal],[data-split]').forEach(el => io.observe(el));
  ioOnce = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; ioOnce.unobserve(el);
    if (el.dataset.count !== undefined) count(el);
    if (el.dataset.w !== undefined && el.tagName === 'B') el.style.width = el.dataset.w + '%';
    if (el.dataset.draw !== undefined) { el.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.2,.7,.1,1)'; el.style.strokeDashoffset = 0; }
  }), { threshold: .3 });
  $$('[data-count],.bars b[data-w],[data-draw]').forEach(el => ioOnce.observe(el));

  /* model cabinet */
  $$('[data-cab]').forEach(cab => cab.addEventListener('click', e => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    $$('[data-tab]', cab).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    $$('[data-pane]', cab).forEach(p => p.classList.toggle('on', p.dataset.pane === b.dataset.tab));
    if (innerWidth <= 1020) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }));

  /* semantic layer toggle */
  $$('.sl-dia').forEach(d => d.addEventListener('click', e => {
    const b = e.target.closest('.sl-toggle button'); if (!b) return;
    const m = b.dataset.mode; d.dataset.mode = m;
    $$('.sl-toggle button', d).forEach(x => x.classList.toggle('on', x === b));
    $$('[data-w][data-wo]', d).forEach(x => { x.textContent = m === 'with' ? x.dataset.w : x.dataset.wo; });
  }));

  /* sortable table */
  const tbl = $('#ragTbl');
  if (tbl) tbl.tHead.addEventListener('click', e => {
    const b = e.target.closest('button[data-col]'); if (!b) return;
    const i = +b.dataset.col, th = b.parentElement, cur = th.getAttribute('aria-sort');
    const dir = cur === 'descending' ? 'ascending' : cur === 'ascending' ? 'descending' : (i === 0 || i >= 5 ? 'ascending' : 'descending');
    $$('th', tbl.tHead).forEach(x => x.removeAttribute('aria-sort')); th.setAttribute('aria-sort', dir);
    const rows = [...tbl.tBodies[0].rows];
    rows.sort((a, c) => { const x = a.cells[i].dataset.v, y = c.cells[i].dataset.v; const d = i === 0 ? x.localeCompare(y) : x - y; return dir === 'ascending' ? d : -d; });
    rows.forEach(r => tbl.tBodies[0].appendChild(r));
  });

  /* join form: compose an email, store nothing */
  const f = $('#joinForm');
  if (f) {
    const v = n => f.elements[n].value.trim();
    const ok = () => { if (!v('name') || !/^\S+@\S+\.\S+$/.test(v('email'))) { toast('Please add your name and a valid email.'); (v('name') ? f.elements.email : f.elements.name).focus(); return false; } return true; };
    const body = () => `Name: ${v('name')}\nEmail: ${v('email')}\nJoining as: ${v('as')}\n\n${v('msg')}`;
    f.addEventListener('submit', e => {
      e.preventDefault(); if (!ok()) return;
      location.href = `mailto:${D.hr}?subject=${encodeURIComponent('PYXON AI Labs: ' + v('as').toLowerCase())}&body=${encodeURIComponent(body())}`;
      toast('If your email app did not open, use Copy the message.');
    });
    $('#joinCopy').addEventListener('click', () => {
      if (!ok()) return;
      const t = `To: ${D.hr}\n\n${body()}`, done = () => toast('Message copied. Paste it into an email to ' + D.hr);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done)); else fallbackCopy(t, done);
    });
  }
}
const count = el => {
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0);
  if (REDUCE) { el.textContent = to.toFixed(dec); return; }
  const t0 = performance.now(), dur = 1300;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = (to * e).toFixed(dec); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

/* ---------- global: copy, menu, scroll ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]');
  if (c) {
    const t = c.dataset.copy;
    const done = () => { c.textContent = 'Copied'; c.classList.add('ok'); toast('Copied to clipboard'); setTimeout(() => { c.textContent = 'Copy'; c.classList.remove('ok'); }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done)); else fallbackCopy(t, done);
  }
  /* same-hash clicks still scroll (hashchange does not fire) */
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); current === parse().r ? render() : 0; }
});
function fallbackCopy(t, done) { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) { toast('Select the text and copy it.'); } ta.remove(); }

const mnav = $('#mnav');
const closeMenu = () => { mnav.classList.remove('open'); document.body.style.overflow = ''; };
$('#burger').addEventListener('click', () => { mnav.classList.add('open'); document.body.style.overflow = 'hidden'; });
$('#mnavX').addEventListener('click', closeMenu);
mnav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); openPyxi(false); } });
$$('a[data-com]').forEach(a => { a.href = com(a.href); });

const hdr = $('#hdr');
let lastY = 0, ticking = false;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  hdr.classList.toggle('solid', y > 30);
  hdr.classList.toggle('hide', y > 500 && y > lastY + 4 && !mnav.classList.contains('open'));
  if (y < lastY - 4 || y < 500) hdr.classList.remove('hide');
  lastY = y;
  if (typeof hiWait !== 'undefined' && hiWait && y > vh * .6) { const fw = $('#filmWin'); if (!fw || fw.getBoundingClientRect().bottom < vh * .5) { hiWait = false; showHi(); } }
  const hs = $('.lab-hero');
  if (hs) hs.style.setProperty('--hp', REDUCE ? 0 : Math.max(0, Math.min(1, y / (hs.offsetHeight * .85))).toFixed(3));
  const rail = $('#rail');
  if (rail.children.length) {
    let act = 0;
    railItems.forEach((it, i) => { const s = $('#sec-' + it[0]); if (s && s.getBoundingClientRect().top < vh * .45) act = i; });
    [...rail.children].forEach((a, i) => { a.classList.toggle('on', i === act); a.classList.toggle('done', i < act); });
    rail.style.setProperty('--p', (act / (railItems.length - 1)).toFixed(3));
  }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

/* ---------- PYXI, the same guide as on pyxon.com ---------- */
const panel = $('#pyxiPanel'), hi = $('#pyxiHi'), pbtn = $('#pyxiBtn');
pbtn.innerHTML = REDUCE ? '<img src="assets/pyxi/pyxi-face.webp" alt="">' : '<video muted loop playsinline autoplay poster="assets/pyxi/pyxi-face.webp" src="assets/pyxi/pyxi-face.mp4"></video>';
const hiLines = {
  home: 'Hi, I am PYXI. This is where PYXON-Eye is researched. <b>Want the short tour?</b>',
  'semantic-layer': 'Your data stays put. Only its meaning travels. <b>Ask me where to go next.</b>',
  models: '1.5B parameters, ahead of giants. <b>Proud of this one.</b>',
  research: 'Every claim here starts as a paper. <b>Want the published ones?</b>',
  tools: 'All of this is free to run. <b>Shall I point you to one?</b>',
  team: 'There is a seat at the bench. <b>Is it yours?</b>'
};
const pyxiOpts = () => `
  ${D.videos.includes('pyxi') && !LITE ? '<div class="pyxi-vid"><video muted loop playsinline autoplay poster="assets/img/key-pyxi.webp" src="assets/video/pyxi-m.mp4"></video></div>' : ''}
  <h4>Hi, I am PYXI.</h4>
  <p class="small">The Labs is where PYXON-Eye is researched and measured. Where shall we go?</p>
  <div class="opts">
    <a href="#models">Show me the models ${arrow}</a>
    <a href="#semantic-layer">What is a semantic layer? ${arrow}</a>
    <a href="#research">Read the research ${arrow}</a>
    <a href="#tools">Free tools I can run today ${arrow}</a>
    <a href="#team-join">I want to join the Labs ${arrow}</a>
    <a href="${url('com')}" target="_blank" rel="noopener">Take me to PYXON.com ${extIc}</a>
  </div>`;
function openPyxi(on) { if (on) { panel.innerHTML = pyxiOpts(); hi.classList.remove('on'); } panel.classList.toggle('on', on); pbtn.setAttribute('aria-expanded', on); }
pbtn.addEventListener('click', () => openPyxi(!panel.classList.contains('on')));
panel.addEventListener('click', e => { if (e.target.closest('a')) openPyxi(false); });
document.addEventListener('click', e => { if (panel.classList.contains('on') && !e.target.closest('#pyxiDock')) openPyxi(false); });
let hiT;
let hiWait = false;
function showHi() { if ($('#filmWin.playing')) { clearTimeout(hiT); hiT = setTimeout(showHi, 6000); return; } if (!panel.classList.contains('on')) { hi.classList.add('on'); setTimeout(() => hi.classList.remove('on'), 7000); } }
/* On Home the greeting waits until the visitor has scrolled past the opening scene, so the first screen stays calm. */
function setPyxi(r) { clearTimeout(hiT); hi.classList.remove('on'); hi.innerHTML = hiLines[r] || hiLines.home; hiWait = r === 'home' && scrollY < innerHeight * .6; if (!hiWait) hiT = setTimeout(showHi, 2600); }
hi.addEventListener('click', () => openPyxi(true));

/* ---------- boot ---------- */
addEventListener('hashchange', render);
render();
const loader = $('#loader');
const hideLoader = () => loader.classList.add('done');
if (document.readyState === 'complete') setTimeout(hideLoader, 500); else { addEventListener('load', () => setTimeout(hideLoader, 500)); setTimeout(hideLoader, 2600); }
})();
