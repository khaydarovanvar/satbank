/* Records one Desmos Guide lesson video by driving the real page + the real
   Desmos calculator. usage: node record.js <lessonId> [baseUrl] */
const { chromium } = require('playwright');
const fs = require('fs');

const id = process.argv[2] || 'regression';
const BASE = process.argv[3] || 'http://localhost:8792/desmos-guide.html';
const S = JSON.parse(fs.readFileSync(`scripts/${id}.json`, 'utf8'));
const OUT = 'raw/' + id;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const CHROME_CSS = `
.vfilm{position:fixed;inset:0;z-index:99999;pointer-events:none;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
.vcap{position:absolute;left:0;right:0;bottom:0;padding:26px 196px 32px;text-align:center;
  background:linear-gradient(to top,rgba(10,22,40,.97) 62%,rgba(10,22,40,0));
  color:#fff;font-size:28px;line-height:1.42;font-weight:500;letter-spacing:-.01em;
  opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}
.vcap.on{opacity:1;transform:none}
/* three highlight colours: <b> a term, <em> a number, <mark> the answer */
.vcap b{color:#64e58f;font-weight:700}
.vcap em{color:#ffd166;font-weight:700;font-style:normal}
.vcap mark{background:#ffd166;color:#0a1628;font-weight:800;padding:2px 10px;border-radius:8px}
.vcap s{color:#ff8fa8;font-weight:700;text-decoration:none}
.vtitle{position:absolute;inset:0;background:#0a1628;color:#fff;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:18px;opacity:1;transition:opacity .55s}
.vtitle.off{opacity:0}
.vtitle .n{font-size:16px;letter-spacing:.24em;text-transform:uppercase;color:#64e58f;font-weight:700}
.vtitle h1{font:800 60px/1.1 Inter,system-ui,sans-serif;margin:0;letter-spacing:-.03em;text-align:center;max-width:76%}
.vtitle p{font-size:20px;color:#9fb3c8;margin:0}
.vend{position:absolute;inset:0;background:#0a1628;color:#fff;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;opacity:0;transition:opacity .5s}
.vend.on{opacity:1}
.vend h2{font:800 42px/1.15 Inter,system-ui,sans-serif;margin:0;letter-spacing:-.02em;text-align:center}
.vend p{font-size:20px;color:#64e58f;margin:0;font-weight:600}
.vbar{position:absolute;top:0;left:0;right:0;height:5px;background:rgba(255,255,255,.14)}
.vbar i{display:block;height:100%;background:#64e58f;width:0%;transition:width .45s linear}
/* a cursor the recording can actually see: Playwright's mouse draws nothing */
.vcur{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;
  border:2.5px solid #0a1628;background:rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.45);
  opacity:0;transition:opacity .25s,transform .12s}
.vcur.on{opacity:1}
.vcur.hit{transform:scale(.6);background:#64e58f;border-color:#1a7a3f}
.vping{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;
  border:3px solid #64e58f;opacity:0;pointer-events:none}
.vping.go{animation:vping .7s ease-out}
@keyframes vping{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(3.4)}}
/* the pen layer: hand-drawn marks over anything on screen */
.vpen{position:absolute;inset:0;overflow:visible;z-index:6}
/* a result slammed on screen, for the beats that deserve it */
.vbadge{position:absolute;right:5%;top:11%;transform:translateY(-6px) scale(.5) rotate(-3deg);opacity:0;
  background:#ff3b6b;color:#fff;font:800 46px/1 Inter,system-ui,sans-serif;padding:16px 28px;
  border-radius:18px;box-shadow:0 14px 34px rgba(0,0,0,.4);letter-spacing:-.02em;
  transition:transform .34s cubic-bezier(.2,1.7,.4,1),opacity .22s}
.vbadge.on{opacity:1;transform:translateY(0) scale(1) rotate(-3deg)}
/* the mascot sits in the caption band and the caption makes room for it,
   so it never covers the lesson text or the graph */
.vmas{position:absolute;left:18px;bottom:6px;width:146px;opacity:0;transform:translateY(30px) scale(.8);
  transition:transform .42s cubic-bezier(.2,1.6,.4,1),opacity .3s;
  filter:drop-shadow(0 8px 18px rgba(0,0,0,.45));z-index:2}
.vmas.on{opacity:1;transform:none}
.vmas img{width:100%;display:block}
.vsay{position:absolute;left:176px;bottom:132px;max-width:300px;background:#fff;color:#0a1628;
  font:600 19px/1.35 Inter,system-ui,sans-serif;padding:13px 16px;border-radius:15px;opacity:0;
  transform:translateY(10px) scale(.92);transition:transform .3s cubic-bezier(.2,1.6,.4,1),opacity .24s;
  box-shadow:0 10px 26px rgba(0,0,0,.3);z-index:3}
.vq{position:absolute;left:28px;top:88px;width:516px;background:rgba(10,22,40,.975);color:#fff;
  border-radius:18px;padding:22px 26px 24px;box-shadow:0 18px 46px rgba(0,0,0,.5);
  border:1px solid rgba(100,229,143,.32);opacity:0;transform:translateY(14px) scale(.98);
  transition:opacity .34s,transform .34s;z-index:4}
.vq.on{opacity:1;transform:none}
.vq .lab{font:800 13px/1 Inter,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;
  color:#64e58f;margin-bottom:13px}
.vq .qt{font:600 22px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em}
.vq .qt em{color:#ffd166;font-style:normal;font-weight:700}
.vq .qt b{color:#64e58f;font-weight:700}
.vq ol{margin:17px 0 0;padding:0;list-style:none;display:grid;gap:9px}
.vq li{font:600 20px/1.3 Inter,system-ui,sans-serif;padding:10px 15px;border-radius:11px;
  background:rgba(255,255,255,.075);transition:background .3s,color .3s}
.vq li.hit{background:#64e58f;color:#0a1628;font-weight:800}
.vq .ch{overflow:hidden;max-height:400px;transition:max-height .4s,opacity .3s,margin .4s}
.vq .ch.gone{max-height:0;opacity:0;margin:0}
.vq .st{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:10px;counter-reset:st}
.vq .st li{font:500 17px/1.42 Inter,system-ui,sans-serif;background:none;padding:0 0 0 36px;
  position:relative;color:#9fb3c8;opacity:0;transform:translateY(6px);
  transition:opacity .34s,transform .34s,color .34s}
.vq .st li:before{counter-increment:st;content:counter(st);position:absolute;left:0;top:1px;
  width:25px;height:25px;border-radius:50%;background:rgba(255,255,255,.12);color:#9fb3c8;
  font:800 14px/25px Inter,system-ui,sans-serif;text-align:center;transition:background .34s,color .34s}
.vq .st li.on{opacity:1;transform:none}
.vq .st li.cur{color:#fff}
.vq .st li.cur:before{background:#64e58f;color:#0a1628}
.vq .st em{color:#ffd166;font-style:normal;font-weight:700}
.vq .st b{color:#64e58f;font-weight:700}
.vsay:after{content:"";position:absolute;left:26px;bottom:-11px;border:7px solid transparent;border-top-color:#fff;border-bottom:0}
.vsay.on{opacity:1;transform:none}
`;

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    recordVideo: { dir: OUT, size: { width: 1280, height: 720 } }
  });
  const pg = await ctx.newPage();
  const t0 = Date.now();                       // the recording starts here
  pg.on('pageerror', e => console.log('  pageerror:', e.message));

  await pg.goto(`${BASE}#${S.id}`, { waitUntil: 'load' });
  await pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await pg.reload({ waitUntil: 'load' });
  await pg.waitForTimeout(700);

  await pg.click('#calcBtn');
  await pg.waitForFunction(() => document.querySelector('.dcg-grapher'), { timeout: 45000 });
  await pg.evaluate(() => { document.body.classList.add('side-off'); setCalcSize(700, false); CALC.resize(); });
  await pg.waitForTimeout(1200);

  await pg.addStyleTag({ content: CHROME_CSS });
  await pg.evaluate(S => {
    const d = document.createElement('div');
    d.className = 'vfilm';
    d.innerHTML =
      '<div class="vbar"><i id="vbarI"></i></div>' +
      '<div class="vping" id="vping"></div>' +
      '<div class="vcur" id="vcur"></div>' +
      '<svg class="vpen" id="vpen"></svg>' +
      '<div class="vbadge" id="vbadge"></div>' +
      '<div class="vq" id="vq"></div>' +
      '<div class="vsay" id="vsay"></div>' +
      '<div class="vmas" id="vmas"></div>' +
      '<div class="vcap" id="vcap"></div>' +
      '<div class="vtitle" id="vtitle"><div class="n">Lesson ' + S.num + ' of 16</div>' +
        '<h1>' + S.title + '</h1><p>' + S.subtitle + '</p></div>' +
      '<div class="vend" id="vend"><h2>' + S.title + '</h2><p>' + S.outro + '</p></div>';
    document.body.appendChild(d);
    const cur = document.getElementById('vcur');
    document.addEventListener('mousemove', e => {
      cur.classList.add('on');
      cur.style.left = e.clientX + 'px';
      cur.style.top = e.clientY + 'px';
    }, true);
    window.__hit = () => {
      cur.classList.add('hit');
      const p = document.getElementById('vping');
      p.style.left = cur.style.left; p.style.top = cur.style.top;
      p.classList.remove('go'); void p.offsetWidth; p.classList.add('go');
      setTimeout(() => cur.classList.remove('hit'), 220);
    };

    /* math coordinates -> page pixels, so the pen can mark a point on the graph */
    window.__m2p = function (mx, my) {
      const b = CALC.graphpaperBounds, m = b.mathCoordinates, p = b.pixelCoordinates;
      const r = document.getElementById('calcEl').getBoundingClientRect();
      return [r.left + p.left + ((mx - m.left) / m.width) * p.width,
              r.top + p.top + ((m.top - my) / m.height) * p.height];
    };

    /* shapes drawn the way a hand draws them: wobbly, and overshooting the start */
    window.__shape = {
      circle: function (cx, cy, rx, ry) {
        let d = ''; const N = 70, a0 = -0.35, a1 = Math.PI * 2 + 0.6;
        for (let i = 0; i <= N; i++) {
          const t = a0 + (a1 - a0) * i / N;
          const w = 1 + 0.05 * Math.sin(3 * t + 1.1) + 0.022 * Math.sin(7 * t + 0.4);
          d += (i ? 'L' : 'M') + (cx + Math.cos(t) * rx * w).toFixed(1) + ' ' + (cy + Math.sin(t) * ry * w).toFixed(1);
        }
        return d;
      },
      underline: function (x1, x2, y) {
        let d = ''; const N = 26;
        for (let i = 0; i <= N; i++) {
          const u = i / N;
          d += (i ? 'L' : 'M') + (x1 + (x2 - x1) * u).toFixed(1) + ' ' +
               (y + Math.sin(u * Math.PI * 2.1) * 2.4 + (Math.random() - 0.5) * 0.7).toFixed(1);
        }
        return d;
      },
      box: function (x, y, w, h) {
        const j = () => (Math.random() - 0.5) * 3.4;
        return 'M' + (x + j()) + ' ' + (y + j()) + ' L' + (x + w + j()) + ' ' + (y + j()) +
               ' L' + (x + w + j()) + ' ' + (y + h + j()) + ' L' + (x + j()) + ' ' + (y + h + j()) +
               ' L' + (x + j()) + ' ' + (y - 3 + j());
      },
      line: function (x1, y1, x2, y2) {
        let d = ''; const N = 22, dx = x2 - x1, dy = y2 - y1;
        const L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
        for (let i = 0; i <= N; i++) {
          const u = i / N, w = Math.sin(u * Math.PI * 1.7) * 2.2 + (Math.random() - 0.5) * 0.8;
          d += (i ? 'L' : 'M') + (x1 + dx * u + nx * w).toFixed(1) + ' ' + (y1 + dy * u + ny * w).toFixed(1);
        }
        return d;
      },
      arrow: function (x1, y1, x2, y2) {
        const mx = (x1 + x2) / 2 + (y2 - y1) * 0.14, my = (y1 + y2) / 2 - (x2 - x1) * 0.14;
        let d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) +
                ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        const a = Math.atan2(y2 - my, x2 - mx), h = 15;
        d += ' M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L' + (x2 - h * Math.cos(a - 0.42)).toFixed(1) + ' ' + (y2 - h * Math.sin(a - 0.42)).toFixed(1);
        d += ' M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.42)).toFixed(1) + ' ' + (y2 - h * Math.sin(a + 0.42)).toFixed(1);
        return d;
      }
    };

    /* a stroke that draws itself, left to right, like it is being written */
    window.__pen = function (d, color, ms, width) {
      const svg = document.getElementById('vpen');
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', d);
      el.setAttribute('fill', 'none');
      el.setAttribute('stroke', color || '#ff3b6b');
      el.setAttribute('stroke-width', width || 4.5);
      el.setAttribute('stroke-linecap', 'round');
      el.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(el);
      const L = el.getTotalLength();
      el.style.strokeDasharray = L;
      el.style.strokeDashoffset = L;
      el.getBoundingClientRect();
      el.style.transition = 'stroke-dashoffset ' + (ms || 700) + 'ms cubic-bezier(.35,.75,.4,1)';
      el.style.strokeDashoffset = 0;
    };
    window.__penFade = function () {
      const svg = document.getElementById('vpen');
      [].slice.call(svg.children).forEach(function (el) {
        el.style.transition = 'opacity .32s'; el.style.opacity = 0;
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 360);
      });
    };
  }, S);

  const trim = (Date.now() - t0) / 1000;       // where the film really starts

  await sleep(2600);
  await pg.evaluate(() => document.getElementById('vtitle').classList.add('off'));
  await sleep(700);

  const total = S.beats.length;
  for (let i = 0; i < total; i++) {
    const b = S.beats[i];
    /* keepPen / keepBadge let a mark survive into the next caption, so a
       drawing and the answer it leads to can share the screen */
    await pg.evaluate(([p, keepPen, keepBadge]) => {
      document.getElementById('vbarI').style.width = p + '%';
      document.getElementById('vcap').classList.remove('on');
      if (!keepPen && window.__penFade) window.__penFade();
      const bd = document.getElementById('vbadge');
      if (bd && !keepBadge) bd.classList.remove('on');
    }, [Math.round((i / total) * 100), !!b.keepPen, !!b.keepBadge]);
    await sleep(260);
    await pg.evaluate(t => {
      const c = document.getElementById('vcap');
      c.innerHTML = t; c.classList.add('on');
    }, b.cap);
    await sleep(420);

    for (const a of (b.acts || (b.act ? [b.act] : []))) await doAct(pg, a);
    await sleep(Math.round((b.hold || 2500) * (S.holdScale || 1)));
  }

  await pg.evaluate(() => {
    document.getElementById('vbarI').style.width = '100%';
    document.getElementById('vcap').classList.remove('on');
    document.getElementById('vcur').classList.remove('on');
  });
  await sleep(500);
  await pg.evaluate(() => document.getElementById('vend').classList.add('on'));
  await sleep(2600);

  const video = pg.video();
  await ctx.close();
  await br.close();
  fs.writeFileSync(`${OUT}/meta.json`,
    JSON.stringify({ id: S.id, num: S.num, title: S.title, raw: await video.path(), trim }, null, 1));
  console.log('recorded ->', S.id, '| trim head', trim.toFixed(2) + 's');
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });

