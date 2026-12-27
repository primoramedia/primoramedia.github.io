/* PRIMORA MEDIA — rendering, routing and interactions. Content lives in js/content.js. */
(function () {
  'use strict';

  const P = window.PRIMORA;
  if (!P) return;

  const doc = document;
  const root = doc.documentElement;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));

  const header = $('#site-header');
  const main = $('#main');
  const footer = $('#site-footer');
  const menu = $('#menu');
  const indexNav = $('#side-index');

  const CAPS = P.capabilityIds;
  const CONTACT = (P.config && P.config.contact) || {};
  const shownBrands = () => P.brands.filter((b) => b.show !== false);
  const SECTIONS = ['home', 'brands', 'challenges', 'method', 'intelligence', 'thinking', 'formats', 'capabilities', 'about', 'credentials', 'contact']
    .filter((id) => id !== 'brands' || shownBrands().length);
  const NAV = ['about', 'capabilities', 'brands', 'method'];
  const VIEWS = ['brief', 'confidential', 'privacy'];
  /* addresses used by earlier versions of the site keep working */
  const ALIAS = { expertise: 'capabilities', approach: 'method', partnership: 'about', production: 'formats', content: 'formats' };
  /* Concept imagery. Every picture shows a part of how the work is made; none shows a client campaign. */
  const IMG = {
    cam: { file: 'bts-cam.jpg', w: 880, h: 1100 },
    board: { file: 'board.jpg', w: 960, h: 1200 },
    share: { file: 'share.jpg', w: 880, h: 1100 }
  };
  /* one 9:16 concept frame per content format, in the order of i18n.*.formats.items */
  const FORMAT_IMG = ['fmt-education.jpg', 'fmt-creator.jpg', 'fmt-problem.jpg', 'fmt-response.jpg', 'fmt-lifestyle.jpg', 'fmt-brand.jpg', 'fmt-demo.jpg'];
  /* what each stage of the method shows beside its text: a picture, or a small specimen of the worked example */
  const STAGE_VIS = [{ mini: 'map', lens: 0 }, { img: 'board' }, { img: 'cam' }, { mini: 'test', lens: 2 }, { img: 'share' }];
  const DEMO = P.demo;
  const BRANDS_X = ['A', 'B', 'C', 'D'];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 900px)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
  const stop = (html) => html.replace(/\.(<\/em>)?$/, (m, em) => (em || '') + '<span class="stop">.</span>');
  const lines = (arr) => arr.map((l) => '<span class="line"><span class="line__in">' + stop(fmt(l)) + '</span></span>').join('');
  const num = (id) => String(SECTIONS.indexOf(id) + 1).padStart(2, '0');
  const two = (n) => String(n).padStart(2, '0');
  const trim = (s) => String(s == null ? '' : s).trim();

  const ARR = '<svg class="arr" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M2.6 9.4 9.4 2.6M3.9 2.6h5.5v5.5" fill="none" stroke="currentColor" stroke-width="1.15"/></svg>';
  const ARR_DOWN = '<svg class="arr arr--down" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 1.4v9M2.3 6.9 6 10.5l3.7-3.6" fill="none" stroke="currentColor" stroke-width="1.15"/></svg>';
  const ARR_UP = '<svg class="arr arr--up" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 10.6v-9M2.3 5.1 6 1.5l3.7 3.6" fill="none" stroke="currentColor" stroke-width="1.15"/></svg>';
  const ARR_BACK = ARR_UP.replace('arr--up', 'arr--back');
  const wordmark = (cls) => '<span class="wm ' + (cls || '') + '"><span class="wm__w">PRIMORA</span><span class="wm__d">MEDIA</span></span>';
  const monogram = (cls) => '<span class="mono ' + (cls || '') + '" aria-hidden="true">P<i></i></span>';

  const mailLink = (cls) => CONTACT.email
    ? '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + '</a>' : '';
  const phoneLink = (cls) => CONTACT.phone
    ? '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="tel:' + esc(String(CONTACT.phone).replace(/[^+\d]/g, '')) + '">' + esc(CONTACT.phoneDisplay || CONTACT.phone) + '</a>' : '';

  const store = {
    get(k) { try { return JSON.parse(window.localStorage.getItem('primora.' + k)); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem('primora.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------- state ---------- */
  const blankForms = () => ({
    credentials: { v: {}, status: 'idle' },
    inquiry: { v: {}, status: 'idle' },
    confidential: { v: {}, status: 'idle' }
  });
  const state = {
    lang: 'en',
    view: 'home',
    openCap: null,   /* every capability starts collapsed */
    chal: 0,
    stage: 0,
    barrier: 0,
    lens: 0,         /* which reading of the category is open */
    mapRow: 4,       /* the content map opens on an angle the category has left open */
    round: 0,
    forms: blankForms(),
    shared: {},      /* name, company and email carry from one form to the next */
    more: {},
    mqPaused: false,
    menuOpen: false
  };
  let T = P.i18n.en;
  let introPlayed = false;
  /* the hosted build serves one page per language; the preview has no PAGE and keeps one address */
  const PAGE = (window.PRIMORA_PAGE && typeof window.PRIMORA_PAGE === 'object') ? window.PRIMORA_PAGE : null;
  const ASSET = (PAGE && typeof PAGE.asset === 'string') ? PAGE.asset : '';
  const CARRY = 'primora_carry';
  let revealObserver = null;
  let lastY = 0;
  let ticking = false;
  let fromCta = false;
  let settle = null; /* where a link straight to a section should land once the web fonts have settled */
  let heroCol = null;
  let heroSize = null;
  let homeY = 0;      /* where the visitor was on the home view before opening a form or the notice */
  let navFrom = null; /* 'back' for the view's own back link, 'link' for any other link, null for the browser's Back and Forward */
  let mqWatch = null;
  let mqSize = null;

  /* =====================================================================
     Templates
     ===================================================================== */
  function eyebrow(id) {
    return '<p class="eyebrow label"><span class="eyebrow__n">' + num(id) + '</span><span class="eyebrow__r" aria-hidden="true"></span><span>' + esc(T.sections[id]) + '</span></p>';
  }
  function kicker(text) {
    return '<p class="eyebrow label"><span class="eyebrow__r" aria-hidden="true"></span><span>' + esc(text) + '</span></p>';
  }

  function img(file, w, h, alt, eager) {
    return '<img src="' + ASSET + 'img/' + file + '" width="' + w + '" height="' + h + '" alt="' + esc(alt || '') + '" ' +
      (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
  }
  function pic(key, alt, eager) { const f = IMG[key]; return img(f.file, f.w, f.h, alt, eager); }
  /* a captioned picture: what it shows, and that it is concept imagery */
  function shot(key, cls, caption) {
    return '<figure class="shot ' + (cls || '') + '"><div class="shot__img ph">' + pic(key, T.figs[key]) + '</div>' +
      '<figcaption class="shot__cap label"><span>' + esc(caption) + '</span><span class="shot__note">' + esc(T.figs.note) + '</span></figcaption></figure>';
  }
  const dot = (v) => '<i class="dot dot--' + esc(v) + '" aria-hidden="true"></i>';
  /* the three demonstrations follow one illustrative product; each says so, and where it sits in the run */
  function exampleNote(tag, n, intro) {
    return '<div class="xnote" data-reveal><p class="xnote__tag label"><i aria-hidden="true"></i><span>' + esc(tag) + '</span><span class="xnote__n">' + n + ' <i>/</i> 3</span></p><p>' + esc(intro) + '</p></div>';
  }

  /* ---------- 01 hero: one production still edge to edge, three words across it, the camera standing in front of the middle word ---------- */
  /* Community figures for the hero. Only figures with a real value are returned, three at most;
     with none, the block is left out entirely. A trailing unit ("+", "K") is split off so it can take the accent.
     A note, when set, says under the figures what they cover and the day they were read. */
  function heroStats() {
    const c = (P.config && P.config.community) || {};
    if (c.show === false) return '';
    const pick = (v) => (v && typeof v === 'object' ? (v[state.lang] || v.en || '') : (v == null ? '' : String(v))).trim();
    const items = (c.stats || []).map((x) => ({ v: pick(x.value), l: pick(x.label) })).filter((x) => x.v && x.l).slice(0, 3);
    if (!items.length) return '';
    const note = pick(c.note);
    return '<dl class="hero__stats" style="--n:' + items.length + '" aria-label="' + esc(T.hero.stats) + '">' + items.map((x) => {
      const m = /^(.*\d)(\D*)$/.exec(x.v);
      return '<div class="hero__stat"><dt>' + esc(x.l) + '</dt><dd>' + esc(m ? m[1] : x.v) + (m && m[2] ? '<i>' + esc(m[2]) + '</i>' : '') + '</dd></div>';
    }).join('') +
      /* what the figures cover and when they were read */
      (note ? '<div class="hero__stat hero__stat--note"><dt class="sr-only">' + esc(T.hero.statsSource) + '</dt><dd>' + esc(note) + '</dd></div>' : '') +
    '</dl>';
  }

  function tplHero() {
    const h = T.hero;
    const plate = (file, extra) => '<div class="hero__plate">' + '<img src="' + ASSET + 'img/' + file + '" width="2400" height="1357" alt="" decoding="async"' + (extra || '') + '></div>';
    const words = h.words.map((x, i) => '<span class="hero__w hero__w--' + i + (i === 1 ? ' is-key' : '') + '" style="--i:' + i + '">' +
      '<span class="hero__word"><span class="hero__word-in">' + esc(x.w) + '</span></span>' +
      '<span class="hero__line">' + esc(x.l) + '</span></span>').join(' ');
    return '<section class="hero" id="home" data-tone="dark" data-sec="home" aria-labelledby="hero-title">' +
      '<div class="hero__scene" role="img" aria-label="' + esc(h.scene) + '">' + plate('hero-bg.jpg', ' fetchpriority="high"') + '</div>' +
      '<h1 class="hero__title display" id="hero-title" tabindex="-1">' + words + '</h1>' +
      '<div class="hero__front" aria-hidden="true">' + plate('hero-fg.webp') + '</div>' +
      /* the echo: the same words as outlines, shown only inside the camera's shape, so what it covers stays readable */
      '<div class="hero__echo" aria-hidden="true"><div class="hero__title display">' + words + '</div></div>' +
      '<div class="hero__base">' +
        heroStats() +
        '<p class="hero__kind"><span>' + esc(h.kind) + '</span><span>' + esc(h.city) + '</span></p>' +
        '<p class="hero__note">' + esc(T.figs.note) + '</p>' +
        '<a class="hero__cta" href="#brief"><span>' + esc(h.cta) + '</span>' + ARR + '</a>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 02 brands ---------- */
  const MQ_COPIES = 4;
  function tplBrands() {
    const b = T.brands;
    const list = shownBrands();
    if (!list.length) return '';
    /* The brand's official logo file when there is one, in its own colours; otherwise the name is typeset.
       Marks differ a lot in shape, so each is sized from its proportions (wide ones wider, compact ones taller)
       to land at a similar visual weight. */
    const mark = (x, copy) => {
      const r = Number(x.ratio) > 0 ? Number(x.ratio) : 4;
      return '<li class="mq__item">' + (x.logo
        ? '<img class="mq__logo" style="--k:' + (Math.pow(r, 0.6) * (Number(x.scale) || 1)).toFixed(3) + '" src="' + esc(ASSET + x.logo) + '" width="' + Math.round(r * 100) + '" height="100" alt="' + (copy ? '' : esc(x.name)) + '" data-name="' + esc(x.name) + '" decoding="async">'
        : '<span class="mq__name display">' + esc(x.name) + '</span>') + '</li>';
    };
    /* one set that assistive technology reads, then identical copies so the strip can loop without a seam */
    const set = (copy) => '<ul class="mq__set"' + (copy ? ' aria-hidden="true"' : ' aria-label="' + esc(b.strip) + '"') + '>' + list.map((x) => mark(x, copy)).join('') + '</ul>';
    let sets = set(false);
    for (let i = 1; i < MQ_COPIES; i++) sets += set(true);
    return '<section class="section brands tone-ivory" id="brands" data-tone="light" data-sec="brands" aria-labelledby="brands-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('brands') +
        '<div class="brands__head">' +
          '<h2 class="brands__title display h-lg" id="brands-title" data-reveal="lines">' + lines(b.headline) + '</h2>' +
          '<p class="brands__body" data-reveal>' + esc(b.body) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="mq' + (state.mqPaused ? ' is-paused' : '') + '" data-mq data-count="' + list.length + '"><div class="mq__track" style="--n:' + MQ_COPIES + '">' + sets + '</div></div>' +
      '<div class="wrap">' +
        '<div class="brands__foot">' +
          '<p class="brands__note">' + esc(b.note) + '</p>' +
          '<a class="tlink brands__more" href="#credentials"><span>' + esc(b.cta) + '</span>' + ARR + '</a>' +
          '<button class="mq__toggle" type="button" data-state="' + (state.mqPaused ? 'paused' : 'running') + '"><i aria-hidden="true"></i><span>' + esc(state.mqPaused ? b.play : b.pause) + '</span></button>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 03 challenges ---------- */
  function tplChallenges() {
    const c = T.challenges;
    const L = c.labels;
    return '<section class="section chal tone-dark" id="challenges" data-tone="dark" data-sec="challenges" aria-labelledby="chal-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('challenges') +
        '<div class="chal__head">' +
          '<h2 class="chal__title display h-xl" id="chal-title" data-reveal="lines">' + lines(c.headline) + '</h2>' +
          '<p class="chal__hint" data-reveal>' + esc(c.hint) + '</p>' +
        '</div>' +
        '<div class="chal__list" style="--n:' + c.items.length + '">' +
          c.items.map((it, i) => {
            const on = state.chal === i;
            const link = it.confidential
              ? ' href="#confidential"'
              : ' href="#brief" data-preselect="' + esc(it.caps.join(',')) + '" data-topic="' + i + '"';
            return '<h3 class="chal__h' + (on ? ' is-active' : '') + '" style="--i:' + i + '">' +
                '<button class="chal__btn" type="button" id="chal-btn-' + i + '" data-chal="' + i + '" aria-expanded="' + on + '" aria-controls="chal-panel-' + i + '">' +
                '<span class="chal__n label">' + two(i + 1) + '</span><span class="chal__q display">' + esc(it.q) + '</span><span class="chal__icon" aria-hidden="true"></span></button></h3>' +
              '<div class="chal__panel' + (on ? ' is-active' : '') + '" id="chal-panel-' + i + '" role="region" aria-labelledby="chal-btn-' + i + '"' + (on ? '' : ' inert') + '><div class="chal__clip"><div class="chal__body">' +
                '<p class="label">' + esc(L.approach) + '</p>' +
                '<p class="chal__a">' + esc(it.a) + '</p>' +
                '<div class="chal__cols">' +
                  '<div><p class="label">' + esc(L.receive) + '</p><ul class="chal__r">' + it.r.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
                  '<div><p class="label">' + esc(L.caps) + '</p><ul class="chal__caps">' + it.caps.map((id) => '<li><a href="#capabilities-' + id + '">' + esc(T.capabilities.items[id].name) + '</a></li>').join('') + '</ul></div>' +
                '</div>' +
                '<a class="btn btn--cream chal__cta"' + link + '><span>' + esc(it.cta) + '</span>' + ARR + '</a>' +
              '</div></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 04 method ---------- */
  /* small specimens of the worked example, drawn in type: decoration here, explained in full further down */
  function miniMap() {
    const m = T.intel.map;
    return '<span class="mini mini--map" aria-hidden="true">' +
      '<span class="mini__r mini__r--h"><em></em>' + BRANDS_X.map((b) => '<b class="label">' + b + '</b>').join('') + '</span>' +
      [0, 2, 4, 5].map((r) => '<span class="mini__r"><em>' + esc(m.rows[r].t) + '</em>' + DEMO.map[r].v.map(dot).join('') + '</span>').join('') +
    '</span>';
  }
  function miniTest() {
    const t = T.intel.test;
    return '<span class="mini mini--test" aria-hidden="true">' +
      DEMO.test[2].slice(0, 3).map((row) => row.map((s) => '<span class="st st--' + esc(s) + '"><i></i><span class="label">' + esc(t.status[s]) + '</span></span>').join('')).join('') +
    '</span>';
  }
  function stageVis(i, s) {
    const v = STAGE_VIS[i] || {};
    if (v.img) return shot(v.img, 'fw__vis', s.cap);
    return '<figure class="fw__vis fw__vis--mini"><div class="fw__spec">' + (v.mini === 'map' ? miniMap() : miniTest()) + '</div>' +
      '<figcaption class="shot__cap label"><span>' + esc(s.cap) + '</span>' +
      '<a class="fw__open" href="#intelligence" data-lens="' + v.lens + '"><span>' + esc(T.method.open) + '</span>' + ARR_DOWN + '</a></figcaption></figure>';
  }

  function tplMethod() {
    const m = T.method;
    const n = m.stages.length;
    return '<section class="section method tone-dark" id="method" data-tone="dark" data-sec="method" aria-labelledby="method-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('method') +
        '<div class="method__head">' +
          '<h2 class="method__title display h-xl" id="method-title" data-reveal="lines">' + lines(m.headline) + '</h2>' +
          '<p class="method__intro" data-reveal>' + esc(m.intro) + '</p>' +
        '</div>' +
        '<div class="fw">' +
          '<div class="fw__tabs" role="tablist" aria-label="' + esc(m.tabs) + '">' +
            m.stages.map((s, i) => '<button class="fw__tab' + (i < state.stage ? ' is-past' : '') + '" type="button" role="tab" id="fw-tab-' + i + '" data-stage="' + i + '" aria-selected="' + (i === state.stage) + '" aria-controls="fw-view-' + i + '" tabindex="' + (i === state.stage ? '0' : '-1') + '">' +
              '<span class="fw__tn label">' + two(i + 1) + '</span><span class="fw__tw">' + esc(s.w) + '</span><span class="fw__tg label">' + esc(s.tag) + '</span></button>').join('') +
          '</div>' +
          '<div class="fw__views">' +
            m.stages.map((s, i) => {
              const on = i === state.stage;
              const nx = (i + 1) % n;
              const nextLabel = nx === 0 ? m.back + ' ' + m.stages[0].w : m.next + ': ' + m.stages[nx].w;
              return '<div class="fw__view' + (on ? ' is-active' : '') + '" role="tabpanel" id="fw-view-' + i + '" aria-labelledby="fw-tab-' + i + '"' + (on ? '' : ' inert') + '>' +
                '<div class="fw__top">' +
                  '<h3 class="fw__word display"><span class="line"><span class="line__in">' + esc(s.w) + '<span class="stop">.</span></span></span></h3>' +
                  '<p class="fw__count label"><span>' + two(i + 1) + ' <i>/</i> ' + two(n) + '</span><span class="fw__disc">' + esc(s.tag) + '</span>' + (s.term !== s.w ? '<span class="fw__term">' + esc(s.term) + '</span>' : '') + '</p>' +
                '</div>' +
                '<div class="fw__body">' +
                  '<div class="fw__lede"><p class="fw__sum lead">' + esc(s.sum) + '</p><p class="fw__hand">' + esc(s.hand) + '</p></div>' +
                  '<ul class="fw__items">' + s.items.map((x, k) => '<li style="--k:' + k + '"><span class="label">' + two(k + 1) + '</span><span>' + esc(x) + '</span></li>').join('') + '</ul>' +
                  stageVis(i, s) +
                  '<button class="tlink fw__next" type="button" data-stage="' + nx + '" data-next="1"><span>' + esc(nextLabel) + '</span>' + ARR + '</button>' +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 05 intelligence: a working demonstration, drawn in HTML and CSS ----------
     Everything shown is illustrative. Brands A to D are hypothetical; there are no figures. */
  function chip(kind, text) { return '<span class="wb__chip wb__chip--' + esc(kind) + ' label">' + esc(text) + '</span>'; }

  function tplMapRead(i) {
    const m = T.intel.map;
    const row = m.rows[i];
    const d = DEMO.map[i];
    return '<p class="wb__rk">' + chip(d.r, m.reads[d.r]) + '<span class="label">' + two(i + 1) + ' <i>/</i> ' + two(m.rows.length) + '</span></p>' +
      '<h4 class="wb__rt display">' + stop(esc(row.t + '.')) + '</h4>' +
      '<p class="wb__rd">' + esc(row.d) + '</p>' +
      '<div class="wb__rm"><p class="label">' + esc(m.labels.move) + '</p><p>' + esc(row.m) + '</p></div>';
  }

  function tplMap() {
    const x = T.intel;
    const m = x.map;
    return '<div class="wb__split">' +
      '<table class="map">' +
        '<caption class="sr-only">' + esc(m.q) + '</caption>' +
        '<thead><tr><th scope="col" class="label map__ca">' + esc(m.colAngle) + '</th>' +
          BRANDS_X.map((b) => '<th scope="col" class="label map__cb"><span class="sr-only">' + esc(x.brand) + ' </span>' + b + '</th>').join('') +
          '<th scope="col" class="label map__rc">' + esc(m.colRead) + '</th></tr></thead>' +
        '<tbody>' + m.rows.map((row, i) => {
          const d = DEMO.map[i];
          const on = i === state.mapRow;
          return '<tr class="map__row' + (on ? ' is-on' : '') + '" data-maprow="' + i + '">' +
            '<th scope="row"><button class="map__btn" type="button" aria-pressed="' + on + '" aria-controls="map-read">' +
              '<span class="label">' + two(i + 1) + '</span><span class="map__t">' + esc(row.t) + '</span></button></th>' +
            d.v.map((v) => '<td>' + dot(v) + '<span class="sr-only">' + esc(x.legend[v]) + '</span></td>').join('') +
            '<td class="map__rc">' + chip(d.r, m.reads[d.r]) + '</td></tr>';
        }).join('') + '</tbody>' +
      '</table>' +
      '<div class="wb__read" id="map-read" aria-live="polite">' + tplMapRead(state.mapRow) + '</div>' +
    '</div>';
  }

  function tplHooks() {
    const x = T.intel;
    const h = x.hooks;
    return '<div class="hk">' +
      '<p class="hk__head label" aria-hidden="true"><span></span><span>' + esc(h.colHook) + '</span><span>' + esc(h.colLine) + '</span><span>' + esc(h.colUse) + '</span><span></span></p>' +
      '<ol class="hk__list">' + h.rows.map((row, i) => {
        const d = DEMO.hooks[i];
        return '<li class="hk__row" data-read="' + esc(d.r) + '">' +
          '<span class="label hk__n">' + two(i + 1) + '</span>' +
          '<span class="hk__t">' + esc(row.t) + '</span>' +
          '<span class="hk__l display">“' + esc(row.l) + '”</span>' +
          '<span class="hk__use">' + d.v.map((v, k) => '<span class="hk__b"><b class="label">' + BRANDS_X[k] + '</b>' + dot(v) +
            '<span class="sr-only">' + esc(x.brand + ' ' + BRANDS_X[k] + ': ' + x.legend[v]) + '</span></span>').join('') + '</span>' +
          '<span class="hk__r">' + chip(d.r, h.reads[d.r]) + '</span>' +
        '</li>';
      }).join('') + '</ol>' +
      '<p class="wb__close display">' + esc(h.close) + '</p>' +
    '</div>';
  }

  function tplTestBody() {
    const t = T.intel.test;
    const r = state.round;
    const g = DEMO.test[r];
    return '<div class="tm__top">' +
        '<div class="tm__ctl" role="group" aria-label="' + esc(t.stepper) + '">' +
          t.rounds.map((x, i) => '<button class="tm__step' + (i < r ? ' is-past' : '') + '" type="button" data-round="' + i + '" aria-pressed="' + (i === r) + '"><span class="label">' + two(i + 1) + '</span><span>' + esc(x.k) + '</span></button>').join('') +
        '</div>' +
        '<p class="tm__d" aria-live="polite">' + esc(t.rounds[r].d) + '</p>' +
      '</div>' +
      '<table class="tm__grid">' +
        '<caption class="sr-only">' + esc(t.q + ' ' + t.rounds[r].k) + '</caption>' +
        '<thead><tr><th class="label tm__ax"><span>' + esc(t.axis.rows) + '</span><i aria-hidden="true">×</i><span>' + esc(t.axis.cols) + '</span></th>' +
          t.cols.map((c) => '<th scope="col" class="label">' + esc(c) + '</th>').join('') + '</tr></thead>' +
        '<tbody>' + t.rows.map((row, i) => '<tr><th scope="row">' + esc(row) + '</th>' +
          g[i].map((s, k) => '<td><span class="st st--' + esc(s) + '" style="--k:' + (i * 3 + k) + '"><i aria-hidden="true"></i><span class="label">' + esc(t.status[s]) + '</span></span></td>').join('') + '</tr>').join('') +
        '</tbody>' +
      '</table>' +
      '<p class="wb__fine">' + esc(t.note) + '</p>';
  }
  function tplTest() { return '<div class="tm">' + tplTestBody() + '</div>'; }

  function tplIntel() {
    const x = T.intel;
    const views = [tplMap, tplHooks, tplTest];
    const qs = [x.map.q, x.hooks.q, x.test.q];
    return '<section class="section intel tone-light" id="intelligence" data-tone="light" data-sec="intelligence" aria-labelledby="intel-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('intelligence') +
        '<div class="intel__head">' +
          '<h2 class="intel__title display h-xl" id="intel-title" data-reveal="lines">' + lines(x.headline) + '</h2>' +
          exampleNote(x.tag, 1, x.intro) +
        '</div>' +
        '<div class="wb">' +
          '<div class="wb__bar">' +
            '<div class="wb__tabs" role="tablist" aria-label="' + esc(x.tabs) + '">' +
              x.lenses.map((l, i) => '<button class="wb__tab" type="button" role="tab" id="wb-tab-' + i + '" data-lens="' + i + '" aria-selected="' + (i === state.lens) + '" aria-controls="wb-view-' + i + '" tabindex="' + (i === state.lens ? '0' : '-1') + '">' +
                '<span class="label">' + two(i + 1) + '</span><span class="wb__tw">' + esc(l) + '</span></button>').join('') +
            '</div>' +
            '<p class="wb__legend label"><span class="sr-only">' + esc(x.legendLabel) + ': </span>' + [2, 1, 0].map((v) => '<span>' + dot(v) + esc(x.legend[v]) + '</span>').join('') + '</p>' +
          '</div>' +
          '<div class="wb__views">' +
            views.map((fn, i) => {
              const on = i === state.lens;
              return '<div class="wb__view' + (on ? ' is-active' : '') + '" role="tabpanel" id="wb-view-' + i + '" aria-labelledby="wb-tab-' + i + '"' + (on ? '' : ' inert') + '>' +
                '<h3 class="wb__q display">' + esc(qs[i]) + '</h3>' + fn() + '</div>';
            }).join('') +
          '</div>' +
          '<p class="wb__note label"><i aria-hidden="true"></i><span>' + esc(x.note) + '</span></p>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 08 capabilities ---------- */
  function tplCapability(id, i) {
    const L = T.capabilities.labels;
    const c = T.capabilities.items[id];
    const open = state.openCap === id;
    const link = c.confidential ? ' href="#confidential"' : ' href="#brief" data-preselect="' + esc(id) + '"';
    const li = (x) => '<li>' + esc(x) + '</li>';
    return '<article class="acc__item' + (open ? ' is-open' : '') + '" id="capabilities-' + id + '" data-cap="' + id + '">' +
      '<h3 class="acc__h"><button class="acc__btn" type="button" id="acc-btn-' + id + '" data-acc="' + id + '" aria-expanded="' + open + '" aria-controls="acc-panel-' + id + '">' +
        '<span class="acc__num label">' + two(i + 1) + '</span>' +
        '<span class="acc__name display">' + esc(c.name) + '</span>' +
        '<span class="acc__line">' + esc(c.line) + '</span>' +
        '<span class="acc__icon" aria-hidden="true"></span>' +
      '</button></h3>' +
      '<div class="acc__panel" id="acc-panel-' + id + '" role="region" aria-labelledby="acc-btn-' + id + '"' + (open ? '' : ' inert') + '><div class="acc__clip"><div class="cap">' +
        '<section class="cap__blk cap__blk--problem"><h4 class="label">' + esc(L.problem) + '</h4><p class="cap__problem display">' + esc(c.problem) + '</p></section>' +
        '<section class="cap__blk cap__blk--do"><h4 class="label">' + esc(L.do) + '</h4><ul class="cap__run">' + c.do.map(li).join('') + '</ul></section>' +
        '<section class="cap__blk cap__blk--receive"><h4 class="label">' + esc(L.receive) + '</h4><ul class="cap__list">' + c.receive.map(li).join('') + '</ul></section>' +
        '<section class="cap__blk cap__blk--measure"><h4 class="label">' + esc(L.measure) + '</h4><ul class="cap__tags">' + c.measure.map(li).join('') + '</ul>' +
          '<p class="cap__fit">' + esc(L.note) + '</p>' +
          '<a class="tlink"' + link + '><span>' + esc(c.cta || L.discuss) + '</span>' + ARR + '</a></section>' +
      '</div></div></div>' +
    '</article>';
  }

  function tplCapabilities() {
    const e = T.capabilities;
    return '<section class="section caps tone-light" id="capabilities" data-tone="light" data-sec="capabilities" aria-labelledby="caps-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('capabilities') +
        '<div class="caps__head">' +
          '<h2 class="caps__title display h-xl" id="caps-title" data-reveal="lines">' + lines(e.headline) + '</h2>' +
          '<p class="caps__intro" data-reveal>' + esc(e.intro) + '</p>' +
        '</div>' +
        '<div class="acc">' + CAPS.map(tplCapability).join('') + '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 06 thinking (an illustrative example, set in type only) ---------- */
  function tplThinking() {
    const t = T.thinking;
    const L = t.labels;
    return '<section class="section think tone-dark" id="thinking" data-tone="dark" data-sec="thinking" aria-labelledby="think-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('thinking') +
        '<div class="think__head">' +
          '<h2 class="think__title display h-xl" id="think-title" data-reveal="lines">' + lines(t.headline) + '</h2>' +
          exampleNote(t.tag, 2, t.intro) +
        '</div>' +
        '<div class="think__grid">' +
          '<div class="think__tabs" role="tablist" aria-label="' + esc(t.tabs) + '">' +
            t.items.map((it, i) => '<button class="think__tab" type="button" role="tab" id="think-tab-' + i + '" data-barrier="' + i + '" aria-selected="' + (i === state.barrier) + '" aria-controls="think-view-' + i + '" tabindex="' + (i === state.barrier ? '0' : '-1') + '">' +
              '<span class="think__tn label">' + two(i + 1) + '</span><span class="think__tw">' + esc(it.b) + '</span></button>').join('') +
          '</div>' +
          '<div class="think__views">' +
            t.items.map((it, i) => {
              const on = i === state.barrier;
              return '<div class="think__view' + (on ? ' is-active' : '') + '" role="tabpanel" id="think-view-' + i + '" aria-labelledby="think-tab-' + i + '"' + (on ? '' : ' inert') + '>' +
                '<p class="think__k label"><span>' + esc(L.barrier) + ' ' + two(i + 1) + '</span><span class="think__kb">' + esc(it.b) + '</span></p>' +
                '<blockquote class="think__voice"><p class="label">' + esc(L.voice) + '</p><p class="think__q display">“' + esc(it.voice) + '”</p></blockquote>' +
                '<div class="think__dir"><p class="label">' + esc(L.direction) + '</p><h3 class="think__d display">' + stop(esc(it.d)) + '</h3></div>' +
                '<dl class="think__dl">' +
                  [['angle', it.angle], ['test', it.test], ['read', it.read]].map((r) => '<div><dt class="label">' + esc(L[r[0]]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') +
                '</dl>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<p class="think__close display" data-reveal>' + esc(t.closing) + '</p>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 07 content formats: seven 9:16 concept frames. Names only: how each one is built is shared privately. ---------- */
  function tplFormats() {
    const f = T.formats;
    return '<section class="section fmt tone-light" id="formats" data-tone="light" data-sec="formats" aria-labelledby="fmt-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('formats') +
        '<div class="fmt__head">' +
          '<h2 class="fmt__title display h-xl" id="fmt-title" data-reveal="lines">' + lines(f.headline) + '</h2>' +
          exampleNote(f.tag, 3, f.intro) +
        '</div>' +
      '</div>' +
      '<div class="fmt__rail" tabindex="0" role="group" aria-label="' + esc(f.tabs) + '">' +
        '<ol class="fmt__tabs">' +
          f.items.map((it, i) => '<li class="fmt__tab" style="--i:' + i + '">' +
            '<span class="fmt__img ph">' + img(FORMAT_IMG[i], 720, 1280, T.figs.formats[i]) + '</span>' +
            '<span class="fmt__safe" aria-hidden="true"></span>' +
            '<span class="fmt__top label" aria-hidden="true"><span>' + two(i + 1) + '</span><span>9:16</span></span>' +
            '<span class="fmt__name">' + esc(it.t) + '</span>' +
          '</li>').join('') +
        '</ol>' +
      '</div>' +
      '<div class="wrap">' +
        '<div class="fmt__foot">' +
          '<p class="fmt__note label"><i aria-hidden="true"></i><span>' + esc(f.note) + '</span></p>' +
          '<a class="tlink" href="#credentials"><span>' + esc(f.more) + '</span>' + ARR + '</a>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- evidence: what can be evaluated, and what is never claimed ---------- */
  function tplEvidence() {
    const e = T.evidence;
    return '<section class="evi tone-dark" data-tone="dark" aria-labelledby="evi-title">' +
      '<div class="wrap">' +
        kicker(e.label) +
        '<div class="evi__head">' +
          '<h2 class="evi__title display h-lg" id="evi-title" data-reveal="lines">' + lines(e.headline) + '</h2>' +
          '<p class="evi__body" data-reveal>' + esc(e.body) + '</p>' +
        '</div>' +
        '<ul class="evi__grid">' + e.indicators.map((x, i) => '<li><span class="label">' + two(i + 1) + '</span><span class="display">' + esc(x) + '</span></li>').join('') + '</ul>' +
        '<div class="evi__cols">' + e.cols.map((c, i) => '<div class="evi__col" data-reveal style="--d:' + (i * 0.08).toFixed(2) + 's"><p class="label">' + esc(c.k) + '</p><h3 class="display h-md">' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></div>').join('') + '</div>' +
        '<p class="evi__rule display" data-reveal>' + stop(esc(e.rule)) + '</p>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 07 about and how we partner ---------- */
  function tplAbout() {
    const a = T.about;
    const p = a.partner;
    return '<section class="section about tone-dark" id="about" data-tone="dark" data-sec="about" aria-labelledby="about-title" tabindex="-1">' +
      '<div class="wrap">' +
        eyebrow('about') +
        '<h2 class="about__title display h-xl" id="about-title" data-reveal="lines">' + lines(a.headline) + '</h2>' +
        '<div class="about__grid">' +
          '<p class="about__lead lead" data-reveal>' + esc(a.lead) + '</p>' +
          '<ol class="adv">' + a.advantages.map((x, i) => '<li data-reveal style="--d:' + (i * 0.05).toFixed(2) + 's"><span class="label">' + two(i + 1) + '</span><h3 class="display">' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p></li>').join('') + '</ol>' +
        '</div>' +
        '<div class="partner">' +
          '<p class="partner__k label">' + esc(p.title) + '</p>' +
          '<div class="models">' + p.models.map((m, i) => '<article class="model" data-reveal style="--d:' + (i * 0.07).toFixed(2) + 's"><p class="label">' + String.fromCharCode(65 + i) + '</p><h3 class="model__name display">' + esc(m.t) + '</h3><p>' + esc(m.d) + '</p></article>').join('') + '</div>' +
          '<p class="partner__note">' + esc(p.note) + '</p>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* =====================================================================
     Forms
     Two routes: general business (credentials, inquiry) and confidential.
     The confidential form asks for contact details only and has no free-text field.
     ===================================================================== */
  const FORM_FIELDS = {
    credentials: { main: ['name', 'company', 'email', 'message'], more: ['services', 'industry', 'objective'] },
    inquiry: { main: ['name', 'company', 'email', 'message'], more: ['services', 'industry', 'objective'] },
    confidential: { main: ['name', 'company', 'email', 'phone', 'method'], more: [] }
  };
  const FIELD = {
    name: { type: 'text', auto: 'name' },
    company: { type: 'text', auto: 'organization' },
    email: { type: 'email', auto: 'email' },
    phone: { type: 'tel', auto: 'tel' },
    services: { type: 'checks' },
    message: { type: 'textarea', rows: 4, hint: 'messagePh' },
    industry: { type: 'select', opts: 'industries' },
    objective: { type: 'select', opts: 'objectives' },
    method: { type: 'radios' },
    consent: { type: 'consent' }
  };
  const REQUIRED = {
    credentials: ['name', 'company', 'email', 'consent'],
    inquiry: ['name', 'company', 'email', 'consent'],
    confidential: ['name', 'method', 'consent']
  };
  const HALF = {
    credentials: ['name', 'company', 'industry', 'objective'],
    inquiry: ['name', 'company', 'industry', 'objective'],
    confidential: ['name', 'company', 'email', 'phone']
  };
  const SHARED = ['name', 'company', 'email'];
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^\+?[\d\s().-]{7,20}$/;

  const fieldsOf = (id) => FORM_FIELDS[id].main.concat(FORM_FIELDS[id].more, ['consent']);
  /* the one unit whose matters are never described in a general form */
  const SENSITIVE = 'reputation';
  const sensitiveNote = () => esc(T.form.sensitive) + ' <a href="#confidential">' + esc(T.form.sensitiveLink) + '</a>';
  const isReq = (id, key) => REQUIRED[id].indexOf(key) >= 0;
  const eitherContact = (id, key) => id === 'confidential' && (key === 'email' || key === 'phone');
  const labelOf = (id, key) => T.form[key];
  const formTitle = (id) => (id === 'credentials' ? T.credentials.formTitle : (id === 'confidential' ? T.confidential.formTitle : T.brief.formTitle));
  const submitLabel = (id) => (id === 'credentials' ? T.credentials.submit : (id === 'confidential' ? T.confidential.submit : T.brief.submit));
  const subjectOf = (id) => 'Primora Media · ' + T.form.subjects[id];

  function valueOf(formId, key) {
    const v = state.forms[formId].v;
    if (v[key] != null) return v[key];
    return SHARED.indexOf(key) >= 0 ? (state.shared[key] || '') : undefined;
  }

  function fieldLabel(formId, key) {
    const optional = !isReq(formId, key) && !eitherContact(formId, key);
    return esc(labelOf(formId, key)) + (optional ? ' <span class="field__opt">' + esc(T.form.optional) + '</span>' : '');
  }

  function tplField(formId, key) {
    const F = T.form;
    const def = FIELD[key];
    const id = formId + '-' + key;
    const val = valueOf(formId, key);
    const req = isReq(formId, key);
    const cls = 'field field--' + def.type + (HALF[formId].indexOf(key) >= 0 ? ' field--half' : '');
    const err = '<p class="field__err" id="' + id + '-err" hidden></p>';
    const reqAttr = req ? ' required aria-required="true"' : '';
    if (def.type === 'text' || def.type === 'email' || def.type === 'tel') {
      const hint = (formId === 'confidential' && key === 'phone') ? '<p class="field__hint">' + esc(F.contactHint) + '</p>' : '';
      return '<div class="' + cls + '" data-field="' + key + '"><label class="label" for="' + id + '">' + fieldLabel(formId, key) + '</label>' +
        '<input id="' + id + '" name="' + key + '" type="' + def.type + '"' + (def.auto ? ' autocomplete="' + def.auto + '"' : '') +
        (def.type === 'email' ? ' inputmode="email" autocapitalize="off" spellcheck="false"' : '') +
        (def.type === 'tel' ? ' inputmode="tel"' : '') + reqAttr + ' value="' + esc(val || '') + '">' + hint + err + '</div>';
    }
    if (def.type === 'select') {
      return '<div class="' + cls + '" data-field="' + key + '"><label class="label" for="' + id + '">' + esc(labelOf(formId, key)) + '</label>' +
        '<div class="select"><select id="' + id + '" name="' + key + '"' + reqAttr + '>' +
        '<option value="">' + esc(F.selectPh) + '</option>' +
        F[def.opts].map((o, i) => '<option value="' + i + '"' + (String(val) === String(i) ? ' selected' : '') + '>' + esc(o) + '</option>').join('') +
        '</select></div>' + err + '</div>';
    }
    if (def.type === 'textarea') {
      return '<div class="' + cls + '" data-field="' + key + '"><label class="label" for="' + id + '">' + fieldLabel(formId, key) + '</label>' +
        '<textarea id="' + id + '" name="' + key + '" rows="' + def.rows + '" placeholder="' + esc(F[def.hint]) + '"' + reqAttr + '>' + esc(val || '') + '</textarea>' + err + '</div>';
    }
    if (def.type === 'checks') {
      const sel = Array.isArray(val) ? val : [];
      return '<fieldset class="' + cls + '" data-field="' + key + '"><legend class="label">' + fieldLabel(formId, key) + '</legend>' +
        '<p class="field__hint">' + esc(F.servicesHint) + '</p><div class="chips">' +
        CAPS.map((c) => '<label class="chip"><input type="checkbox" id="' + id + '-' + c + '" name="' + key + '" value="' + c + '"' + (sel.indexOf(c) >= 0 ? ' checked' : '') + '><span>' + esc(T.capabilities.items[c].name) + '</span></label>').join('') +
        '</div><p class="field__flag" data-sensitive role="status">' + (sel.indexOf(SENSITIVE) >= 0 ? sensitiveNote() : '') + '</p></fieldset>';
    }
    if (def.type === 'radios') {
      return '<fieldset class="' + cls + '" data-field="' + key + '" id="' + id + '"><legend class="label">' + fieldLabel(formId, key) + '</legend><div class="chips">' +
        Object.keys(F.methods).map((m) => '<label class="chip"><input type="radio" id="' + id + '-' + m + '" name="' + key + '" value="' + m + '"' + (val === m ? ' checked' : '') + '><span>' + esc(F.methods[m]) + '</span></label>').join('') +
        '</div>' + err + '</fieldset>';
    }
    /* consent */
    return '<div class="' + cls + '" data-field="' + key + '"><label class="check" for="' + id + '"><input type="checkbox" id="' + id + '" name="' + key + '"' + (val ? ' checked' : '') + ' required aria-required="true"><span class="check__box" aria-hidden="true"></span>' +
      '<span class="check__t">' + esc(F.consent) + '</span></label>' +
      '<a class="field__link" href="#privacy">' + esc(F.privacy) + '</a>' + err + '</div>';
  }

  function summaryText(formId) {
    const F = T.form;
    const v = state.forms[formId].v;
    const out = [subjectOf(formId), ''];
    FORM_FIELDS[formId].main.concat(FORM_FIELDS[formId].more).forEach((key) => {
      const def = FIELD[key];
      let val = v[key];
      if (def.type === 'select') val = (val === '' || val == null) ? '' : F[def.opts][Number(val)];
      else if (def.type === 'checks') val = (Array.isArray(val) ? val : []).map((c) => T.capabilities.items[c].name).join(', ');
      else if (def.type === 'radios') val = val ? F.methods[val] : '';
      if (!trim(val)) return;
      out.push(labelOf(formId, key) + ': ' + trim(val));
    });
    return out.join('\n');
  }

  /* What is posted to the form service. Field names are plain so that any service can map them. */
  function payloadOf(formId) {
    const F = T.form;
    const v = state.forms[formId].v;
    const data = { form: formId, subject: subjectOf(formId), _subject: subjectOf(formId), language: state.lang, consent: true, submittedAt: new Date().toISOString() };
    FORM_FIELDS[formId].main.concat(FORM_FIELDS[formId].more).forEach((key) => {
      const def = FIELD[key];
      let val = v[key];
      if (def.type === 'select') val = (val === '' || val == null) ? '' : F[def.opts][Number(val)];
      else if (def.type === 'checks') val = (Array.isArray(val) ? val : []).map((c) => T.capabilities.items[c].name).join(', ');
      else if (def.type === 'radios') val = val ? F.methods[val] : '';
      if (trim(val)) data[key] = trim(val);
    });
    data.summary = summaryText(formId);
    return data;
  }

  /* Resolves true only when the form service confirms receipt. Anything else counts as not sent. */
  function deliver(kind, data) {
    const cfg = ((P.config.forms || {})[kind]) || {};
    if (!cfg.endpoint || typeof window.fetch !== 'function') return Promise.resolve(false);
    const opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.assign({}, cfg.fields || {}, data))
    };
    let timer = null;
    if (typeof window.AbortController === 'function') {
      const ac = new window.AbortController();
      opts.signal = ac.signal;
      timer = window.setTimeout(() => ac.abort(), 15000);
    }
    return window.fetch(cfg.endpoint, opts).then((r) => !!(r && r.ok), () => false).then((ok) => { if (timer) window.clearTimeout(timer); return ok; });
  }

  function tplDone(formId) {
    const F = T.form;
    const st = state.forms[formId];
    const head = '<div class="sheet done" data-form-wrap="' + formId + '"><p class="label sheet__k">' + esc(formTitle(formId)) + '</p>';
    if (st.status === 'sent') {
      return head +
        '<h2 class="done__title display h-md" id="' + formId + '-done" tabindex="-1">' + esc(F.sentTitle) + '</h2>' +
        '<p class="done__body">' + esc(F.sentBody) + '</p>' +
      '</div>';
    }
    /* Not sent: the request is handed back to the visitor, addressed to the business email. */
    const text = summaryText(formId);
    const mail = CONTACT.email;
    const href = mail ? 'mailto:' + mail + '?subject=' + encodeURIComponent(subjectOf(formId)) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n')) : '';
    return head +
      '<h2 class="done__title display h-md" id="' + formId + '-done" tabindex="-1">' + esc(F.readyTitle) + '</h2>' +
      '<p class="done__body">' + (mail ? esc(F.readyBody).replace('{email}', mailLink()) : esc(F.readyBodyNoMail)) + '</p>' +
      '<label class="label" for="' + formId + '-summary">' + esc(F.summaryLabel) + '</label>' +
      '<textarea class="done__sum" id="' + formId + '-summary" readonly rows="' + Math.min(12, text.split('\n').length + 1) + '">' + esc(text) + '</textarea>' +
      '<div class="done__act">' +
        (mail ? '<a class="btn btn--navy" href="' + esc(href) + '"><span>' + esc(F.mail) + '</span>' + ARR + '</a>' : '') +
        '<button class="tlink" type="button" data-action="copy" data-target="' + formId + '-summary"><span data-copy-label>' + esc(F.copy) + '</span></button>' +
        '<button class="tlink" type="button" data-action="edit" data-form="' + formId + '"><span>' + esc(F.edit) + '</span></button>' +
      '</div>' +
      '<p class="done__msg" role="status" aria-live="polite"></p>' +
      (CONTACT.phone ? '<p class="done__mail">' + esc(F.orCall) + ' ' + phoneLink() + '</p>' : '') +
    '</div>';
  }

  function tplForm(formId) {
    const F = T.form;
    const st = state.forms[formId];
    if (st.status === 'sent' || st.status === 'ready') return tplDone(formId);
    const def = FORM_FIELDS[formId];
    const sending = st.status === 'sending';
    const more = def.more.length
      ? '<details class="more" data-more="' + formId + '"' + (state.more[formId] ? ' open' : '') + '>' +
          '<summary><span class="more__i" aria-hidden="true"></span><span class="more__t">' + esc(F.more) + '</span><span class="field__opt">' + esc(F.optional) + '</span></summary>' +
          '<div class="form__grid more__grid">' + def.more.map((k) => tplField(formId, k)).join('') + '</div>' +
        '</details>'
      : '';
    return '<form class="sheet form" id="form-' + formId + '" data-form="' + formId + '" data-form-wrap="' + formId + '" novalidate aria-labelledby="' + formId + '-form-title">' +
      '<p class="label sheet__k" id="' + formId + '-form-title">' + esc(formTitle(formId)) + '</p>' +
      '<div class="form__grid">' + def.main.map((k) => tplField(formId, k)).join('') + '</div>' +
      more +
      '<div class="form__grid form__end">' + tplField(formId, 'consent') + '</div>' +
      '<div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="primora_hp" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="form__sum" role="alert" hidden></p>' +
      '<div class="form__act">' +
        '<button class="btn btn--navy" type="submit"' + (sending ? ' disabled' : '') + '><span data-submit-label>' + esc(sending ? F.sending : submitLabel(formId)) + '</span>' + ARR + '</button>' +
        (formId === 'credentials' ? '<p class="form__note">' + esc(T.credentials.note) + '</p>' : '') +
      '</div>' +
    '</form>';
  }

  /* ---------- 08 private credentials ---------- */
  function tplCredentials() {
    const c = T.credentials;
    return '<section class="section creds tone-light" id="credentials" data-tone="light" data-sec="credentials" aria-labelledby="creds-title" tabindex="-1">' +
      '<div class="wrap">' +
        '<div class="creds__grid">' +
          '<div class="creds__intro">' +
            eyebrow('credentials') +
            '<h2 class="creds__title display h-lg" id="creds-title" data-reveal="lines">' + lines(c.headline) + '</h2>' +
            '<p class="creds__body lead" data-reveal>' + esc(c.body) + '</p>' +
          '</div>' +
          '<div class="creds__form">' + tplForm('credentials') + '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 09 contact ---------- */
  function tplContact() {
    const c = T.contact;
    const rows = [];
    if (CONTACT.email) rows.push([c.labels.email, mailLink()]);
    if (CONTACT.phone) rows.push([c.labels.phone, phoneLink()]);
    rows.push([c.labels.studio, esc(c.studio)]);
    return '<section class="section contact tone-dark" id="contact" data-tone="dark" data-sec="contact" aria-labelledby="contact-title" tabindex="-1">' +
      '<div class="wrap contact__grid">' +
        '<div class="contact__main">' +
          eyebrow('contact') +
          '<h2 class="contact__title display h-xl" id="contact-title" data-reveal="lines">' + lines(c.headline) + '</h2>' +
          '<p class="contact__body" data-reveal>' + esc(c.body) + '</p>' +
          '<div class="contact__cta" data-reveal><a class="btn btn--cream" href="#brief"><span>' + esc(c.cta) + '</span>' + ARR + '</a></div>' +
          '<dl class="contact__dl" data-reveal>' + rows.map((r) => '<div><dt class="label">' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>').join('') + '</dl>' +
          '<div class="contact__conf" data-reveal><p class="label">' + esc(c.conf.t) + '</p><p>' + esc(c.conf.d) + '</p>' +
            '<a class="tlink" href="#confidential"><span>' + esc(c.conf.cta) + '</span>' + ARR + '</a></div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- secondary views: the form comes first ---------- */
  function pageHead(label, headline, id, back) {
    return '<a class="tlink page__back" href="#home">' + ARR_BACK + '<span>' + esc(back) + '</span></a>' +
      kicker(label) +
      '<h1 class="page__title display h-lg" id="' + id + '" tabindex="-1">' + lines(headline) + '</h1>';
  }

  function directBlock(title) {
    if (!CONTACT.email && !CONTACT.phone) return '';
    return '<div class="direct"><p class="label">' + esc(title) + '</p>' +
      (CONTACT.email ? '<p>' + mailLink() + '</p>' : '') + (CONTACT.phone ? '<p>' + phoneLink() + '</p>' : '') + '</div>';
  }

  function tplBrief() {
    const b = T.brief;
    return '<section class="page brief tone-light" data-tone="light" aria-labelledby="brief-title">' +
      '<div class="wrap page__grid">' +
        '<div class="page__intro">' + pageHead(b.label, b.headline, 'brief-title', b.back) + '<p class="page__lead lead">' + esc(b.body) + '</p></div>' +
        '<div class="page__form">' + tplForm('inquiry') + '</div>' +
        '<aside class="page__more">' + directBlock(b.direct) + '</aside>' +
      '</div>' +
    '</section>';
  }

  function tplConfidential() {
    const c = T.confidential;
    return '<section class="page conf tone-light" data-tone="light" aria-labelledby="conf-title">' +
      '<div class="wrap page__grid">' +
        '<div class="page__intro">' + pageHead(c.label, c.headline, 'conf-title', c.back) +
          '<p class="page__lead lead">' + esc(c.body) + '</p><p class="conf__note">' + esc(c.note) + '</p></div>' +
        '<div class="page__form">' + tplForm('confidential') + '</div>' +
        '<aside class="page__more">' + directBlock(c.direct) + '</aside>' +
      '</div>' +
    '</section>';
  }

  function tplPrivacy() {
    const p = T.privacy;
    return '<section class="page privacy tone-light" data-tone="light" aria-labelledby="privacy-title">' +
      '<div class="wrap page__grid">' +
        '<div class="page__intro">' + pageHead(p.label, p.headline, 'privacy-title', p.back) + '</div>' +
        '<div class="page__form privacy__list">' +
          p.sections.map((s, i) => '<section class="privacy__item"><span class="label">' + two(i + 1) + '</span><h2 class="display h-md">' + esc(s.t) + '</h2><p>' + esc(s.d) + '</p></section>').join('') +
          '<section class="privacy__item"><span class="label">' + two(p.sections.length + 1) + '</span><h2 class="display h-md">' + esc(p.contactTitle) + '</h2><p>' + esc(P.config.legalName) + '<br>' + esc(T.footer.city) +
            (CONTACT.email ? '<br>' + mailLink() : '') + (CONTACT.phone ? '<br>' + phoneLink() : '') + '</p></section>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- chrome ---------- */
  function langSwitch() {
    return '<div class="lang" role="group" aria-label="' + esc(T.nav.language) + '">' +
      ['en', 'vi'].map((l, i) => (i ? '<span class="lang__sep" aria-hidden="true">/</span>' : '') +
        '<button type="button" data-lang="' + l + '" aria-pressed="' + (state.lang === l) + '" lang="' + l + '">' + l.toUpperCase() + '</button>').join('') +
      '</div>';
  }

  function renderHeader() {
    const n = T.nav;
    header.innerHTML = '<div class="hdr__in">' +
      '<a class="hdr__brand" href="#home" aria-label="' + esc(T.meta.home) + '">' + wordmark() + '</a>' +
      '<nav class="hdr__nav" aria-label="' + esc(n.primary) + '">' + NAV.map((k) => '<a href="#' + k + '" data-nav="' + k + '">' + esc(n[k]) + '</a>').join('') + '</nav>' +
      '<div class="hdr__tools">' + langSwitch() +
        '<a class="hdr__cta" href="#brief"><span>' + esc(n.cta) + '</span>' + ARR + '</a>' +
        '<button class="hdr__menu" type="button" data-action="menu" aria-expanded="' + state.menuOpen + '" aria-controls="menu">' +
          '<span class="hdr__menu-t">' + esc(state.menuOpen ? n.close : n.menu) + '</span><span class="hdr__menu-i" aria-hidden="true"><i></i><i></i></span></button>' +
      '</div></div>';
    $('#skip').textContent = T.meta.skip;
  }

  function renderMenu() {
    const direct = [mailLink(), phoneLink()].filter(Boolean);
    menu.innerHTML = '<div class="menu__in">' +
      '<nav class="menu__nav" aria-label="' + esc(T.nav.index) + '"><ol>' +
        SECTIONS.map((id, i) => '<li style="--i:' + i + '"><a href="#' + id + '"><span class="label">' + num(id) + '</span><span class="menu__t display">' + esc(T.sections[id]) + '</span></a></li>').join('') +
      '</ol></nav>' +
      '<div class="menu__foot"><a class="btn btn--cream" href="#brief"><span>' + esc(T.nav.cta) + '</span>' + ARR + '</a>' + langSwitch() +
        (direct.length ? '<p class="menu__direct">' + direct.join('<span aria-hidden="true">·</span>') + '</p>' : '') + '</div>' +
    '</div>';
  }

  function renderIndex() {
    indexNav.setAttribute('aria-label', T.nav.index);
    indexNav.innerHTML = '<ol>' + SECTIONS.map((id) => '<li><a href="#' + id + '" data-idx="' + id + '" title="' + esc(T.sections[id]) + '"><span class="sr-only">' + esc(T.sections[id]) + '</span><span aria-hidden="true">' + num(id) + '</span></a></li>').join('') + '</ol>';
  }

  function renderFooter() {
    const f = T.footer;
    const n = T.nav;
    const li = (href, text) => '<li><a href="#' + href + '">' + esc(text) + '</a></li>';
    footer.innerHTML = '<div class="wrap">' +
      '<div class="ftr__top"><p class="ftr__tag display h-lg">' + stop(fmt(f.tagline)) + '</p>' +
        '<a class="tlink ftr__cta" href="#brief"><span>' + esc(T.contact.cta) + '</span>' + ARR + '</a></div>' +
      '<div class="ftr__cols">' +
        '<div class="ftr__id">' + monogram() + '<p>' + esc(P.config.legalName) + '</p><p>' + esc(f.city) + '</p>' +
          (CONTACT.email ? '<p>' + mailLink() + '</p>' : '') + (CONTACT.phone ? '<p>' + phoneLink() + '</p>' : '') + '</div>' +
        '<nav aria-label="' + esc(f.cols.explore) + '"><p class="label">' + esc(f.cols.explore) + '</p><ul>' + li('challenges', n.challenges) + li('method', n.method) + li('intelligence', T.sections.intelligence) + li('formats', T.sections.formats) + li('capabilities', n.capabilities) + li('about', n.about) + '</ul></nav>' +
        '<nav aria-label="' + esc(f.cols.connect) + '"><p class="label">' + esc(f.cols.connect) + '</p><ul>' + li('brief', f.links.conversation) + li('credentials', f.links.credentials) + li('confidential', f.links.confidential) + '</ul></nav>' +
        '<nav aria-label="' + esc(f.cols.legal) + '"><p class="label">' + esc(f.cols.legal) + '</p><ul>' + li('privacy', f.links.privacy) + '</ul>' + langSwitch() + '</nav>' +
      '</div>' +
      '<div class="ftr__mark" aria-hidden="true"><span class="ftr__mark-w">PRIMORA</span></div>' +
      '<div class="ftr__base">' +
        '<p>© ' + esc(P.config.year) + ' ' + esc(P.config.legalName) + '. ' + esc(f.rights) + '</p>' +
        '<a class="tlink" href="#home" data-top><span>' + esc(f.top) + '</span>' + ARR_UP + '</a>' +
      '</div>' +
    '</div>';
  }

  function renderMain(animate) {
    if (state.view === 'brief') main.innerHTML = tplBrief();
    else if (state.view === 'confidential') main.innerHTML = tplConfidential();
    else if (state.view === 'privacy') main.innerHTML = tplPrivacy();
    /* the method, then one illustrative product followed through it, then what a client can engage */
    else main.innerHTML = tplHero() + tplBrands() + tplChallenges() + tplMethod() + tplIntel() + tplThinking() + tplFormats() + tplEvidence() + tplCapabilities() + tplAbout() + tplCredentials() + tplContact();
    root.dataset.view = state.view;
    setTitle();
    bindImages(main);
    bindHero();
    bindMarquee();
    observeReveals(main, animate);
  }

  /* the tab, the history list and a screen reader's page announcement tell the views apart */
  function setTitle() {
    const flat = (a) => (Array.isArray(a) ? a.join(' ') : String(a || '')).replace(/\*/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    const name = 'Primora Media';
    const v = state.view;
    const t = v === 'brief' ? flat(T.brief.headline) : (v === 'confidential' ? flat(T.confidential.headline) : (v === 'privacy' ? flat(T.privacy.headline) : ''));
    doc.title = t ? t + ' | ' + name : name + ' | ' + T.hero.kind;
  }

  function renderAll(animate) {
    T = P.i18n[state.lang] || P.i18n.en;
    root.lang = state.lang;
    const desc = $('meta[name="description"]', doc.head);
    if (desc && T.meta.description) desc.setAttribute('content', T.meta.description);
    renderHeader();
    renderMenu();
    renderIndex();
    renderMain(animate);
    renderFooter();
    fitWordmark();
    onScroll();
  }

  /* =====================================================================
     Behaviour
     ===================================================================== */
  function bindImages(scope) {
    $$('img', scope).forEach((img) => {
      if (img.classList.contains('mq__logo')) {
        /* a logo file that cannot load falls back to the typeset name */
        img.addEventListener('error', () => {
          const s = doc.createElement('span');
          s.className = 'mq__name display';
          s.textContent = img.dataset.name || img.alt;
          img.replaceWith(s);
        }, { once: true });
        return;
      }
      const holder = img.closest('.ph');
      if (!holder) return;
      /* Only a real load error switches a picture to its palette fallback. A lazy image that has
         not started loading also reports complete with no size, so it must not be tested here. */
      img.addEventListener('error', () => holder.classList.add('is-missing'), { once: true });
    });
  }

  /* ---------- brands: one strip of logos that runs by itself ----------
     The pace is set from the measured width of one set, so the strip moves at the same speed on every screen.
     It rests while off screen and when the visitor presses Pause. */
  function bindMarquee() {
    if (mqWatch) { mqWatch.disconnect(); mqWatch = null; }
    if (mqSize) { mqSize.disconnect(); mqSize = null; }
    const mq = $('[data-mq]', main);
    if (!mq) return;
    const track = $('.mq__track', mq);
    const first = $('.mq__set', mq);
    const btn = $('.mq__toggle', main);
    const pace = () => {
      const w = first.getBoundingClientRect().width;
      if (w > 0) track.style.setProperty('--mq-dur', Math.max(20, w / (window.innerWidth < 900 ? 34 : 46)).toFixed(1) + 's');
    };
    pace();
    if ('ResizeObserver' in window) { mqSize = new ResizeObserver(pace); mqSize.observe(first); }
    if ('IntersectionObserver' in window) {
      mqWatch = new IntersectionObserver((entries) => {
        entries.forEach((e) => e.target.classList.toggle('is-away', !e.isIntersecting));
      }, { threshold: 0 });
      mqWatch.observe(mq);
    }
    if (btn) {
      btn.addEventListener('click', () => {
        const paused = mq.classList.toggle('is-paused');
        state.mqPaused = paused;
        btn.dataset.state = paused ? 'paused' : 'running';
        $('span', btn).textContent = paused ? T.brands.play : T.brands.pause;
      });
    }
  }

  /* ---------- hero: the line of type is fitted to the real words ----------
     The stylesheet sets a starting size from the known measure of the three words. Here the words are measured
     as they are actually drawn (web font or fallback) and the size is corrected, so the row always spans the
     hero and never overruns it. On upright screens the camera is then placed in front of the end of the last word. */
  const HERO_GAP = 0.62; /* the least space between two words of the row, in em */
  function layoutHero() {
    if (!heroCol) return;
    const title = $('h1.hero__title', heroCol);
    const ins = title ? $$('.hero__word-in', title) : [];
    if (ins.length !== 3) return;
    const st = heroCol.style;
    ['--hfs', '--cam-x', '--cam-y'].forEach((name) => st.setProperty(name, ''));
    const hr = heroCol.getBoundingClientRect();
    const cs = window.getComputedStyle(title);
    const fs0 = parseFloat(cs.fontSize) || 0;
    const avail = title.getBoundingClientRect().width;
    if (!hr.width || !hr.height || !fs0 || !avail) return;
    const stacked = cs.flexDirection === 'column';
    const em = ins.map((el) => el.getBoundingClientRect().width / fs0);
    let fs = stacked
      ? Math.min(fs0, avail / Math.max(em[0], em[1], em[2]))
      : Math.min(avail / (em[0] + em[1] + em[2] + 2 * HERO_GAP), hr.height * 0.24, 200);
    if (Math.abs(fs - fs0) > 0.2) st.setProperty('--hfs', fs.toFixed(2) + 'px'); else fs = fs0;
    if (!stacked) return;
    const plate = $('.hero__plate', heroCol);
    const body = (plate ? plate.offsetWidth : 0) * 0.0825; /* the camera body is this share of the picture's width */
    const r = ins[2].getBoundingClientRect();
    st.setProperty('--cam-x', Math.min(r.right - hr.left - body * 0.2, hr.width - body * 0.56).toFixed(1) + 'px');
    st.setProperty('--cam-y', (r.top - hr.top + fs * 0.46).toFixed(1) + 'px');
  }
  function bindHero() {
    heroCol = $('.hero', main);
    if (heroSize) { heroSize.disconnect(); heroSize = null; }
    if (!heroCol) return;
    layoutHero();
    if ('ResizeObserver' in window) { heroSize = new ResizeObserver(layoutHero); heroSize.observe(heroCol); }
    /* The echo depends on its mask, an image carried in the stylesheet. Should a host refuse that image, the camera
       is made slightly see-through instead, so the word behind it stays readable either way. */
    const echo = $('.hero__echo', heroCol);
    const mk = echo ? /url\((['"]?)(data:[^'")]+)\1\)/.exec(window.getComputedStyle(echo).getPropertyValue('--mk')) : null;
    if (mk) { const probe = new window.Image(); probe.onerror = () => { if (heroCol) heroCol.classList.add('no-echo'); }; probe.src = mk[2]; }
    else if (echo) heroCol.classList.add('no-echo');
  }

  function observeReveals(scope, animate) {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = null;
    if (animate === false || reduceMotion.matches || !('IntersectionObserver' in window)) return;
    const seen = new WeakSet();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const el = e.target;
        if (!seen.has(el)) {
          /* First report: anything already on screen stays as it is, at rest. */
          seen.add(el);
          if (e.isIntersecting) revealObserver.unobserve(el);
          return;
        }
        if (e.isIntersecting) { el.classList.add('is-in'); revealObserver.unobserve(el); }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0 });
    $$('[data-reveal]', scope).forEach((el) => revealObserver.observe(el));
  }

  function fitWordmark() {
    const el = $('.ftr__mark-w');
    if (!el) return;
    const box = el.parentElement;
    el.style.fontSize = '200px';
    const w = el.getBoundingClientRect().width;
    const target = box.clientWidth;
    if (w > 0 && target > 0) el.style.fontSize = (200 * target / w).toFixed(2) + 'px';
  }

  /* ---------- header tone, hide on scroll, side index ---------- */
  function toneAt(y) {
    const secs = $$('main [data-tone], footer[data-tone]');
    for (let i = 0; i < secs.length; i++) {
      const r = secs[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) return secs[i].dataset.tone;
    }
    return 'light';
  }

  function onScroll() {
    ticking = false;
    const y = window.scrollY || root.scrollTop || 0;
    const vh = window.innerHeight;
    header.dataset.tone = state.menuOpen ? 'dark' : toneAt(header.offsetHeight / 2);
    header.classList.toggle('is-solid', y > 24 && !state.menuOpen);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (state.menuOpen || y < 240) header.classList.remove('is-hidden');
    else if (goingDown) header.classList.add('is-hidden');
    else if (goingUp) header.classList.remove('is-hidden');
    lastY = y;
    /* the bar takes over the one action only once the hero's own button has left the screen;
       the two form views keep to their own action, so the bar never competes with it */
    let past = state.view === 'privacy';
    if (state.view === 'home') {
      const own = heroCol ? $('.hero__cta', heroCol) : null;
      past = own ? own.getBoundingClientRect().bottom < header.offsetHeight : y > vh - 8;
    }
    header.classList.toggle('is-past', past);

    if (state.view === 'home') {
      indexNav.dataset.tone = toneAt(vh / 2);
      const bands = $$('main [data-tone], footer[data-tone]').map((el) => { const b = el.getBoundingClientRect(); return [b.top, b.bottom, el.dataset.tone]; });
      const toneOf = (py) => { for (let i = 0; i < bands.length; i++) { if (bands[i][0] <= py && bands[i][1] > py) return bands[i][2]; } return 'light'; };
      indexNav.classList.toggle('is-off', y < vh * 0.5);
      let current = 'home';
      $$('[data-sec]', main).forEach((s) => { if (s.getBoundingClientRect().top <= vh * 0.42) current = s.dataset.sec; });
      $$('[data-idx]', indexNav).forEach((a) => {
        if (a.dataset.idx === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        const b = a.getBoundingClientRect();
        a.dataset.tone = toneOf(b.top + b.height / 2);
      });
      $$('[data-nav]', header).forEach((a) => {
        if (a.dataset.nav === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    } else {
      $$('[data-nav]', header).forEach((a) => a.removeAttribute('aria-current'));
    }
  }
  function requestScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); } }

  /* ---------- routing ---------- */
  function parseHash() {
    let h = '';
    try { h = decodeURIComponent((window.location.hash || '').replace(/^#/, '')); } catch (e) { h = ''; }
    if (Object.prototype.hasOwnProperty.call(ALIAS, h)) h = ALIAS[h];
    if (h.indexOf('expertise-') === 0) h = 'capabilities-' + h.slice(10);
    if (VIEWS.indexOf(h) >= 0) return { view: h };
    if (h.indexOf('capabilities-') === 0) {
      const cap = h.slice(13);
      return CAPS.indexOf(cap) >= 0 ? { view: 'home', section: 'capabilities', cap: cap } : { view: 'home', section: 'capabilities' };
    }
    if (SECTIONS.indexOf(h) >= 0) return { view: 'home', section: h };
    return { view: 'home', section: null };
  }

  function jump(top, instant) {
    window.scrollTo({ top: Math.max(0, top), behavior: (instant || reduceMotion.matches) ? 'instant' : 'smooth' });
  }

  /* After a call to action the visitor lands in the form itself; otherwise on the page title. */
  function focusView() {
    const field = (fromCta && finePointer.matches) ? $('form[data-form] .field input, form[data-form] .field select', main) : null;
    const title = $('.page__title', main);
    fromCta = false;
    if (field) field.focus({ preventScroll: true });
    else if (title) title.focus({ preventScroll: true });
  }

  function route(initial) {
    const r = parseHash();
    if (state.menuOpen) setMenu(false, true);
    const changed = r.view !== state.view;
    const via = navFrom;
    navFrom = null;
    if (changed) {
      if (state.view === 'home') homeY = window.scrollY || 0;
      state.view = r.view;
      root.classList.remove('intro'); /* the opening sequence plays once, never on a re-render */
      renderMain();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (r.view !== 'home') {
      if (changed && !initial) focusView();
      else if (!initial) { jump(0, false); focusView(); }
      fromCta = false;
      onScroll();
      return;
    }
    fromCta = false;
    if (r.cap) setCap(r.cap, true);
    const target = r.cap ? $('#capabilities-' + r.cap) : (r.section && r.section !== 'home' ? $('#' + r.section) : null);
    const place = (instant) => {
      const top = target.getBoundingClientRect().top + (window.scrollY || 0) - (r.cap ? 96 : 0);
      jump(top, instant);
    };
    /* the browser's Back, or the view's own back link, returns to the place the visitor left */
    const restore = changed && !initial && !r.cap && via !== 'link' && homeY > 0;
    const go = () => {
      if (restore) {
        jump(homeY, true);
      } else if (target) {
        place(changed || initial);
        if (!initial && !r.cap) target.focus({ preventScroll: true });
        if (initial) settle = () => { if (target.isConnected) { place(true); onScroll(); } };
      } else if (!changed && !initial) {
        jump(0, false);
      }
      onScroll();
    };
    if (changed || initial) window.requestAnimationFrame(go); else go();
  }

  function navigate(name) {
    if ('#' + name === window.location.hash) route(false);
    else window.location.hash = name;
  }

  /* ---------- capabilities accordion ---------- */
  function setCap(id, force) {
    const next = (state.openCap === id && !force) ? null : id;
    if (next === state.openCap) return;
    state.openCap = next;
    $$('.acc__item', main).forEach((it) => {
      const open = it.dataset.cap === next;
      it.classList.toggle('is-open', open);
      $('.acc__btn', it).setAttribute('aria-expanded', String(open));
      const panel = $('.acc__panel', it);
      if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
    });
  }

  /* Keep the clicked row where it is while the panel above it closes. */
  function holdInView(el, ms) {
    const top0 = el.getBoundingClientRect().top;
    const t0 = window.performance.now();
    const tick = (now) => {
      const d = el.getBoundingClientRect().top - top0;
      if (Math.abs(d) > 0.5) window.scrollBy({ top: d, behavior: 'instant' });
      if (now - t0 < ms) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  /* ---------- challenges: a list beside its answer on wide screens, an accordion on small ones ---------- */
  function setChal(i, canClose) {
    const next = (canClose && state.chal === i) ? -1 : i;
    if (next === state.chal) return;
    state.chal = next;
    const list = $('.chal__list', main);
    if (list) list.classList.add('is-live');
    $$('.chal__h', main).forEach((h, k) => {
      const on = k === next;
      h.classList.toggle('is-active', on);
      $('.chal__btn', h).setAttribute('aria-expanded', String(on));
    });
    $$('.chal__panel', main).forEach((p, k) => {
      const on = k === next;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('inert'); else p.setAttribute('inert', '');
    });
  }

  /* ---------- tabbed sets: the five method stages and the five purchase barriers ---------- */
  function setTabs(scope, tabSel, viewSel, i) {
    $$(tabSel, scope).forEach((b, k) => {
      const on = k === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle('is-past', k < i);
    });
    $$(viewSel, scope).forEach((v, k) => {
      const on = k === i;
      v.classList.toggle('is-active', on);
      if (on) v.removeAttribute('inert'); else v.setAttribute('inert', '');
    });
  }

  function setStage(i, viaNext) {
    const fw = $('.fw', main);
    if (i !== state.stage) {
      state.stage = i;
      if (fw) { fw.classList.add('is-live'); setTabs(fw, '.fw__tab', '.fw__view', i); }
    }
    if (fw && viaNext) {
      const tab = $('#fw-tab-' + i, fw);
      if (tab) tab.focus({ preventScroll: true });
      const top = fw.getBoundingClientRect().top;
      if (top < 70) jump(top + (window.scrollY || 0) - 90, false);
    }
  }

  function setBarrier(i) {
    if (i === state.barrier) return;
    state.barrier = i;
    const box = $('.think__grid', main);
    if (box) { box.classList.add('is-live'); setTabs(box, '.think__tab', '.think__view', i); }
  }

  /* ---------- intelligence workbench ---------- */
  function setLens(i) {
    if (i === state.lens || i < 0 || i > 2) return;
    state.lens = i;
    const wb = $('.wb', main);
    if (wb) { wb.classList.add('is-live'); setTabs(wb, '.wb__tab', '.wb__view', i); }
  }

  function setMapRow(i) {
    if (i === state.mapRow) return;
    state.mapRow = i;
    $$('.map__row', main).forEach((tr, k) => {
      const on = k === i;
      tr.classList.toggle('is-on', on);
      const b = $('.map__btn', tr);
      if (b) b.setAttribute('aria-pressed', String(on));
    });
    const read = $('#map-read', main);
    if (!read) return;
    read.innerHTML = tplMapRead(i);
    read.classList.remove('is-swap');
    void read.offsetWidth; /* restart the entrance */
    read.classList.add('is-swap');
  }

  function setRound(i) {
    if (i === state.round || i < 0 || i > 2) return;
    state.round = i;
    const tm = $('.tm', main);
    if (!tm) return;
    const hadFocus = !!(doc.activeElement && tm.contains(doc.activeElement));
    tm.innerHTML = tplTestBody();
    tm.classList.remove('is-swap');
    void tm.offsetWidth;
    tm.classList.add('is-swap');
    if (hadFocus) { const b = $('[data-round="' + i + '"]', tm); if (b) b.focus({ preventScroll: true }); }
  }

  /* ---------- menu ---------- */
  function setMenu(open, silent) {
    state.menuOpen = open;
    root.classList.toggle('menu-open', open);
    menu.hidden = false;
    window.requestAnimationFrame(() => menu.classList.toggle('is-open', open));
    if (!open) window.setTimeout(() => { if (!state.menuOpen) menu.hidden = true; }, 520);
    main.inert = open; footer.inert = open;
    const btn = $('.hdr__menu', header);
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      $('.hdr__menu-t', btn).textContent = open ? T.nav.close : T.nav.menu;
      if (!open && !silent) btn.focus({ preventScroll: true });
    }
    onScroll();
  }

  /* ---------- language ---------- */
  /* a form that was submitted with errors keeps its marks, now in the new language */
  function markFailed() {
    $$('form[data-form]', main).forEach((form) => {
      const id = form.dataset.form;
      if (!state.forms[id] || !state.forms[id].failed) return;
      let bad = false;
      fieldsOf(id).forEach((key) => { if (!checkField(form, key)) bad = true; });
      const sum = $('.form__sum', form);
      if (sum && bad) { sum.hidden = false; sum.textContent = T.form.errSummary; }
    });
  }
  function setLang(lang) {
    if (lang === state.lang || !P.i18n[lang]) return;
    /* keep the reader's place: remember the section in view and how far into it they are */
    let anchor = null; let ratio = 0;
    if (state.view === 'home') {
      $$('main > section', doc).forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 1 && r.bottom > 1) { anchor = $$('main > section').indexOf(s); ratio = -r.top / Math.max(1, r.height); }
      });
    }
    const y = window.scrollY || 0;
    const active = doc.activeElement;
    const wasMenu = state.menuOpen;
    const focusLang = active && active.dataset ? active.dataset.lang : null;
    const inMenu = !!(active && active.closest && active.closest('#menu'));
    const inFooter = !!(active && active.closest && active.closest('#site-footer'));
    /* hosted site: each language has its own address, so changing language opens that page,
       carrying the reader's place and anything typed into a form (this tab only, for one minute) */
    if (PAGE && PAGE.urls && PAGE.urls[lang]) {
      store.set('lang', lang);
      try { window.sessionStorage.setItem(CARRY, JSON.stringify({ t: Date.now(), forms: state.forms, anchor, ratio, y, focusLang: !!focusLang })); } catch (e) { /* private mode: the page still changes */ }
      window.location.href = PAGE.urls[lang] + (window.location.hash || '');
      return;
    }
    state.lang = lang;
    store.set('lang', lang);
    root.classList.remove('intro'); /* the opening sequence plays once, never on a re-render */
    renderAll(false);
    markFailed();
    if (state.view === 'home' && anchor != null) {
      const s = $$('main > section')[anchor];
      if (s) window.scrollTo({ top: s.offsetTop + ratio * s.offsetHeight, behavior: 'instant' });
    } else {
      window.scrollTo({ top: y, behavior: 'instant' });
    }
    if (wasMenu) { menu.hidden = false; menu.classList.add('is-open'); main.inert = true; footer.inert = true; }
    if (focusLang) {
      const scope = inMenu ? menu : (inFooter ? footer : header);
      const b = $('[data-lang="' + lang + '"]', scope);
      if (b) b.focus({ preventScroll: true });
    }
    onScroll();
  }

  /* ---------- forms ---------- */
  function readForm(form) {
    const id = form.dataset.form;
    const v = state.forms[id].v;
    fieldsOf(id).forEach((key) => {
      const def = FIELD[key];
      if (def.type === 'checks') v[key] = $$('input[name="' + key + '"]:checked', form).map((i) => i.value);
      else if (def.type === 'radios') { const c = $('input[name="' + key + '"]:checked', form); v[key] = c ? c.value : ''; }
      else if (def.type === 'consent') v[key] = !!$('#' + id + '-' + key, form).checked;
      else { const el = $('#' + id + '-' + key, form); v[key] = el ? el.value : ''; }
    });
    SHARED.forEach((k) => { if (k in v) state.shared[k] = v[k]; });
    return v;
  }

  function setError(form, key, msg) {
    const id = form.dataset.form + '-' + key;
    const box = $('[data-field="' + key + '"]', form);
    const err = $('#' + id + '-err', form);
    const input = $('input#' + id + ', select#' + id + ', textarea#' + id, form);
    if (!box || !err) return;
    box.classList.toggle('has-error', !!msg);
    err.hidden = !msg;
    err.textContent = msg || '';
    if (input) {
      if (msg) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', id + '-err'); }
      else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
    }
  }

  function checkField(form, key) {
    const F = T.form;
    const id = form.dataset.form;
    const def = FIELD[key];
    const v = state.forms[id].v;
    const val = v[key];
    const req = isReq(id, key);
    let msg = '';
    if (def.type === 'consent') { if (!val) msg = F.errConsent; }
    else if (def.type === 'radios' || def.type === 'select') { if (req && (val === '' || val == null)) msg = F.errSelect; }
    else if (def.type === 'email') {
      const s = trim(val);
      if (s) { if (!EMAIL_RE.test(s)) msg = F.errEmail; }
      else if (req) msg = F.errRequired;
      else if (id === 'confidential') {
        /* the confidential form needs one way to reach the visitor, matching the method they chose */
        if (v.method === 'email') msg = F.errNeedEmail;
        else if (!v.method && !trim(v.phone)) msg = F.errContact;
      }
    }
    else if (def.type === 'tel') {
      const s = trim(val);
      if (s) { if (!PHONE_RE.test(s) || s.replace(/\D/g, '').length < 7) msg = F.errPhone; }
      else if (id === 'confidential' && v.method && v.method !== 'email') msg = F.errNeedPhone;
    }
    else if (def.type === 'text' || def.type === 'textarea') { if (req && !trim(val)) msg = F.errRequired; }
    setError(form, key, msg);
    return !msg;
  }

  function showDone(id) {
    swapForm(id);
    const title = $('#' + id + '-done');
    if (!title) return;
    title.focus({ preventScroll: true });
    const top = title.getBoundingClientRect().top;
    if (top < 90 || top > window.innerHeight * 0.7) jump(top + (window.scrollY || 0) - 140, false);
  }

  function submitForm(form) {
    const id = form.dataset.form;
    const st = state.forms[id];
    if (st.status === 'sending') return;
    readForm(form);
    let first = null;
    fieldsOf(id).forEach((key) => { if (!checkField(form, key) && !first) first = key; });
    const sum = $('.form__sum', form);
    st.failed = !!first;
    if (first) {
      sum.hidden = false; sum.textContent = T.form.errSummary;
      const el = $('#' + id + '-' + first + ' input, input#' + id + '-' + first + ', select#' + id + '-' + first + ', textarea#' + id + '-' + first, form);
      if (el) el.focus();
      return;
    }
    sum.hidden = true;
    /* Honest by construction: "sent" is shown only after the form service has confirmed it. */
    const finish = (sent) => { st.status = sent ? 'sent' : 'ready'; showDone(id); };
    const trap = $('input[name="primora_hp"]', form);
    const kind = id === 'confidential' ? 'confidential' : 'inquiry';
    const cfg = ((P.config.forms || {})[kind]) || {};
    if ((trap && trap.value) || !cfg.endpoint) { finish(false); return; }
    st.status = 'sending';
    const btn = $('button[type="submit"]', form);
    if (btn) { btn.disabled = true; const l = $('[data-submit-label]', btn); if (l) l.textContent = T.form.sending; }
    deliver(kind, payloadOf(id)).then(finish);
  }

  function swapForm(id) {
    const cur = $('[data-form-wrap="' + id + '"]', main);
    if (!cur) return;
    const tmp = doc.createElement('div');
    tmp.innerHTML = tplForm(id);
    cur.replaceWith(tmp.firstElementChild);
  }

  function copyFrom(btn) {
    const area = $('#' + btn.dataset.target);
    const wrap = btn.closest('.done');
    const msg = wrap ? $('.done__msg', wrap) : null;
    const label = $('[data-copy-label]', btn);
    if (!area) return;
    const ok = () => { if (label) label.textContent = T.form.copied; if (msg) msg.textContent = ''; window.setTimeout(() => { if (label) label.textContent = T.form.copy; }, 2400); };
    const fail = () => { area.focus(); area.select(); if (msg) msg.textContent = T.form.copyFail; };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(area.value).then(ok, fail);
      else fail();
    } catch (e) { fail(); }
  }

  /* A call to action can carry the services it relates to, and the challenge it came from. */
  function primeInquiry(link) {
    const f = state.forms.inquiry;
    const v = f.v;
    const pre = link.dataset.preselect;
    if (pre) {
      v.services = Array.isArray(v.services) ? v.services : [];
      pre.split(',').forEach((c) => { if (CAPS.indexOf(c) >= 0 && v.services.indexOf(c) < 0) v.services.push(c); });
      if (v.services.length) state.more.inquiry = true;
    }
    const topic = link.dataset.topic;
    if (topic != null && topic !== '' && !trim(v.message)) {
      const it = T.challenges.items[Number(topic)];
      if (it) v.message = it.q;
    }
    if (f.status !== 'sending') f.status = 'idle';
  }

  /* ---------- events ---------- */
  doc.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!(t instanceof Element)) return;

    const langBtn = t.closest('[data-lang]');
    if (langBtn) { setLang(langBtn.dataset.lang); return; }

    const acc = t.closest('[data-acc]');
    if (acc) {
      const willClose = state.openCap === acc.dataset.acc;
      setCap(acc.dataset.acc, false);
      if (!willClose && !reduceMotion.matches) holdInView(acc, 760);
      return;
    }

    const chal = t.closest('[data-chal]');
    if (chal) {
      const i = Number(chal.dataset.chal);
      const small = !wide.matches;
      const opening = state.chal !== i;
      setChal(i, small);
      if (small && opening && !reduceMotion.matches) holdInView(chal, 640);
      return;
    }

    const stage = t.closest('[data-stage]');
    if (stage) { setStage(Number(stage.dataset.stage), !!stage.dataset.next); return; }

    const barrier = t.closest('[data-barrier]');
    if (barrier) { setBarrier(Number(barrier.dataset.barrier)); return; }

    const lens = t.closest('button[data-lens]');
    if (lens) { setLens(Number(lens.dataset.lens)); return; }

    const mapRow = t.closest('[data-maprow]');
    if (mapRow) { setMapRow(Number(mapRow.dataset.maprow)); return; }

    const round = t.closest('[data-round]');
    if (round) { setRound(Number(round.dataset.round)); return; }

    const action = t.closest('[data-action]');
    if (action) {
      const a = action.dataset.action;
      if (a === 'menu') setMenu(!state.menuOpen);
      else if (a === 'copy') copyFrom(action);
      else if (a === 'edit') {
        const id = action.dataset.form;
        state.forms[id].status = 'idle';
        swapForm(id);
        const f = $('#' + id + '-name');
        if (f) f.focus({ preventScroll: true });
      }
      return;
    }

    if (t.closest('#skip')) { ev.preventDefault(); const h = $('h1', main); if (h) h.focus(); return; }

    const link = t.closest('a[href^="#"]');
    if (link) {
      ev.preventDefault();
      const name = link.getAttribute('href').slice(1);
      /* "Back to top" on a form or notice view goes to the top of that view, not out of it */
      if (link.dataset.top != null && state.view !== 'home') {
        jump(0, false);
        const title = $('.page__title', main);
        if (title) title.focus({ preventScroll: true });
        return;
      }
      navFrom = link.classList.contains('page__back') ? 'back' : 'link';
      if (name === 'brief') primeInquiry(link);
      /* a specimen in the method opens the matching reading of the worked example */
      if (link.dataset.lens != null) setLens(Number(link.dataset.lens));
      fromCta = name === 'brief' || name === 'confidential';
      navigate(name);
    }
  });

  doc.addEventListener('submit', (ev) => {
    const form = ev.target.closest ? ev.target.closest('form[data-form]') : null;
    if (!form) return;
    ev.preventDefault();
    submitForm(form);
  });

  doc.addEventListener('input', (ev) => {
    const form = ev.target.closest ? ev.target.closest('form[data-form]') : null;
    if (!form) return;
    readForm(form);
    if (ev.target.name === 'services' && ev.target.value === SENSITIVE) {
      const flag = $('[data-sensitive]', form);
      if (flag) flag.innerHTML = ev.target.checked ? sensitiveNote() : '';
    }
    const box = ev.target.closest('[data-field]');
    if (box && box.classList.contains('has-error')) checkField(form, box.dataset.field);
    /* choosing a contact method changes which of email and phone is needed */
    if (form.dataset.form === 'confidential' && box && (box.dataset.field === 'method' || box.dataset.field === 'email' || box.dataset.field === 'phone')) {
      ['email', 'phone'].forEach((k) => { const b = $('[data-field="' + k + '"]', form); if (b && b.classList.contains('has-error')) checkField(form, k); });
    }
  });

  /* remember whether the optional details are open, so a language change keeps them open */
  doc.addEventListener('toggle', (ev) => {
    const d = ev.target;
    if (d && d.dataset && d.dataset.more) state.more[d.dataset.more] = !!d.open;
  }, true);

  doc.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { if (state.menuOpen) setMenu(false); return; }
    const tab = ev.target.closest ? ev.target.closest('[role="tab"]') : null;
    if (!tab) return;
    const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'));
    const i = tabs.indexOf(tab);
    let n = -1;
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') n = (i + 1) % tabs.length;
    else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
    else if (ev.key === 'Home') n = 0;
    else if (ev.key === 'End') n = tabs.length - 1;
    if (n < 0) return;
    ev.preventDefault();
    if (tab.dataset.stage != null) setStage(n, false);
    else if (tab.dataset.barrier != null) setBarrier(n);
    else if (tab.dataset.lens != null) setLens(n);
    tabs[n].focus();
  });

  /* on wide screens, moving through the challenges with the keyboard shows each answer */
  doc.addEventListener('focusin', (ev) => {
    if (!wide.matches) return;
    const b = ev.target.closest ? ev.target.closest('[data-chal]') : null;
    if (b) setChal(Number(b.dataset.chal), false);
  });

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (state.menuOpen && window.innerWidth > 999) setMenu(false, true);
    fitWordmark(); requestScroll();
  });
  window.addEventListener('hashchange', () => route(false));
  const listen = (mq, fn) => { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); };
  /* the wide layout always shows one answer */
  listen(wide, () => { if (wide.matches && state.chal < 0) setChal(0, false); });

  /* ---------- start ---------- */
  function start(saved) {
    saved = saved || {};
    let asked = null;
    try { asked = new window.URLSearchParams(window.location.search).get('lang'); } catch (e) { asked = null; }
    const browser = String((window.navigator && window.navigator.language) || '').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en';
    const savedLang = (asked && P.i18n[asked] ? asked : null) || saved.lang || store.get('lang') || browser;
    if (savedLang && P.i18n[savedLang]) state.lang = savedLang;
    if (PAGE && P.i18n[PAGE.lang]) {
      /* the address decides the language; a reader who chose the other one before, or asks for it, is sent there */
      /* ?lang= always counts; a saved choice only on the main address, so a search result opens as found */
      const want = (asked && P.i18n[asked]) ? asked : (PAGE.root ? store.get('lang') : null);
      if (PAGE.urls && want && want !== PAGE.lang && PAGE.urls[want]) {
        window.location.replace(PAGE.urls[want] + (window.location.hash || ''));
        return;
      }
      if (asked && P.i18n[asked] && asked === PAGE.lang) store.set('lang', asked);
      state.lang = PAGE.lang;
    }
    if (saved.forms && saved.forms.credentials && saved.forms.inquiry && saved.forms.confidential) {
      state.forms = saved.forms;
      Object.keys(state.forms).forEach((k) => { if (state.forms[k].status === 'sending') state.forms[k].status = 'idle'; });
    }
    if (saved.shared && typeof saved.shared === 'object') state.shared = saved.shared;
    if (saved.openCap === null || CAPS.indexOf(saved.openCap) >= 0) state.openCap = saved.openCap;
    const within = (n, max, fallback) => (typeof n === 'number' && n >= 0 && n <= max ? n : fallback);
    state.chal = within(saved.chal, 7, wide.matches ? 0 : -1);
    state.stage = within(saved.stage, 4, 0);
    state.barrier = within(saved.barrier, 4, 0);
    state.lens = within(saved.lens, 2, 0);
    state.mapRow = within(saved.mapRow, DEMO.map.length - 1, 4);
    state.round = within(saved.round, 2, 0);

    state.view = parseHash().view;
    let carry = null;
    if (PAGE) {
      try { carry = JSON.parse(window.sessionStorage.getItem(CARRY) || 'null'); window.sessionStorage.setItem(CARRY, 'null'); } catch (e) { carry = null; }
      if (!carry || typeof carry.t !== 'number' || Date.now() - carry.t > 60000) carry = null;
    }
    if (carry && carry.forms && carry.forms.credentials && carry.forms.inquiry && carry.forms.confidential) {
      state.forms = carry.forms;
      Object.keys(state.forms).forEach((k) => { if (state.forms[k].status === 'sending') state.forms[k].status = 'idle'; });
    }
    /* a page that arrives already drawn (hosted build) starts the opening sequence from its own markup; it is dropped here when it should not play */
    if (!introPlayed && !carry && !reduceMotion.matches && state.view === 'home' && (window.scrollY || 0) < 40) root.classList.add('intro');
    else root.classList.remove('intro');
    introPlayed = true;
    renderAll();
    route(true);
    if (carry) {
      markFailed();
      const sec = typeof carry.anchor === 'number' ? $$('main > section')[carry.anchor] : null;
      const part = typeof carry.ratio === 'number' ? carry.ratio : 0;
      const put = sec ? () => window.scrollTo({ top: sec.offsetTop + part * sec.offsetHeight, behavior: 'instant' })
        : () => window.scrollTo({ top: typeof carry.y === 'number' ? carry.y : 0, behavior: 'instant' });
      put();
      settle = put; /* put back again once the fonts have set the headlines */
      if (carry.focusLang) { const b = $('[data-lang="' + state.lang + '"]', header); if (b) b.focus({ preventScroll: true }); }
      onScroll();
    }
    root.classList.add('is-ready');
    window.setTimeout(() => root.classList.remove('intro'), 2600);
    /* Headlines re-wrap when the web fonts arrive, which moves everything below them. A visitor who
       opened a link to a section is put back on it, unless they have already started to move. */
    const release = () => { settle = null; };
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((t) => window.addEventListener(t, release, { once: true, passive: true }));
    const settled = () => { layoutHero(); fitWordmark(); if (settle) settle(); settle = null; onScroll(); };
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(settled); else settle = null;
    /* a font that arrives later (a weight first used further down, or a slow line) changes the measure again */
    if (doc.fonts && doc.fonts.addEventListener) doc.fonts.addEventListener('loadingdone', () => { layoutHero(); fitWordmark(); });
    window.setTimeout(release, 4000);
  }

  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) {
    hot.snapshot(() => ({ lang: state.lang, forms: state.forms, shared: state.shared, openCap: state.openCap, chal: state.chal, stage: state.stage, barrier: state.barrier, lens: state.lens, mapRow: state.mapRow, round: state.round }));
  }
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
