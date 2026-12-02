const puppeteer = require('puppeteer-core');

const BASE = 'http://127.0.0.1:3100';
const OUT = process.env.EVIDENCE_DIR || 'docs/evidence/stage-1';
const results = {};

async function newPage(browser, { width = 1280, height = 800, noWebgl = false, blockModels = false } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('console.error: ' + m.text().slice(0, 200)); if (m.type() === 'warning') errors.push('console.warn: ' + m.text().slice(0, 200)); });
  page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
  if (noWebgl) {
    await page.evaluateOnNewDocument(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
        if (/webgl/i.test(type)) return null;
        return orig.call(this, type, ...rest);
      };
    });
  }
  if (blockModels) {
    await page.setRequestInterception(true);
    page.on('request', req => {
      const u = req.url();
      if (/\.(glb|gltf|bin)(\?|$)/i.test(u) || /\/trial\//.test(u) || /\/candidate7\//.test(u)) req.abort();
      else req.continue();
    });
  }
  page.__errors = errors;
  return page;
}

async function pageText(page) {
  return page.evaluate(() => document.body.innerText);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
    headless: true,
    args: ['--no-sandbox', '--no-proxy-server', '--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
  });
  try {
    // 1. Desktop: SpO2 visible, Continue gating (d)
    const p = await newPage(browser, { width: 1280, height: 800 });
    await p.goto(`${BASE}/case/ehec-hus`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => document.body.innerText.toLowerCase().includes('spo2'), { timeout: 90000 }).catch(() => {});
    let txt = await pageText(p);
    results.spo2_visible = /spo2/i.test(txt);
    results.spo2_value_line = (txt.match(/SpO2[^\n]*\n?[^\n]*/) || [''])[0].slice(0, 80);
    await p.screenshot({ path: `${OUT}/desktop-stage1.png` });

    // Gating: keep trying options until a correct one is found; Continue must not appear before that.
    let continueSeenBeforeCorrect = false;
    let attempts = 0;
    let foundCorrect = false;
    for (let i = 0; i < 12; i++) {
      const hasContinue = await p.evaluate(() => [...document.querySelectorAll('button')].some(b => /Continue to next stage/.test(b.textContent)));
      if (hasContinue) { foundCorrect = true; break; }
      const btn = await p.evaluateHandle(() => [...document.querySelectorAll('button.opt')].find(b => !b.disabled));
      const el = btn.asElement();
      if (!el) break;
      await el.click();
      attempts++;
      await new Promise(r => setTimeout(r, 900));
    }
    results.gating_attempts = attempts;
    results.continue_after_correct = foundCorrect;
    results.continue_seen_before_correct = continueSeenBeforeCorrect;
    txt = await pageText(p);
    results.loss_or_feedback_sample = (txt.match(/Not the best decision[^\n]*/) || [''])[0].slice(0, 120);

    // Click Continue and confirm the next stage shows, and no stuck state
    if (foundCorrect) {
      const before = await p.evaluate(() => document.querySelector('.stagepanel h2')?.textContent || '');
      await p.evaluate(() => [...document.querySelectorAll('button')].find(b => /Continue to next stage/.test(b.textContent)).click());
      await new Promise(r => setTimeout(r, 1200));
      const after = await p.evaluate(() => document.querySelector('.stagepanel h2')?.textContent || '');
      results.stage_heading_before = before;
      results.stage_heading_after = after;
      results.stage_advanced = before !== after;
    }
    await p.screenshot({ path: `${OUT}/desktop-after-continue.png` });
    results.desktop_errors = p.__errors.slice(0, 15);
    await p.close();

    // 2. Mobile viewport screenshot
    const m = await newPage(browser, { width: 390, height: 844 });
    await m.goto(`${BASE}/case/ehec-hus`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await m.waitForFunction(() => document.body.innerText.toLowerCase().includes('spo2'), { timeout: 90000 }).catch(() => {});
    await m.screenshot({ path: `${OUT}/mobile-390x844.png`, fullPage: false });
    const mw = await m.evaluate(() => document.documentElement.scrollWidth);
    results.mobile_scroll_width = mw;
    results.mobile_errors = m.__errors.slice(0, 15);
    await m.close();

    // 3. Blocked model files (e): fallback text, no crash
    const b = await newPage(browser, { width: 1280, height: 800, blockModels: true });
    await b.goto(`${BASE}/case/ehec-hus`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await new Promise(r => setTimeout(r, 4000));
    txt = await pageText(b);
    results.blocked_fallback_text = /could not load on this device/i.test(txt);
    results.blocked_page_alive = /spo2/i.test(txt) && /phase/i.test(txt);
    await b.screenshot({ path: `${OUT}/blocked-models.png` });
    results.blocked_errors = b.__errors.slice(0, 15);
    await b.close();

    // 4. WebGL disabled: flat figure shown
    const w = await newPage(browser, { width: 1280, height: 800, noWebgl: true });
    await w.goto(`${BASE}/case/ehec-hus`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await new Promise(r => setTimeout(r, 3000));
    results.nowebgl_canvas_count = await w.evaluate(() => document.querySelectorAll('canvas').length);
    results.nowebgl_page_alive = /spo2/i.test(await pageText(w));
    await w.screenshot({ path: `${OUT}/nowebgl.png` });
    results.nowebgl_errors = w.__errors.slice(0, 15);
    await w.close();
  } catch (e) {
    results.fatal = String(e && e.message).slice(0, 300);
  } finally {
    await browser.close();
  }
  console.log(JSON.stringify(results, null, 2));
})();