/* ---------- the choreography ---------- */
async function doAct(pg, a) {
  const k = a.kind;

  if (k === 'clear') {
    await pg.evaluate(() => CALC.setBlank());
    /* setBlank leaves the last clicked point's label on screen; a click on the
       now-empty paper dismisses it, otherwise it floats over the next section */
    const empty = await pg.evaluate(() => {
      const b = CALC.graphpaperBounds, p = b.pixelCoordinates;
      const r = document.getElementById('calcEl').getBoundingClientRect();
      return [r.left + p.left + p.width * 0.5, r.top + p.top + p.height * 0.12];
    });
    await pg.mouse.click(empty[0], empty[1]);
    await sleep(a.wait || 400);

  } else if (k === 'type') {
    // reveal the latex a character at a time, so it reads as typing
    await pg.evaluate(async ([id, latex, ms, atoms]) => {
      const sleep = x => new Promise(r => setTimeout(r, x));
      /* latex with control sequences (\left| ...) must grow a token at a
         time, or the half-typed command flashes as a Desmos error */
      if (atoms && atoms.length) {
        let acc = '';
        for (const t of atoms) {
          acc += t;
          CALC.setExpression({ id, latex: acc });
          await sleep(Math.round(ms * 2.4));
        }
        return;
      }
      for (let n = 1; n <= latex.length; n++) {
        CALC.setExpression({ id, latex: latex.slice(0, n) });
        await sleep(ms);
      }
    }, [a.id, a.latex, a.speed || 95, a.atoms || null]);

  } else if (k === 'set') {
    await pg.evaluate(e => CALC.setExpression(e), a.expr);
    await sleep(a.wait || 500);

  } else if (k === 'bounds') {
    await pg.evaluate(b => CALC.setMathBounds(b), a.bounds);
    await sleep(a.wait || 700);

  } else if (k === 'clickMath') {
    await clickMath(pg, a.x, a.y, a.settle || 900);

  } else if (k === 'table') {
    await pg.evaluate(async ([id, xs, ys, ms]) => {
      const sleep = x => new Promise(r => setTimeout(r, x));
      CALC.setExpression({ id, type: 'table', columns: [
        { latex: 'x_1', values: xs.map(() => '') },
        { latex: 'y_1', values: ys.map(() => ''), points: true }] });
      await sleep(500);
      for (let i = 0; i < xs.length; i++) {
        CALC.setExpression({ id, type: 'table', columns: [
          { latex: 'x_1', values: xs.map((v, k2) => k2 <= i ? v : '') },
          { latex: 'y_1', values: ys.map((v, k2) => k2 < i ? v : ''), points: true }] });
        await sleep(ms);
        CALC.setExpression({ id, type: 'table', columns: [
          { latex: 'x_1', values: xs.map((v, k2) => k2 <= i ? v : '') },
          { latex: 'y_1', values: ys.map((v, k2) => k2 <= i ? v : ''), points: true }] });
        await sleep(ms + 140);
      }
    }, [a.id, a.xs, a.ys, a.speed || 420]);

  } else if (k === 'pen') {
    const ok = await pg.evaluate(a => {
      const S = window.__shape;
      let d = null;
      if (a.target) {
        /* search the question panel first (it covers the lesson when open),
           then the lesson page itself */
        const els = [].slice.call(document.querySelectorAll('.vq.on *, #view *'));
        const hit = els.filter(function (n) {
          return n.children.length === 0 && n.textContent.trim().indexOf(a.target) === 0;
        })[0];
        if (!hit) return false;
        const r = (hit.closest('.card, .keys, .tscroll') || hit).getBoundingClientRect();
        d = a.shape === 'underline' ? S.underline(r.left + 6, r.right - 6, r.bottom + 4)
                                    : S.box(r.left - 8, r.top - 7, r.width + 16, r.height + 14);
      } else if (a.shape === 'arrow' || a.shape === 'line') {
        const p1 = window.__m2p(a.x1, a.y1), p2 = window.__m2p(a.x2, a.y2);
        d = S[a.shape](p1[0], p1[1], p2[0], p2[1]);
      } else {
        const p = window.__m2p(a.x, a.y);
        d = S.circle(p[0], p[1], a.rx || 54, a.ry || a.rx || 42);
      }
      if (!d) return false;
      window.__pen(d, a.color, a.ms, a.width);
      return true;
    }, a);
    if (!ok) console.log('  pen act hit nothing:', JSON.stringify(a).slice(0, 80));
    await sleep((a.ms || 700) + (a.after || 220));

  } else if (k === 'qcard') {
    await pg.evaluate(a => {
      const q = document.getElementById('vq');
      if (a.show === false) { q.classList.remove('on'); return; }
      if (a.text) {
        q.innerHTML =
          '<div class="lab">' + (a.label || '') + '</div>' +
          '<div class="qt">' + a.text + '</div>' +
          (a.choices
            ? '<div class="ch"><ol>' + a.choices.map((c, i) =>
                '<li data-i="' + i + '">' + 'ABCD'[i] + ') ' + c + '</li>').join('') + '</ol></div>'
            : '') +
          '<ul class="st"></ul>';
      }
      if (a.choicesOpen === true || a.choicesOpen === false) {
        const ch = q.querySelector('.ch');
        if (ch) ch.classList.toggle('gone', a.choicesOpen === false);
      }
      if (typeof a.hit === 'number') {
        const li = q.querySelector('li[data-i="' + a.hit + '"]');
        if (li) li.classList.add('hit');
      }
      q.classList.add('on');
    }, a);
    await sleep(a.after || 520);

  } else if (k === 'step') {
    await pg.evaluate(a => {
      const st = document.querySelector('.vq .st');
      if (!st) return;
      [].slice.call(st.children).forEach(li => li.classList.remove('cur'));
      let li = st.children[a.n - 1];
      if (!li) { li = document.createElement('li'); st.appendChild(li); }
      if (a.text) li.innerHTML = a.text;
      void li.offsetWidth;
      li.classList.add('on', 'cur');
    }, a);
    await sleep(a.after || 560);

  } else if (k === 'badge') {
    await pg.evaluate(t => {
      const b = document.getElementById('vbadge');
      b.textContent = t; b.classList.remove('on');
      void b.offsetWidth; b.classList.add('on');
    }, a.text);
    await sleep(a.after || 420);

  } else if (k === 'mascot') {
    await pg.evaluate(a => {
      const m = document.getElementById('vmas'), say = document.getElementById('vsay');
      const film = document.querySelector('.vfilm');
      if (a.show === false) {
        m.classList.remove('on'); say.classList.remove('on'); film.classList.remove('mas'); return;
      }
      film.classList.add('mas');
      if (!m.querySelector('img')) {
        const img = document.createElement('img');
        img.src = a.src || '/assets/mascots/penguin-thumbsup.png';
        m.appendChild(img);
      }
      m.classList.add('on');
      if (a.say) { say.innerHTML = a.say; say.classList.add('on'); }
      else say.classList.remove('on');
    }, a);
    await sleep(a.after || 600);

  } else if (k === 'scroll') {
    await pg.evaluate(([txt, y]) => {
      if (txt) {
        /* section labels are <b> inside .card, not headings, so search leaf
           nodes for the text and scroll the card that holds it */
        const els = [].slice.call(document.querySelectorAll('#view *'));
        const hit = els.filter(function (n) {
          return n.children.length === 0 && n.textContent.trim().indexOf(txt) === 0;
        })[0];
        if (hit) {
          const target = hit.closest('.card, .keys, .tscroll') || hit;
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
      }
      window.scrollTo({ top: y || 0, behavior: 'smooth' });
    }, [a.text || null, a.y || 0]);
    await sleep(a.wait || 1400);

  } else if (k === 'slider') {
    // walk a slider value so the viewer sees the graph respond
    await pg.evaluate(async ([id, latex, name, from, to, steps, ms]) => {
      const sleep = x => new Promise(r => setTimeout(r, x));
      CALC.setExpression({ id, latex });
      await sleep(600);
      for (let i = 0; i <= steps; i++) {
        const v = from + (to - from) * (i / steps);
        CALC.setExpression({ id: 'sl_' + name, latex: name + '=' + (Math.round(v * 100) / 100) });
        await sleep(ms);
      }
    }, [a.id, a.latex, a.name, a.from, a.to, a.steps || 24, a.speed || 110]);
  }
}

/* math coordinates -> page pixels, so a click lands exactly on a feature */
async function clickMath(pg, mx, my, settle) {
  const pt = await pg.evaluate(([mx, my]) => {
    const b = CALC.graphpaperBounds, m = b.mathCoordinates, p = b.pixelCoordinates;
    const r = document.getElementById('calcEl').getBoundingClientRect();
    return [
      r.left + p.left + ((mx - m.left) / m.width) * p.width,
      r.top + p.top + ((m.top - my) / m.height) * p.height
    ];
  }, [mx, my]);
  await pg.mouse.move(pt[0], pt[1], { steps: 26 });
  await sleep(450);
  await pg.evaluate(() => window.__hit());
  await pg.mouse.click(pt[0], pt[1]);
  await sleep(settle);
}
