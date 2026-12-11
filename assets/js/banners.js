/* Golden Guild scoreboards: banner styles, company banners, ticker chips, full boards. Demo data only. */
(function () {
  'use strict';
  const GG = window.GG;
  const { $, $$, icon, badge } = GG;

  const tm = (t) => `<span class="tm ${t}"><s class="glow"></s><i class="crest ${t}">${t === 'h' ? 'H' : 'A'}</i><b class="nm" data-f="${t}n"></b><em class="sc" data-flip data-f="${t}s"></em></span>`;
  const flag = (s) => (s === 'hockey'
    ? `<span class="flag pp off" data-when="pp">Power play <i data-f="ppt"></i></span>`
    : `<span class="flag ft off" data-when="ft">Free throws <i data-f="ftt"></i></span>`);
  const demo = '<span class="chip demo">Demo</span>';
  const live = '<span class="chip live"><i class="dot"></i>Live</span>';
  const dots = (k) => `<span class="dots" data-dots="${k}"><i></i><i></i><i></i><i></i><i></i></span>`;

  const ST = {};
  /* 1. minimal live-score strip */
  ST.strip = (s) => `<div class="bn st-strip gm" data-sport="${s}">${badge(s, 'sm')}${demo}${tm('h')}<span class="dash">–</span>${tm('a')}<span class="pc"><b data-f="per"></b><i data-f="clk"></i></span>${flag(s)}</div>`;
  /* 2. full-bleed arena scoreboard */
  ST.jumbo = (s) => {
    const hk = s === 'hockey';
    const stat = hk
      ? `<div class="statrow"><span class="lbl">Shots</span><b data-f="shh"></b><div class="bar"><u data-bar="sh"></u></div><b data-f="sha"></b></div>`
      : `<div class="statrow"><span class="lbl">Fouls</span>${dots('fh')}<span class="mid">Home · Away</span>${dots('fa')}</div>`;
    return `<div class="bn st-jumbo gm" data-sport="${s}">
      <header class="jb-top">${badge(s, 'sm')}<b class="jb-title">${hk ? 'Hockey arena board' : 'Basketball arena board'}</b>${demo}${live}</header>
      <div class="jb-main">
        <div class="jb-team h"><s class="glow"></s><i class="crest h">H</i><b class="nm" data-f="hn"></b><em class="big" data-flip data-f="hs"></em></div>
        <div class="jb-mid"><div class="led per" data-f="perl"></div><div class="led clk" data-f="clk"></div></div>
        <div class="jb-team a"><s class="glow"></s><i class="crest a">A</i><b class="nm" data-f="an"></b><em class="big" data-flip data-f="as"></em></div>
      </div>
      <footer class="jb-stats">${stat}${hk
        ? `<span class="alert pp off" data-when="pp"><i class="pulse"></i>Power play · <b data-f="ppt"></b></span>`
        : `<span class="alert ft off" data-when="ft"><i class="pulse"></i>Free throws · <b data-f="ftt"></b></span>`}</footer>
    </div>`;
  };
  /* 3. compact mobile ticker */
  ST.mobile = (s) => `<div class="bn st-mobile gm" data-sport="${s}">${badge(s, 'xs')}<span class="m-sc"><i class="crest h">H</i><em class="sc" data-flip data-f="hs"></em><u>–</u><em class="sc" data-flip data-f="as"></em><i class="crest a">A</i></span><span class="pc"><b data-f="per"></b><i data-f="clk"></i></span>${demo}</div>`;
  /* 5. scrolling multi-game marquee item */
  const chipGame = (s) => `<span class="mq-it gm" data-sport="${s}">${badge(s, 'xs')}<span class="mq-s"><b data-f="hn"></b><em class="sc" data-flip data-f="hs"></em><u>–</u><em class="sc" data-flip data-f="as"></em><b data-f="an"></b></span><span class="pc"><b data-f="per"></b><i data-f="clk"></i></span></span>`;
  ST.marquee = (sports) => {
    const items = sports.map(chipGame).join('<span class="sep">◆</span>') + '<span class="sep">◆</span><span class="mq-it next">Up next · Home vs Away</span><span class="sep">◆</span><span class="mq-it sp">Sponsor slot</span><span class="sep">◆</span>';
    return `<div class="bn st-marquee"><div class="mq-lead">${demo}</div><div class="mq-view"><div class="mq-track"><div class="mq-grp">${items}</div><div class="mq-grp" aria-hidden="true">${items.replace(/data-f=/g, 'data-x=')}</div></div></div><button class="btn mq-ctl" aria-label="Pause or play scrolling">${icon('pause')}</button></div>`;
  };
  /* 6. score celebration takeover */
  ST.takeover = (s) => `<div class="bn st-takeover gm" data-sport="${s}"><div class="tk-base">${badge(s, 'sm')}${demo}${tm('h')}<span class="dash">–</span>${tm('a')}<span class="pc"><b data-f="per"></b><i data-f="clk"></i></span></div><div class="tk-over"></div></div>`;
  /* 7. sponsor-slot variant */
  ST.sponsor = (s) => `<div class="bn st-sponsor gm" data-sport="${s}"><div class="sp-live">${badge(s, 'sm')}${tm('h')}<span class="dash">–</span>${tm('a')}<span class="pc"><b data-f="per"></b><i data-f="clk"></i></span></div><div class="sp-slot"><span class="sp-lbl">Sponsor slot</span><div class="sp-rot"><span class="sp-it on">Slot 1</span><span class="sp-it">Slot 2</span><span class="sp-it">Slot 3</span></div></div></div>`;
  /* 4. split two-league view */
  const half = (s) => `<div class="sp-half gm" data-sport="${s}"><div class="sp-hd">${badge(s, 'sm')}<span class="pc"><b data-f="per"></b><i data-f="clk"></i></span>${flag(s)}</div><div class="sp-rows">${tm('h')}${tm('a')}</div></div>`;
  ST.split = () => `<div class="bn st-split">${half('hockey')}<div class="sp-mid">${demo}<span class="vsd">VS</span></div>${half('basketball')}</div>`;

  GG.STYLES = [
    { id: 'strip', name: 'Live-score strip', note: 'Minimal', icon: 'banner', both: false },
    { id: 'jumbo', name: 'Arena scoreboard', note: 'Full-bleed', icon: 'board', both: false },
    { id: 'mobile', name: 'Mobile ticker', note: 'Compact', icon: 'ticker', both: false },
    { id: 'split', name: 'Two-league split', note: 'Hockey + basketball', icon: 'swap', both: true },
    { id: 'marquee', name: 'Multi-game marquee', note: 'Scrolling', icon: 'ticker', both: true },
    { id: 'takeover', name: 'Score takeover', note: 'Goal and basket burst', icon: 'spark', both: false },
    { id: 'sponsor', name: 'Sponsor slot', note: 'Rotating slot', icon: 'star', both: false }
  ];
  GG.styleHTML = (id, sport) => {
    if (id === 'split') return ST.split();
    if (id === 'marquee') return ST.marquee(['hockey', 'basketball']);
    return ST[id](sport);
  };

  /* ----- takeover wiring ----- */
  GG.burst = (host, o) => {
    const hk = o.sport === 'hockey';
    const word = hk ? 'GOAL!' : o.pts === 3 ? '3-POINTER!' : 'BASKET!';
    const el = document.createElement('div');
    el.className = 'burst' + (GG.reduced ? ' rm' : '');
    el.innerHTML = `<div class="b-dim"></div><div class="b-ring"></div><div class="b-wrap"><b class="b-word">${word}</b><span class="b-sub">${o.team === 'h' ? 'Home' : 'Away'} +${o.pts}</span></div>`;
    host.append(el);
    const A = GG.anim;
    A($('.b-dim', el), [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 2200, easing: 'linear' });
    A($('.b-wrap', el), [{ transform: 'scale(2.6)', opacity: 0, easing: GG.POP }, { transform: 'scale(1)', opacity: 1, offset: 0.16 }, { transform: 'scale(1)', opacity: 1, offset: 0.85 }, { transform: 'scale(.94)', opacity: 0 }], { duration: 2200, easing: 'linear' });
    if (!GG.reduced) {
      A($('.b-ring', el), [{ transform: 'scale(.2)', opacity: 0.9 }, { transform: 'scale(3)', opacity: 0 }], { duration: 1200 });
      const cols = hk ? ['#F3DC8F', '#8FD3FF', '#fff'] : ['#F3DC8F', '#CFC3AC', '#fff'];
      for (let i = 0; i < 22; i++) {
        const p = document.createElement('i');
        p.className = 'pt';
        p.style.background = cols[i % 3];
        el.append(p);
        const a = (i / 22) * Math.PI * 2, r = 120 + (i % 4) * 40;
        A(p, [{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r * 0.6}px)) scale(.3)`, opacity: 0 }], { duration: 1100 + (i % 5) * 120, delay: 120 });
      }
    }
    setTimeout(() => el.remove(), 2400);
  };

  /* ----- mount a style card's banner ----- */
  GG.mountStyle = (host, id, sport, games) => {
    host.innerHTML = GG.styleHTML(id, sport);
    GG.mount(host, games);
    if (id === 'marquee') {
      const grp = $$('.mq-grp', host)[1];
      grp.innerHTML = grp.innerHTML.replace(/data-x=/g, 'data-f=');
      GG.mount(host, games);
      const ctl = $('.mq-ctl', host), tr = $('.mq-track', host);
      let paused = false;
      ctl.addEventListener('click', (e) => {
        e.stopPropagation(); paused = !paused;
        tr.style.animationPlayState = paused ? 'paused' : 'running';
        ctl.innerHTML = icon(paused ? 'play' : 'pause');
      });
    }
    if (id === 'takeover') {
      const g = games[sport];
      const over = $('.tk-over', host);
      const sub = { g, fn: (r) => GG.burst(over, { sport, team: r.team, pts: r.pts }) };
      GG.onScore(g, sub.fn);
    }
    if (id === 'sponsor') {
      const its = $$('.sp-it', host);
      let i = 0;
      const rot = () => {
        if (!host.isConnected) return;
        its[i].classList.remove('on'); i = (i + 1) % its.length; its[i].classList.add('on');
        GG.anim(its[i], [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400 });
        setTimeout(rot, 2600);
      };
      setTimeout(rot, 2600);
    }
  };

  /* ---------- company banner / ticker chip / full board ---------- */
  const cg = (s) => `<span class="gm cbg" data-sport="${s}"><i class="si ${s}">${icon(s)}</i><span class="cs"><em class="sc" data-flip data-f="hs"></em><u>–</u><em class="sc" data-flip data-f="as"></em></span><span class="pc"><b data-f="per"></b><i data-f="clk"></i></span></span>`;
  const badgesFor = (def, size) => {
    if (def.kind === 'master') return GG.badgePair(size);
    if (def.kind === 'league') return badge(def.sports[0], size);
    if (def.kind === 'company') return `<span class="ico-b">${icon(def.icon)}</span>`;
    return `<span class="ico-b">${icon(def.icon)}</span>`;
  };
  GG.companyBanner = (def, href) => `<a class="cb" data-theme="${def.theme}" href="${href}" data-id="${def.id}">
    <span class="cb-art" aria-hidden="true"></span>
    <span class="cb-id">${badgesFor(def, 'md')}<span class="cb-tx"><b class="cb-name">${def.short}</b><em class="cb-tag">${def.tag}</em></span></span>
    <span class="cb-live">${def.sports.map(cg).join('')}</span>
    <span class="cb-end">${demo}<span class="go">${icon('chev')}</span></span></a>`;
  GG.tickItem = (def, href) => `<a class="tk-item${def.kind === 'master' ? ' lead' : ''}" data-theme="${def.theme}" href="${href}">
    ${badgesFor(def, 'sm')}<span class="tk-nm">${def.short}</span>${def.sports.map(cg).join('<span class="sep">·</span>')}</a>`;

  /* full board */
  /* master board: grouped by sport. Header = Basketball logo | GOLDEN GUILD | Hockey logo.
     Left column = Basketball League, right column = Hockey League, optional collapsible
     herringbone center column for extra sport sectors, solid snake separators between sports. */
  const LEAGUE = { basketball: 'Basketball League', hockey: 'Hockey League' };
  const compact = (s, label, sector) => {
    const hk = s === 'hockey';
    const stat = hk
      ? `<div class="mt-stat"><span class="lbl">Shots</span><b data-f="shh"></b><div class="bar"><u data-bar="sh"></u></div><b data-f="sha"></b></div>`
      : `<div class="mt-stat"><span class="lbl">Fouls</span><span class="dots" data-dots="fh"><i></i><i></i><i></i><i></i><i></i></span><span class="mid">H · A</span><span class="dots" data-dots="fa"><i></i><i></i><i></i><i></i><i></i></span></div>`;
    const row = (t) => `<div class="mt-row ${t}"><i class="crest ${t}">${t === 'h' ? 'H' : 'A'}</i><b class="nm" data-f="${t}n"></b><em class="mt-sc" data-flip data-f="${t}s"></em></div>`;
    return `<article class="mt bn${sector ? '' : ' gm'}" data-sport="${s}"${sector ? ` data-sector="${sector}"` : ''}>
      <header class="mt-top"><span class="mt-k">${label}</span>${demo}${live}</header>
      <div class="mt-main">
        <div class="mt-teams">${row('h')}${row('a')}</div>
        <div class="mt-mid"><span class="led per" data-f="per"></span><span class="led clk" data-f="clk"></span></div>
      </div>
      <footer class="mt-foot">${stat}${hk
        ? `<span class="flag pp off" data-when="pp">Power play <i data-f="ppt"></i></span>`
        : `<span class="flag ft off" data-when="ft">Free throws <i data-f="ftt"></i></span>`}</footer>
    </article>`;
  };
  const upNext = (s, time) => `<div class="mt mt-next bn" data-sport="${s}"><span class="mt-k">Up next</span><b class="mt-vs">Home vs Away</b><span class="mt-next-end"><span class="chip">${time}</span>${demo}</span></div>`;
  const snake = (cls) => `<div class="snake-sep ${cls}" aria-hidden="true"><svg preserveAspectRatio="none"><path class="snake-line"></path></svg></div>`;
  GG.masterBoardHTML = (def) => {
    const sectors = def.sectors || [];
    const hasCenter = sectors.length > 0;
    const col = (s, time) => `<section class="mb-col" data-sport="${s}" aria-label="${LEAGUE[s]}">
        <h2 class="mb-lbl"><span>${LEAGUE[s]}</span><span class="chip">${s === 'hockey' ? 'Ice' : 'Court'}</span></h2>
        <div class="mb-list">${compact(s, 'Live game')}${upNext(s, time)}</div>
      </section>`;
    const center = hasCenter ? `<section class="mb-center" id="mb-center" aria-label="Extra sport sectors">
        <h2 class="mb-lbl mb-lbl-c"><span>Extra sectors</span></h2>
        <div class="hb">${sectors.map((x) => compact(x.sport, x.label, x.id)).join('')}</div>
      </section>` : '';
    return `<section class="board mb" data-theme="${def.theme}" data-center="${hasCenter ? 'closed' : 'none'}">
      <span class="bd-art" aria-hidden="true"></span>
      <header class="mb-head">
        <span class="mb-logo" data-sport="basketball">${badge('basketball', 'md')}</span>
        <span class="mb-name"><b>${def.name}</b><em>${def.tag}</em><span class="mb-flags">${demo}${live}</span></span>
        <span class="mb-logo" data-sport="hockey">${badge('hockey', 'md')}</span>
      </header>
      ${hasCenter ? `<div class="mb-tools"><button class="btn mb-toggle" id="mb-toggle" type="button" aria-expanded="false" aria-controls="mb-center">${icon('plus')}<span>Extra sectors</span></button></div>` : ''}
      <div class="mb-body">
        ${col('basketball', '7:00')}
        ${snake('snake-a')}
        ${center}
        ${hasCenter ? snake('snake-b') : ''}
        ${col('hockey', '9:00')}
      </div>
      <footer class="bd-foot"><span class="bd-chips">${def.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</span><span class="sp-slot sm"><span class="sp-lbl">Sponsor slot</span></span></footer>
    </section>`;
  };
  /* Draw the snake separators as single SVG paths routed through the gutters between sport sections. */
  GG.drawSnakes = (board) => {
    const body = $('.mb-body', board); if (!body) return;
    const B = body.getBoundingClientRect();
    const open = board.dataset.center === 'open';
    const stacked = getComputedStyle(body).flexDirection === 'column';
    const box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - B.left, r: r.right - B.left, t: r.top - B.top, b: r.bottom - B.top }; };
    const vis = (e) => e.getClientRects().length > 0;
    const tiles = (sel) => $$(sel, body).filter(vis).map((e) => Object.assign(box(e), { sport: e.dataset.sport }));
    const r1 = (n) => n.toFixed(1);
    const place = (sep, horiz, x, y, w, h) => {
      Object.assign(sep.style, horiz
        ? { left: '0px', right: '0px', top: y + 'px', width: 'auto', height: h + 'px', bottom: 'auto' }
        : { left: x + 'px', right: 'auto', top: y + 'px', width: w + 'px', height: h + 'px', bottom: 'auto' });
      const svg = $('svg', sep);
      svg.setAttribute('viewBox', `0 0 ${Math.max(1, w || sep.clientWidth)} ${Math.max(1, h)}`);
    };
    const setD = (sep, d) => { $('path', sep).setAttribute('d', d); };
    const smooth = (pts) => { // smooth S-bends between successive points (vertical flow)
      let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const my = (y0 + y1) / 2;
        d += ` C${r1(x0)},${r1(my)} ${r1(x1)},${r1(my)} ${r1(x1)},${r1(y1)}`;
      }
      return d;
    };
    const seps = $$('.snake-sep', body);
    seps.forEach((s) => { s.hidden = false; });
    if (stacked) {
      const secs = [$('.mb-col[data-sport=basketball]', body), open ? $('.mb-center', body) : null, $('.mb-col[data-sport=hockey]', body)].filter(Boolean).map(box);
      seps.forEach((sep, i) => {
        if (i >= secs.length - 1) { sep.hidden = true; return; }
        const a = secs[i], b = secs[i + 1];
        const gap = b.t - a.b, h = Math.max(20, gap - 8), y = a.b + (gap - h) / 2;
        place(sep, true, 0, y, B.width, h);
        const x0 = 8, x1 = B.width - 8, m = (x0 + x1) / 2, q = (x1 - x0) / 4, cy = h / 2, amp = Math.min(7, h / 2 - 4);
        setD(sep, `M${x0},${cy} C${x0 + q * 0.6},${cy - amp} ${m - q * 0.6},${cy - amp} ${m},${cy} C${m + q * 0.6},${cy + amp} ${x1 - q * 0.6},${cy + amp} ${x1},${cy}`);
      });
      return;
    }
    const colB = box($('.mb-col[data-sport=basketball]', body)), colH = box($('.mb-col[data-sport=hockey]', body));
    const top = 0, bot = B.height;
    if (!open) {
      const sep = seps[0];
      const gl = colB.r, gr = colH.l, w = gr - gl;
      place(sep, false, gl, top, w, bot - top);
      const x = w / 2, h = bot - top, amp = Math.max(3, Math.min(8, w / 2 - 5));
      setD(sep, `M${r1(x)},0 C${r1(x + amp)},${r1(h * 0.17)} ${r1(x + amp)},${r1(h * 0.33)} ${r1(x)},${r1(h * 0.5)} C${r1(x - amp)},${r1(h * 0.67)} ${r1(x - amp)},${r1(h * 0.83)} ${r1(x)},${r1(h)}`);
      return;
    }
    /* open: one snake each side of the herringbone center column. Each snake is routed so every
       basketball tile stays on its left and every hockey tile on its right, following the staggered tile edges. */
    const cen = box($('.mb-center', body));
    const ct = tiles('.mb-center .mt');
    const bbT = tiles('.mb-col[data-sport=basketball] .mt');
    const hkT = tiles('.mb-col[data-sport=hockey] .mt');
    const PAD = 5;
    const routeSide = (sep, gl, gr, leftAll, rightAll) => {
      const w = Math.max(8, gr - gl);
      place(sep, false, gl, top, w, bot - top);
      const h = bot - top;
      const clamp = (x) => Math.max(PAD, Math.min(w - PAD, x - gl));
      const base = clamp((gl + gr) / 2);
      const pts = [[base, 0]];
      const N = 60;
      for (let k = 1; k < N; k++) {
        const y = (h * k) / N;
        const L = leftAll.filter((t) => y >= t.t - 4 && y <= t.b + 4);
        const R = rightAll.filter((t) => y >= t.t - 4 && y <= t.b + 4);
        const le = L.length ? Math.max(...L.map((t) => t.r)) : gl;
        const re = R.length ? Math.min(...R.map((t) => t.l)) : gr;
        pts.push([clamp((le + re) / 2), y]);
      }
      pts.push([base, h]);
      setD(sep, smooth(pts));
    };
    // left snake: basketball column tiles on the left; center tiles on the right (a basketball center tile is still right of this snake)
    routeSide(seps[0], colB.r, cen.l, bbT, ct);
    // right snake: center tiles on the left; hockey column tiles on the right
    routeSide(seps[1], cen.r, colH.l, ct, hkT);
  };

  /* center column toggle (tap only) */
  GG.wireMaster = (board) => {
    if (!board.classList.contains('mb')) return;
    const btn = $('#mb-toggle', board);
    const set = (open) => {
      board.dataset.center = open ? 'open' : 'closed';
      if (btn) { btn.setAttribute('aria-expanded', String(open)); btn.innerHTML = `${icon(open ? 'dash' : 'plus')}<span>${open ? 'Hide extra sectors' : 'Extra sectors'}</span>`; }
      requestAnimationFrame(() => GG.drawSnakes(board));
    };
    if (btn) {
      const wantOpen = GG.qs.get('center') === 'open';
      set(wantOpen);
      btn.addEventListener('click', () => set(board.dataset.center !== 'open'));
    }
    const redraw = () => GG.drawSnakes(board);
    redraw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
    window.addEventListener('resize', redraw);
    if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(board);
    setTimeout(redraw, 400);
  };

  GG.boardHTML = (def) => {
    if (def.kind === 'master') return GG.masterBoardHTML(def);
    const n = def.sports.length;
    return `<section class="board" data-theme="${def.theme}" data-n="${n}">
      <span class="bd-art" aria-hidden="true"></span>
      <header class="bd-top">${badgesFor(def, 'md')}<span class="bd-ttl"><b>${def.name}</b><em>${def.tag}</em></span>${demo}${live}</header>
      <div class="bd-games">${def.sports.map((s) => ST.jumbo(s)).join('')}</div>
      <footer class="bd-foot"><span class="bd-chips">${def.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</span><span class="sp-slot sm"><span class="sp-lbl">Sponsor slot</span></span></footer>
    </section>`;
  };
})();
