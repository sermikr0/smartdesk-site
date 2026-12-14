import { icon } from './icons.mjs';
import * as mock from './mockups.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MOCKS = { view: mock.viewer, rec: mock.recordings, policy: mock.policy, tools: mock.tools, logs: mock.logs };

export function page(t, { langs, config, ver, year }) {
  const brand = `<a class="brand" href="${t.path}" aria-label="SmartDesk"><img src="/assets/logo.svg" alt="" width="34" height="34"><span>Smart<em>Desk</em></span></a>`;
  const links = [
    ['#tour', t.nav.tour],
    ['#capabilities', t.nav.features],
    ['#how', t.nav.how],
    ['#security', t.nav.security],
    ['#licensing', t.nav.licensing],
    ['#faq', t.nav.faq],
  ];
  const langSwitch = (cls) =>
    `<div class="lang ${cls}" role="group" aria-label="Language">${icon('globe')}${langs
      .map((l) => `<a href="${l.path}" hreflang="${l.lang}" lang="${l.lang}"${l.lang === t.lang ? ' aria-current="true"' : ''} title="${esc(l.name)}">${l.short}</a>`)
      .join('')}</div>`;
  const head = (s) => `<div class="sec-head reveal"><span class="kicker">${esc(s.kicker)}</span><h2>${esc(s.title)}</h2>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}</div>`;
  const origin = (config.siteUrl || '').replace(/\/$/, '');
  const abs = (p) => (origin ? origin + p : p);
  const tg = (config.telegram || '').replace(/^@/, '');
  const reach = (cls) =>
    config.contactEmail || tg
      ? `<div class="${cls}">${config.contactEmail ? `<a href="mailto:${esc(config.contactEmail)}">${icon('mail')}<span><small>Email</small><b>${esc(config.contactEmail)}</b></span></a>` : ''}${
          tg ? `<a href="https://t.me/${esc(tg)}" target="_blank" rel="noopener">${icon('send')}<span><small>Telegram</small><b>@${esc(tg)}</b></span></a>` : ''
        }</div>`
      : '';
  const d = t.how.diagram;
  const f = t.contact.form;

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<meta name="theme-color" content="#D4152B">
${origin ? `<link rel="canonical" href="${abs(t.path)}">` : ''}
${langs.map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${abs(l.path)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${abs('/')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SmartDesk">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:image" content="${abs('/assets/og.png')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/logo-app.png">
<link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${ver}">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SmartDesk',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows 10, Windows 11, Windows Server',
    description: t.meta.description,
    offers: { '@type': 'Offer', price: '3000', priceCurrency: 'USD' },
  })}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.nav.tour)}</a>
