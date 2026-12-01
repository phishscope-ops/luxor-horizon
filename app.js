(() => {
'use strict';
const D = window.DATA;
const PHONE = '01283843104';
const WA_BASE = 'https://wa.me/201283843104?text=';
const WA_HELLO = WA_BASE + encodeURIComponent('Hello! I would like to plan a private trip in Luxor. Please send me a plan and a quote.');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const main = $('#main');
const state = { filter: 'all', picked: JSON.parse(localStorage.getItem('lht-picked') || '[]'), travelers: '2 people', date: '', pace: 'Balanced', chosen: ['Temples & tombs'] };
const savePicked = () => localStorage.setItem('lht-picked', JSON.stringify(state.picked));
const tourBy = s => D.tours.find(t => t.slug === s);
const img = (n, small) => `img/${n}${small ? '-s' : ''}.jpg`;
$('#navWa').href = WA_HELLO; $('#waFloat').href = WA_HELLO;

/* ---------- vector helpers ---------- */
const sunMark = `<svg class="sunmark" viewBox="-32 -32 64 64" aria-hidden="true"><circle r="13" fill="currentColor"/><g class="sm-rays" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.0 0.0L25.0 0.0M16.5 9.5L25.1 14.5M9.5 16.5L12.5 21.7M0.0 19.0L0.0 29.0M-9.5 16.5L-12.5 21.7M-16.5 9.5L-25.1 14.5M-19.0 0.0L-25.0 0.0M-16.5 -9.5L-25.1 -14.5M-9.5 -16.5L-12.5 -21.7M-0.0 -19.0L-0.0 -29.0M9.5 -16.5L12.5 -21.7M16.5 -9.5L25.1 -14.5"/></g></svg>`;
const hiero = `<svg class="hiero" viewBox="0 0 300 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h92"/><path d="M204 12h92"/><circle cx="150" cy="12" r="6"/><path d="M150 2v4M150 18v4M138 12h-3M165 12h-3M141 3l2 3M159 3l-2 3M141 21l2-3M159 21l-2-3"/><path d="M104 12l8-7 8 7-8 7zM180 12l8-7 8 7-8 7z"/></g></svg>`;
const waves = (c) => `<svg class="wave-div" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="${c}" d="M0 40C120 10 240 10 360 40s240 30 360 0 240-30 360 0 240 30 360 0V90H0Z"><animate attributeName="d" dur="14s" repeatCount="indefinite" values="M0 40C120 10 240 10 360 40s240 30 360 0 240-30 360 0 240 30 360 0V90H0Z;M0 30C120 55 240 55 360 30s240-30 360 0 240 30 360 5 240-20 360 5V90H0Z;M0 40C120 10 240 10 360 40s240 30 360 0 240-30 360 0 240 30 360 0V90H0Z"/></path></svg>`;
const icon = {
  crown: '<path d="M4 18h16M5 18l-1-9 5 4 3-7 3 7 5-4-1 9"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.500" cy="8.500" r="1.200"/>',
  chat: '<path d="M4 5h16v11H9l-5 4V5Z"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[k]}</svg>`;
const whyIcons = ['crown', 'eye', 'tag', 'chat'];

/* ---------- hero scene (SVG) ---------- */
function heroScene() {
  const stars = Array.from({ length: 70 }, (_, i) => {
    const x = (i * 211.7 % 1600), y = (i * 97.3 % 420) + 10, r = (i % 5 === 0 ? 1.8 : 1.1);
    return `<circle class="star" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" style="animation-delay:${(i % 9) * .4}s"/>`;
  }).join('');
  const balloon = (x, y, s, c1, c2, d) => `<g class="balloon" style="--d:${d}s;--s:${s}" transform="translate(${x} ${y}) scale(${s})"><g class="bob"><path d="M0 0c-34 0-56 26-56 54 0 30 22 48 40 62h32c18-14 40-32 40-62C56 26 34 0 0 0Z" fill="${c1}"/><path d="M0 0c-14 14-22 34-22 56 0 26 10 46 22 62 12-16 22-36 22-62C22 34 14 14 0 0Z" fill="${c2}"/><path d="M-16 116l8 24h16l8-24" fill="#3b2a1e"/><rect x="-9" y="140" width="18" height="12" rx="2" fill="#6b4a2f"/></g></g>`;
  return `<svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="skyTop" offset="0" stop-color="#2a3f7a"/><stop id="skyMid" offset=".55" stop-color="#d98a5e"/><stop id="skyBot" offset="1" stop-color="#f2a65a"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop id="riverTop" offset="0" stop-color="#2aa6a0"/><stop offset=".35" stop-color="#127b86"/><stop offset="1" stop-color="#0a3548"/></linearGradient>
    <linearGradient id="dune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2644"/><stop offset="1" stop-color="#0b1429"/></linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="1.200"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  <g id="stars" opacity="0" fill="#fff">${stars}</g>
  <g id="sunG" transform="translate(800 440)">
    <circle r="360" fill="url(#glow)"/>
    <g class="rays" stroke="#ffe2a0" stroke-width="2" opacity=".5" stroke-linecap="round">${Array.from({ length: 36 }, (_, i) => `<line x1="0" y1="-118" x2="0" y2="${i % 2 ? -150 : -190}" transform="rotate(${i * 10})"/>`).join('')}</g>
    <circle r="92" fill="#ffd27a"/><circle r="76" fill="#ffe7a8"/>
  </g>
  <g id="cloudsG" fill="#fff" opacity=".18"><ellipse cx="260" cy="210" rx="170" ry="16"/><ellipse cx="1240" cy="150" rx="230" ry="14"/><ellipse cx="900" cy="290" rx="150" ry="10"/></g>
  <g id="balloons">
    ${balloon(1180, 330, .55, '#e4572e', '#f3b13c', 9)}${balloon(1360, 200, .38, '#19A7A0', '#f4efe3', 11)}${balloon(300, 260, .46, '#f3b13c', '#b3263b', 10)}${balloon(520, 160, .3, '#f4efe3', '#e4572e', 12)}
  </g>
  <g id="farL" data-px="10"><path d="M0 560C120 520 220 480 340 500c110 18 150-30 260-20 100 8 130 50 240 36 120-16 160-60 290-52 120 8 160 46 260 40 80-5 130-30 210-22V640H0Z" fill="#33466f" opacity=".85"/><path d="M0 590C150 560 260 540 400 556s230 30 360 6c140-26 220-40 360-24s260 40 480 10V660H0Z" fill="#26375c"/></g>
  <g id="midL" data-px="22">
    <path d="M0 640h1600v80H0Z" fill="#1b2644"/>
    <g fill="#16203b">
      <path d="M520 690 548 452h196l24 238Z"/><path d="M532 452h224v18H532Z" fill="#1d2a4a"/>
      <path d="M832 690 856 452h196l28 238Z"/><path d="M844 452h224v18H844Z" fill="#1d2a4a"/>
      <path d="M770 690v-96h60v96Z" fill="#101a33"/>
      <path d="M1240 690 1260 330l20 360Z"/><path d="M1260 330l-6 26h12Z" fill="#e0a83a"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${130 + i * 40}" y="${600 - (i % 2) * 6}" width="18" height="90"/><rect x="${124 + i * 40}" y="${592 - (i % 2) * 6}" width="30" height="9"/>`).join('')}
      ${Array.from({ length: 5 }, (_, i) => `<rect x="${1330 + i * 44}" y="620" width="16" height="70"/>`).join('')}
    </g>
  </g>
  <g id="riverG" data-px="34">
    <path d="M0 700h1600v400H0Z" fill="url(#river)"/>
    <g fill="none" stroke="#bff2ee" stroke-width="2" stroke-linecap="round" opacity=".55">${Array.from({ length: 9 }, (_, i) => `<path class="wv" style="animation-delay:${-i * .7}s" d="M${40 + (i * 173) % 1400} ${722 + i * 18}q22 -10 44 0t44 0t44 0"/>`).join('')}</g>
    <ellipse id="glim" cx="800" cy="745" rx="46" ry="26" fill="#ffe7a8" opacity=".35" filter="url(#soft)"/><g id="felucca"><path d="M0 0l0-86 70 78Z" fill="#f4efe3"/><path d="M0 0l0-70-44 66Z" fill="#e8dcc0"/><path d="M-70 4h150l-22 16H-48Z" fill="#2c1d12"/></g>
  </g>
  <g id="nearL" data-px="52">
    <path d="M0 830c200-40 360-34 560-8s420 40 640-12c140-34 280-34 400-8V1100H0Z" fill="url(#dune)"/>
    <g fill="#0a1226"><g transform="translate(130 900) scale(1.1)"><path d="M-6 0C-10-90-4-170 6-250l12 0C10-170 16-90 14 0Z"/><path d="M12-250C40-300 90-290 150-230C90-262 50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C40-320 90-330 150-170C90-282 50-282 12-250Z" transform="rotate(-28 12 -250)"/><path d="M12-250C40-310 90-310 150-200C90-272 50-272 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-300 -90-290 -150-230C-90-262 -50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C-40-320 -90-330 -150-170C-90-282 -50-282 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-310 -90-310 -150-200C-90-272 -50-272 12-250Z" transform="rotate(-28 12 -250)"/></g><g transform="translate(210 920) scale(0.8)"><path d="M-6 0C-10-90-4-170 6-250l12 0C10-170 16-90 14 0Z"/><path d="M12-250C40-300 90-290 150-230C90-262 50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C40-320 90-330 150-170C90-282 50-282 12-250Z" transform="rotate(-28 12 -250)"/><path d="M12-250C40-310 90-310 150-200C90-272 50-272 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-300 -90-290 -150-230C-90-262 -50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C-40-320 -90-330 -150-170C-90-282 -50-282 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-310 -90-310 -150-200C-90-272 -50-272 12-250Z" transform="rotate(-28 12 -250)"/></g><g transform="translate(1470 905) scale(1.15)"><path d="M-6 0C-10-90-4-170 6-250l12 0C10-170 16-90 14 0Z"/><path d="M12-250C40-300 90-290 150-230C90-262 50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C40-320 90-330 150-170C90-282 50-282 12-250Z" transform="rotate(-28 12 -250)"/><path d="M12-250C40-310 90-310 150-200C90-272 50-272 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-300 -90-290 -150-230C-90-262 -50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C-40-320 -90-330 -150-170C-90-282 -50-282 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-310 -90-310 -150-200C-90-272 -50-272 12-250Z" transform="rotate(-28 12 -250)"/></g><g transform="translate(1390 925) scale(0.75)"><path d="M-6 0C-10-90-4-170 6-250l12 0C10-170 16-90 14 0Z"/><path d="M12-250C40-300 90-290 150-230C90-262 50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C40-320 90-330 150-170C90-282 50-282 12-250Z" transform="rotate(-28 12 -250)"/><path d="M12-250C40-310 90-310 150-200C90-272 50-272 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-300 -90-290 -150-230C-90-262 -50-262 12-250Z" transform="rotate(0 12 -250)"/><path d="M12-250C-40-320 -90-330 -150-170C-90-282 -50-282 12-250Z" transform="rotate(28 12 -250)"/><path d="M12-250C-40-310 -90-310 -150-200C-90-272 -50-272 12-250Z" transform="rotate(-28 12 -250)"/></g></g>
  </g>
  </svg>`;
}
const SKY = [
  { t: 0, top: [42, 63, 122], mid: [217, 138, 94], bot: [242, 166, 90] },
  { t: .5, top: [58, 123, 184], mid: [150, 190, 214], bot: [247, 208, 138] },
  { t: 1, top: [7, 20, 38], mid: [74, 40, 86], bot: [226, 98, 80] }
];
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
function skyAt(t) {
  const [A, B] = t < .5 ? [SKY[0], SKY[1]] : [SKY[1], SKY[2]];
  const k = t < .5 ? t / .5 : (t - .5) / .5;
  const f = n => `rgb(${mix(A[n], B[n], k).join(',')})`;
  return [f('top'), f('mid'), f('bot')];
}

/* ---------- views ---------- */
const card = t => {
  const on = state.picked.includes(t.slug);
  return `<article class="tcard reveal" data-slug="${t.slug}">
    <a class="tphoto" href="#/tour/${t.slug}" aria-label="${t.name}"><img src="${img(t.photo.src, true)}" alt="${t.photo.alt}" loading="lazy" width="700" height="466">${t.badge ? `<span class="badge">${t.badge}</span>` : ''}<span class="dur">${t.duration}</span></a>
    <div class="tbody">
      <p class="tcat">${t.catLabel}</p>
      <h3><a href="#/tour/${t.slug}">${t.name}</a></h3>
      <p class="tblurb">${t.blurb}</p>
      <ul class="chips">${t.includes.map(i => `<li>${i}</li>`).join('')}</ul>
      <div class="tfoot"><p class="price"><small>From</small> $${t.price}<span> per person</span></p>
      <button class="btn mini ${on ? 'ghost on' : ''}" data-add="${t.slug}" aria-pressed="${on}">${on ? 'Added' : 'Add to trip'}</button></div>
    </div></article>`;
};
const tourGrid = () => D.tours.filter(t => state.filter === 'all' || t.cat === state.filter).map(card).join('');

function homeView() {
  const ff = D.filters.map(f => `<button class="fbtn ${state.filter === f.value ? 'on' : ''}" data-f="${f.value}">${f.label}</button>`).join('');
  const marquee = ['Karnak', 'Valley of the Kings', 'Hatshepsut', 'Luxor Temple', 'Colossi of Memnon', 'Dendera', 'Abu Simbel', 'Philae', 'Edfu', 'Kom Ombo'];
  const m = marquee.concat(marquee).map(x => `<span>${x}</span><i></i>`).join('');
  return `
  <section class="hero" id="hero"><div class="hero-pin">
    ${heroScene()}
    <canvas class="hero3d" aria-hidden="true"></canvas>
    <div class="hero-copy">
      <p class="kicker">Private tours in Luxor, Egypt</p>
      <h1 aria-label="Luxor, as the sun sees it.">${'Luxor, as the sun sees it.'.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}&nbsp;</span>`).join('')}</h1></div>
    <div class="hero-base">
      <p class="sub">Every tour private. Every guide a licensed Egyptologist. Every price printed on the card.</p>
      <div class="cta"><a class="btn gold" href="#/plan" data-go="plan">Plan my trip</a><a class="btn glass" href="#/tours" data-go="tours">Browse the tours</a></div>
    </div>
    <div class="hero-stats"><div><b>100% private</b><span>No groups, no merged bookings</span></div><div><b>Sunrise starts</b><span>Sites before the buses arrive</span></div><div><b>24/7 line</b><span>A human in Luxor, on WhatsApp</span></div></div>
    <div class="scrollcue" aria-hidden="true"><i></i></div>
    <div class="hero-fade"></div>
  </div></section>
  <div class="ribbon" aria-hidden="true"><div class="track">${m}</div></div>

  <section class="sec" id="tours"><div class="wrap">
    <header class="sh reveal">${sunMark}<h2>Pick a day. The price is already on it.</h2><p>Half days, full days and sails, each with its own page, photos and per-person price. Open one to see the day hour by hour, or add it straight to your trip.</p></header>
    <div class="filters reveal" role="group" aria-label="Filter tours">${ff}</div>
    <div class="grid" id="grid">${tourGrid()}</div>
    <p class="fine reveal">Sample rates, per person, benchmarked against Luxor operators in November 2026.</p>
  </div></section>

  <section class="sec dark why" id="why">${waves('#f6f4ef')}<div class="wrap">
    <header class="sh reveal">${sunMark}<h2>What booking with us feels like</h2></header>
    <div class="whys">${D.whyItems.map((w, i) => `<div class="why reveal" style="--d:${i * .08}s"><span class="wi">${ic(whyIcons[i])}</span><h3>${w.title}</h3><p>${w.line}</p></div>`).join('')}</div>
    <div class="count reveal"><div><b data-n="9">0</b><span>private tours</span></div><div><b data-n="6">0</b><span>languages with a guide</span></div><div><b data-n="48" data-suf="h">0</b><span>free cancellation window</span></div><div><b data-n="24" data-suf="/7">0</b><span>WhatsApp line</span></div></div>
  </div></section>

  <section class="sec steps"><div class="wrap">
    <header class="sh reveal">${sunMark}<h2>Three steps. No forms that vanish.</h2></header>
    <ol class="stepper">
      <li class="reveal"><span class="sn">1</span><h3>Tell us what you love</h3><p>Your dates and interests, here or on WhatsApp.</p></li>
      <li class="reveal" style="--d:.1s"><span class="sn">2</span><h3>Get a day-by-day plan</h3><p>One clear price, usually within a few hours.</p></li>
      <li class="reveal" style="--d:.2s"><span class="sn">3</span><h3>Meet your guide</h3><p>A small deposit holds the date. Your guide meets you at the hotel, name sign and all.</p></li>
    </ol>
  </div></section>

  <section class="sec reviews"><div class="wrap">
    <header class="sh reveal">${sunMark}<h2>What guests say</h2></header>
    <div class="rgrid">${D.sampleReviews.map((r, i) => `<figure class="rev reveal" style="--d:${i * .1}s"><div class="stars" aria-label="5 stars">★★★★★</div><blockquote>${r.text}</blockquote><figcaption>${r.name}<span>${r.place}</span></figcaption></figure>`).join('')}</div>
    <p class="fine reveal">Sample cards. Connect the operator's live Tripadvisor or Google reviews here so every quote is real and dated.</p>
  </div></section>

  <section class="sec know"><div class="wrap two">
    <header class="sh left reveal"><h2>Luxor, honestly</h2><p>What to expect before you book.</p></header>
    <dl class="facts reveal">
      <div><dt>Best months</dt><dd>October to April, days around 20 to 30°C</dd></div>
      <div><dt>Summer</dt><dd>June to August passes 40°C by midday, so we tour at sunrise</dd></div>
      <div><dt>Balloon mornings</dt><dd>Pickup about 4:30 am, wheels up at sunrise</dd></div>
      <div><dt>Special tombs</dt><dd>Tutankhamun and Nefertari tickets are extra, bought at the gate</dd></div>
      <div><dt>What to wear</dt><dd>Light layers, a hat, and shoes you can walk on sand in</dd></div>
    </dl>
  </div></section>

  <section class="sec dark plan" id="plan">${waves('#f6f4ef')}<div class="wrap two">
    <header class="sh left reveal"><h2>Build your trip. Send it your way.</h2><p>Pick tours, travelers and pace. We turn it into a message you can send on WhatsApp. Nothing is sent until you tap Send.</p>
      <div class="picked" id="picked"></div></header>
    <form class="builder reveal" id="builder" onsubmit="return false">
      <fieldset><legend>Travelers</legend><div class="opts" data-k="travelers">${['Just me', '2 people', '3 to 5', '6 or more'].map(v => `<button type="button" class="opt ${state.travelers === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></fieldset>
      <label class="fld"><span>Rough arrival date</span><input id="date" type="text" placeholder="e.g. 14 February" value="${state.date}"></label>
      <fieldset><legend>Pace</legend><div class="opts" data-k="pace">${['Relaxed', 'Balanced', 'Packed'].map(v => `<button type="button" class="opt ${state.pace === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></fieldset>
      <fieldset><legend>Interests</legend><div class="opts multi" data-k="chosen">${D.interests.map(v => `<button type="button" class="opt ${state.chosen.includes(v) ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></fieldset>
      <div class="preview"><p class="pl">Your message</p><pre id="preview"></pre></div>
      <div class="cta"><a class="btn gold" id="sendWa" target="_blank" rel="noopener">Open in WhatsApp</a><button type="button" class="btn glass" id="copyMsg">Copy the message</button></div>
    </form>
  </div></section>

  <section class="sec" id="faq"><div class="wrap narrow">
    <header class="sh reveal">${sunMark}<h2>Asked every week</h2></header>
    <div class="faq">${D.faqs.map(f => `<details class="reveal"><summary>${f.q}<i></i></summary><div><p>${f.a}</p></div></details>`).join('')}</div>
  </div></section>
  ${footer()}`;
}

function tourView(t) {
  const i = D.tours.indexOf(t), prev = D.tours[(i + D.tours.length - 1) % D.tours.length], next = D.tours[(i + 1) % D.tours.length];
  const on = state.picked.includes(t.slug);
  const msg = encodeURIComponent(`Hello! I would like to book: ${t.name}. Please send me availability and a quote.`);
  return `
  <section class="thero"><img src="${img(t.photo.src)}" alt="${t.photo.alt}" fetchpriority="high"><div class="tshade"></div>
    <div class="wrap tcopy"><a class="back" href="#/tours" data-go="tours">‹ All tours</a><p class="kicker">${t.catLabel} · ${t.duration}</p><h1>${t.name}</h1><p class="sub">${t.blurb}</p></div></section>
  <section class="sec tight"><div class="wrap tgrid">
    <div class="tmain">
      <h2 class="reveal">How the day goes</h2>
      <ol class="timeline" id="timeline"><span class="tl-line"><i id="tlFill"></i></span>${t.experience.map((e, n) => `<li class="reveal" style="--d:${n * .05}s"><span class="dot"></span><b>${e.time}</b><p>${e.line}</p></li>`).join('')}</ol>
      <h2 class="reveal">Photos</h2>
      <div class="gal reveal">${t.gallery.map((g, n) => `<button class="gi" data-lb="${img(g.src)}" data-alt="${g.alt}"><img src="${img(g.src, true)}" alt="${g.alt}" loading="lazy"></button>`).join('')}</div>
      <h2 class="reveal">What is included</h2>
      <ul class="svc reveal">${t.services.map(s => `<li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10.500l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>${s}</li>`).join('')}</ul>
      ${t.note ? `<aside class="note reveal"><b>${t.note.title}</b><p>${t.note.body}</p></aside>` : ''}
    </div>
    <aside class="tside"><div class="book">
      <p class="price big"><small>From</small> $${t.price}<span> per person</span></p>
      <ul class="chips">${t.includes.map(x => `<li>${x}</li>`).join('')}</ul>
      <a class="btn gold full" target="_blank" rel="noopener" href="${WA_BASE}${msg}">Ask about this tour</a>
      <button class="btn ghost full ${on ? 'on' : ''}" data-add="${t.slug}" aria-pressed="${on}">${on ? 'Added to your trip' : 'Add to trip'}</button>
      <p class="fine">Free cancellation up to 48 hours before. Private guide and car.</p>
    </div></aside>
  </div></section>
  <section class="sec tight pn"><div class="wrap"><a href="#/tour/${prev.slug}"><small>Previous</small>${prev.name}</a><a href="#/tour/${next.slug}" class="r"><small>Next</small>${next.name}</a></div></section>
  ${footer()}`;
}

function footer() {
  const cr = Object.entries(D.credits).map(([k, v]) => `<li><a href="${v.url}" target="_blank" rel="noopener">${k.replace(/-/g, ' ')}</a>: ${v.artist}, ${v.license}</li>`).join('');
  return `<footer class="foot">${waves('#071426')}<div class="fbody"><div class="wrap fgrid">
    <div><p class="fbrand">Luxor Horizon Tours</p><p>Private tours in Luxor, Egypt. Based on the East Bank.</p><p class="fine">Demo site. The company identity, email, prices, reviews and licence details are placeholders for the operator to confirm. Nothing is booked or sent from this site.</p></div>
    <div><p class="fh">Talk to us in Luxor</p><p class="phone"><bdi>${PHONE}</bdi></p><p><a class="btn gold" target="_blank" rel="noopener" href="${WA_HELLO}">WhatsApp</a> <a class="btn glass" href="tel:+201283843104">Call</a></p></div>
    <details class="creds"><summary>Photo credits</summary><ul>${cr}</ul></details>
  </div></div></footer>`;
}

/* ---------- behaviors ---------- */
let cleanup = [];
function onScroll(fn) { addEventListener('scroll', fn, { passive: true }); cleanup.push(() => removeEventListener('scroll', fn)); fn(); }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function initHero() {
  const hero = $('#hero'); if (!hero) return;
  const svg = $('.scene', hero), sun = $('#sunG'), stars = $('#stars'), copy = $('.hero-copy', hero), base = $('.hero-base', hero), stats = $('.hero-stats', hero);
  const stops = [$('#skyTop'), $('#skyMid'), $('#skyBot')], rTop = $('#riverTop'), glim = $('#glim');
  const px = $$('[data-px]', hero), balloons = $('#balloons'), felucca = $('#felucca'), cloud = $('#cloudsG');
  let mx = 0;
  const frame = () => {
    const r = hero.getBoundingClientRect();
    const p = reduce ? 0 : clamp(-r.top / (r.height - innerHeight));
    const sk = skyAt(p); sk.forEach((c, i) => stops[i].setAttribute('stop-color', c)); rTop.setAttribute('stop-color', sk[2]); glim.setAttribute('opacity', (.22 - p * .2).toFixed(2)); glim.setAttribute('cx', 800 + mx * -12);
    sun.setAttribute('transform', `translate(${800 + mx * -12} ${440 + p * 300}) scale(${1 + p * .18})`);
    stars.setAttribute('opacity', clamp((p - .55) / .35).toFixed(2));
    px.forEach(g => { const k = +g.dataset.px; g.setAttribute('transform', `translate(${(mx * k * .6).toFixed(1)} ${(-p * k * 1.6).toFixed(1)})`); });
    balloons.setAttribute('transform', `translate(${mx * 14} ${-p * 260})`);
    cloud.setAttribute('transform', `translate(${p * -120 + mx * 6} 0)`);
    copy.style.opacity = clamp(1 - p * 2.1); copy.style.transform = `translateY(${-p * 80}px)`;
    base.style.opacity = clamp(1 - p * 2.4); stats.style.opacity = clamp(1 - p * 2.6);
    $('.scrollcue', hero).style.opacity = clamp(1 - p * 6);
  };
  onScroll(frame);
  const mm = e => { mx = (e.clientX / innerWidth - .5) * 2; frame(); };
  if (!reduce) { addEventListener('pointermove', mm, { passive: true }); cleanup.push(() => removeEventListener('pointermove', mm)); }
  // felucca drift
  if (!reduce) {
    let t0 = performance.now(), raf;
    const loop = now => { const k = ((now - t0) / 1000 / 46) % 1; felucca.setAttribute('transform', `translate(${-140 + k * 1900} ${790 + Math.sin(now / 900) * 3})`); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); cleanup.push(() => cancelAnimationFrame(raf));
  } else felucca.setAttribute('transform', 'translate(560 790)');
  if (window.initHero3D) initHero3D(document.querySelector('#hero .hero3d'), { colors: ['#e0a83a', '#19a7a0', '#f2a65a'], count: 70, spin: 0.00009, opacity: 0.5, shape: false });
}

function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  els.forEach(e => io.observe(e)); cleanup.push(() => io.disconnect());
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const n = +e.target.dataset.n, suf = e.target.dataset.suf || '', t0 = performance.now();
    const step = now => { const k = clamp((now - t0) / 1400), v = Math.round(n * (1 - Math.pow(1 - k, 3))); e.target.textContent = v + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-n]').forEach(e => cio.observe(e)); cleanup.push(() => cio.disconnect());
}
if (reduce) document.documentElement.classList.add('reduce');

function initTimeline() {
  const tl = $('#timeline'); if (!tl) return;
  const fill = $('#tlFill');
  onScroll(() => { const r = tl.getBoundingClientRect(); fill.style.height = (clamp((innerHeight * .6 - r.top) / r.height) * 100) + '%'; });
}

function msgText() {
  const picked = state.picked.map(tourBy).filter(Boolean);
  const l = ['Hello! I would like to plan a private trip in Luxor.'];
  if (picked.length) l.push('Tours I have in mind: ' + picked.map(t => t.name).join(' · '));
  l.push('Travelers: ' + state.travelers);
  if (state.date.trim()) l.push('Arrival: around ' + state.date.trim());
  l.push('Pace: ' + state.pace);
  if (state.chosen.length) l.push('Interests: ' + state.chosen.join(', '));
  l.push('Please send me a plan and a quote.');
  return l.join('\n');
}
function refreshBuilder() {
  const pv = $('#preview'); if (!pv) return;
  pv.textContent = msgText(); $('#sendWa').href = WA_BASE + encodeURIComponent(msgText());
  const pk = $('#picked');
  pk.innerHTML = state.picked.length ? state.picked.map(tourBy).filter(Boolean).map(t => `<button class="chip-x" data-add="${t.slug}">${t.name} ×</button>`).join('') : '<p class="fine">No tours added yet. Tap "Add to trip" on any tour.</p>';
}
function refreshAddButtons() {
  $$('[data-add]').forEach(b => {
    if (b.classList.contains('chip-x')) return;
    const on = state.picked.includes(b.dataset.add), big = b.classList.contains('full');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    b.textContent = on ? (big ? 'Added to your trip' : 'Added') : 'Add to trip';
  });
  const c = $('#tripCount'); if (c) c.textContent = state.picked.length;
}

document.addEventListener('click', e => {
  const t = e.target.closest('button, a'); if (!t) return;
  if (t.dataset.add) { const s = t.dataset.add; state.picked = state.picked.includes(s) ? state.picked.filter(x => x !== s) : [...state.picked, s]; savePicked(); refreshAddButtons(); refreshBuilder(); return; }
  if (t.dataset.f) { state.filter = t.dataset.f; $$('.fbtn').forEach(b => b.classList.toggle('on', b === t)); const g = $('#grid'); g.innerHTML = tourGrid(); $$('.reveal', g).forEach(x => x.classList.add('in')); return; }
  if (t.classList.contains('opt')) {
    const k = t.parentElement.dataset.k, v = t.dataset.v;
    if (k === 'chosen') state.chosen = state.chosen.includes(v) ? state.chosen.filter(x => x !== v) : [...state.chosen, v]; else state[k] = v;
    $$('.opt', t.parentElement).forEach(o => o.classList.toggle('on', k === 'chosen' ? state.chosen.includes(o.dataset.v) : o.dataset.v === state[k]));
    refreshBuilder(); return;
  }
  if (t.id === 'copyMsg') { navigator.clipboard?.writeText(msgText()).then(() => { t.textContent = 'Copied'; setTimeout(() => t.textContent = 'Copy the message', 1800); }); return; }
  if (t.dataset.lb) { const lb = $('#lb'); $('img', lb).src = t.dataset.lb; $('img', lb).alt = t.dataset.alt; $('p', lb).textContent = t.dataset.alt; lb.hidden = false; return; }
  if (t.closest('#lb') && (t.classList.contains('lb-x') || t === $('#lb'))) { $('#lb').hidden = true; return; }
  if (t.dataset.go) { e.preventDefault(); goSection(t.dataset.go); $('#nav').classList.remove('open'); return; }
});
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb' || e.target.className === 'lb-x') e.currentTarget.hidden = true; });
addEventListener('keydown', e => { if (e.key === 'Escape') $('#lb').hidden = true; });
document.addEventListener('input', e => { if (e.target.id === 'date') { state.date = e.target.value; refreshBuilder(); } });
$('#burger').addEventListener('click', () => { const n = $('#nav'); const o = n.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
addEventListener('scroll', () => $('#nav').classList.toggle('solid', scrollY > 40 || location.hash.startsWith('#/tour')), { passive: true });

function goSection(id) {
  const route = location.hash;
  const scroll = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); };
  if (route.startsWith('#/tour/')) { location.hash = '#/'; setTimeout(scroll, 60); } else scroll();
}

/* ---------- router ---------- */
function render() {
  cleanup.forEach(f => f()); cleanup = [];
  const h = location.hash || '#/';
  const m = h.match(/^#\/tour\/([\w-]+)/);
  const t = m && tourBy(m[1]);
  document.title = t ? `${t.name} | Luxor Horizon Tours` : 'Luxor Horizon Tours | Private tours in Luxor with Egyptologist guides';
  main.innerHTML = t ? tourView(t) : homeView();
  document.body.dataset.view = t ? 'tour' : 'home';
  $('#nav').classList.toggle('solid', !!t || scrollY > 40);
  if (t || !['#/tours', '#/why', '#/plan', '#/faq'].includes(h)) scrollTo(0, 0);
  initReveal(); initHero(); initTimeline(); refreshBuilder(); refreshAddButtons();
  const sec = { '#/tours': 'tours', '#/why': 'why', '#/plan': 'plan', '#/faq': 'faq' }[h];
  if (sec && !t) requestAnimationFrame(() => document.getElementById(sec)?.scrollIntoView());
}
addEventListener('hashchange', render);
render();
})();
