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
.vcap{position:absolute;left:0;right:0;bottom:0;padding:26px 46px 30px;
  background:linear-gradient(to top,rgba(10,22,40,.97) 60%,rgba(10,22,40,0));
  color:#fff;font-size:27px;line-height:1.4;font-weight:500;letter-spacing:-.01em;
  opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}
.vcap.on{opacity:1;transform:none}
.vcap b{color:#64e58f;font-weight:700}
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
  await pg.evaluate(() => { document.body.classList.add('side-off'); setCalcSize(620, false); CALC.resize(); });
  await pg.waitForTimeout(1200);

  await pg.addStyleTag({ content: CHROME_CSS });
  await pg.evaluate(S => {
    const d = document.createElement('div');
    d.className = 'vfilm';
    d.innerHTML =
      '<div class="vbar"><i id="vbarI"></i></div>' +
      '<div class="vping" id="vping"></div>' +
      '<div class="vcur" id="vcur"></div>' +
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
  }, S);

  const trim = (Date.now() - t0) / 1000;       // where the film really starts

  await sleep(2600);
  await pg.evaluate(() => document.getElementById('vtitle').classList.add('off'));
  await sleep(700);

  const total = S.beats.length;
  for (let i = 0; i < total; i++) {
    const b = S.beats[i];
    await pg.evaluate(p => {
      document.getElementById('vbarI').style.width = p + '%';
      document.getElementById('vcap').classList.remove('on');
    }, Math.round((i / total) * 100));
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
    await sleep(a.wait || 400);

  } else if (k === 'type') {
    // reveal the latex a character at a time, so it reads as typing
    await pg.evaluate(async ([id, latex, ms]) => {
      const sleep = x => new Promise(r => setTimeout(r, x));
      for (let n = 1; n <= latex.length; n++) {
        CALC.setExpression({ id, latex: latex.slice(0, n) });
        await sleep(ms);
      }
    }, [a.id, a.latex, a.speed || 95]);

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