<header class="hdr" id="hdr">
<div class="wrap hdr-in">
${brand}
<nav class="nav" aria-label="Primary">${links.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav>
<div class="hdr-end">${langSwitch('lang-top')}<a class="btn btn-pri btn-sm" href="#contact">${esc(t.nav.cta)}</a>
<button class="burger" id="burger" aria-label="${esc(t.nav.menu)}" aria-expanded="false" aria-controls="mnav">${icon('menu', 'i-open')}${icon('close', 'i-close')}</button></div>
</div>
<div class="mnav" id="mnav" hidden>${links.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}${langSwitch('lang-m')}<a class="btn btn-pri" href="#contact">${esc(t.nav.cta)}</a></div>
</header>

<main id="main">
<section class="hero">
<div class="hero-bg" aria-hidden="true"></div>
<div class="wrap hero-in">
<span class="eyebrow"><i></i>${esc(t.hero.eyebrow)}</span>
<h1>${t.hero.h1a.split(/(?<=\.)\s+/).map((x) => `<span class="ln">${esc(x)}</span>`).join(' ')} <span class="hl">${esc(t.hero.h1b)}</span></h1>
<p class="lead">${esc(t.hero.sub)}</p>
<div class="cta-row"><a class="btn btn-pri btn-lg" href="#contact">${esc(t.hero.cta1)}${icon('arrow')}</a><a class="btn btn-ghost btn-lg" href="#tour">${esc(t.hero.cta2)}</a></div>
<ul class="checks">${t.hero.checks.map((c) => `<li>${icon('check')}${esc(c)}</li>`).join('')}</ul>
</div>
<div class="wrap"><div class="hero-shot"><div class="fit" aria-hidden="true">${mock.dashboard()}</div></div></div>
</section>

<section class="facts" aria-label="Key facts"><div class="wrap facts-in">${t.facts
    .map((x) => `<div class="fact reveal"><strong>${esc(x.v)}</strong><span>${esc(x.l)}</span></div>`)
    .join('')}</div></section>

<section class="sec" id="capabilities"><div class="wrap">
${head(t.core)}
<div class="core">${t.core.items
    .map(
      (x, i) =>
        `<article class="cc reveal${i < 2 ? ' cc-dark' : ''}"><div class="cc-top"><span class="cc-i">${icon(x.icon)}</span><span class="cc-n">${String(i + 1).padStart(2, '0')}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><span class="cc-tag"><i></i>${esc(x.tag)}</span></article>`
    )
    .join('')}</div>
</div></section>

<section class="sec sec-soft" id="tour"><div class="wrap wrap-wide">
${head(t.tour)}
<div class="tour reveal">
<div class="tour-tabs" role="tablist" aria-label="${esc(t.tour.kicker)}">${t.tour.tabs
    .map(
      (tab, i) => `<div class="tab-item${i === 0 ? ' on' : ''}" role="presentation"><button class="tab" role="tab" id="tab-${tab.id}" aria-selected="${i === 0}" aria-controls="panel-${tab.id}" tabindex="${i === 0 ? 0 : -1}">
<span class="tab-i">${icon(tab.icon)}</span><span class="tab-t"><b>${esc(tab.title)}</b><span>${esc(tab.desc)}</span></span></button>
<ul>${tab.bullets.map((b) => `<li>${icon('check')}${esc(b)}</li>`).join('')}</ul></div>`
    )
    .join('')}</div>
<div class="tour-view">${t.tour.tabs
    .map((tab, i) => `<div class="panel" role="tabpanel" id="panel-${tab.id}" aria-labelledby="tab-${tab.id}"${i === 0 ? '' : ' hidden'}><div class="fit" aria-hidden="true">${MOCKS[tab.id]()}</div><div class="panel-info"><p>${esc(tab.desc)}</p><ul>${tab.bullets.map((b) => `<li>${icon('check')}${esc(b)}</li>`).join('')}</ul></div></div>`)
    .join('')}<p class="tour-note">${esc(t.tour.note)}</p></div>
</div>
</div></section>

<section class="sec" id="features"><div class="wrap">
${head(t.features)}
<div class="grid3">${t.features.items
    .map((x) => `<article class="card reveal"><span class="card-i">${icon(x.icon)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`)
    .join('')}</div>
</div></section>

<section class="sec sec-soft" id="how"><div class="wrap">
${head(t.how)}
<ol class="steps">${t.how.steps
    .map((s, i) => `<li class="step reveal"><span class="step-n">${i + 1}</span><span class="step-i">${icon(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)
    .join('')}</ol>
<div class="arch reveal" role="img" aria-label="${esc(d.network)}: ${esc(d.agents)} → ${esc(d.console)} → ${esc(d.storage)}">
<span class="arch-tag">${icon('lock')}${esc(d.network)}</span>
<div class="arch-row">
<div class="arch-node"><div class="arch-pcs"><span>${icon('monitor')}</span><span>${icon('monitor')}</span><span>${icon('monitor')}</span></div><b>${esc(d.agents)}</b><small>${esc(d.agentsSub)}</small></div>
<div class="arch-link"><span>${esc(d.port)}</span><i></i></div>
<div class="arch-node main"><div class="arch-logo"><img src="/assets/logo.svg" alt="" width="44" height="44"></div><b>${esc(d.console)}</b><small>${esc(d.consoleSub)}</small></div>
<div class="arch-link"><i></i></div>
<div class="arch-node"><div class="arch-pcs one"><span>${icon('storage')}</span></div><b>${esc(d.storage)}</b><small>${esc(d.storageSub)}</small></div>
</div>
<p class="arch-foot">${icon('nocloud')}${esc(d.nocloud)}</p>
</div>
</div></section>

<section class="sec sec-dark" id="security"><div class="wrap">
${head(t.security)}
<div class="grid3">${t.security.items
    .map((x) => `<article class="card card-dark reveal"><span class="card-i">${icon(x.icon)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`)
    .join('')}</div>
<p class="legal reveal">${icon('globe')}<span>${esc(t.security.note)}</span></p>
</div></section>

<section class="sec" id="licensing"><div class="wrap">
${head(t.licensing)}
<div class="lic reveal">
<div class="lic-main"><h3>${esc(t.licensing.includedTitle)}</h3><ul class="ticks">${t.licensing.included.map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('')}</ul></div>
<div class="lic-side"><span class="price-l">${icon('key')}${esc(t.licensing.priceLabel)}</span><div class="price"><strong>${esc(t.licensing.price)}</strong><span>${esc(t.licensing.per)}</span></div><p>${esc(t.licensing.note)}</p><a class="btn btn-pri btn-lg" href="#contact">${esc(t.licensing.cta)}${icon('arrow')}</a></div>
</div>
<div class="req reveal" id="requirements"><h3>${icon('panes')}${esc(t.licensing.reqTitle)}</h3><dl>${t.licensing.reqs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
</div></section>

<section class="sec sec-soft" id="faq"><div class="wrap wrap-narrow">
${head(t.faq)}
<div class="faq">${t.faq.items.map((x) => `<details class="reveal"><summary><span>${esc(x.q)}</span>${icon('chevron')}</summary><p>${esc(x.a)}</p></details>`).join('')}</div>
</div></section>

<section class="sec" id="contact"><div class="wrap contact">
<div class="contact-text reveal"><span class="kicker">${esc(t.contact.kicker)}</span><h2>${esc(t.contact.title)}</h2><p>${esc(t.contact.sub)}</p>
<ul class="ticks">${t.contact.points.map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('')}</ul>
${reach('reach')}</div>
<form class="form reveal" id="lead" novalidate data-ok="${esc(f.ok)}" data-err="${esc(f.err)}" data-invalid="${esc(f.invalid)}" data-sending="${esc(f.sending)}">
<input type="hidden" name="lang" value="${t.lang}">
<div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<div class="row2"><label><span>${esc(f.name)}</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
<label><span>${esc(f.email)}</span><input type="email" name="email" required maxlength="160" autocomplete="email"></label></div>
<div class="row2"><label><span>${esc(f.company)}</span><input type="text" name="company" required maxlength="160" autocomplete="organization"></label>
<label><span>${esc(f.size)}</span><span class="selbox"><select name="size">${f.sizes.map((s) => `<option>${esc(s)}</option>`).join('')}</select>${icon('chevron')}</span></label></div>
<label><span>${esc(f.message)}</span><textarea name="message" rows="4" maxlength="2000"></textarea></label>
<button class="btn btn-pri btn-lg" type="submit">${icon('send')}<span>${esc(f.submit)}</span></button>
<p class="form-msg" id="lead-msg" role="status" aria-live="polite"></p>
<p class="form-note">${icon('lock')}${esc(f.privacy)}</p>
</form>
</div></section>
</main>

<footer class="ftr"><div class="wrap ftr-in">
<div class="ftr-brand">${brand}<p>${esc(t.footer.tagline)}</p>${reach('reach reach-f')}${langSwitch('lang-f')}</div>
<div class="ftr-col"><b>${esc(t.footer.product)}</b>${links.slice(0, 4).map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}</div>
<div class="ftr-col"><b>${esc(t.footer.company)}</b><a href="#licensing">${esc(t.nav.licensing)}</a><a href="#requirements">${esc(t.footer.requirements)}</a><a href="#faq">${esc(t.nav.faq)}</a><a href="#contact">${esc(t.footer.contact)}</a></div>
</div>
<div class="wrap ftr-bot"><span>© ${year} ${esc(config.legalName || 'SmartDesk')}. ${esc(t.footer.rights)}</span><a href="#main">${esc(t.footer.top)} ↑</a></div>
</footer>
<script src="/assets/app.js?v=${ver}" defer></script>
</body>
</html>
`;
}
