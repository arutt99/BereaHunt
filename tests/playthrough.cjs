// DEVELOPMENT SPOILERS: drives the whole case in a phone-sized Chromium.
// Usage: node tests/playthrough.cjs [screenshotDir]
// Requires Playwright (preinstalled in the dev container) and Python 3.
const { chromium, devices } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const source = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/development-spoilers/v3/case-source.json'), 'utf8'));
const shots = process.argv[2];
const PORT = 8000 + Math.floor(Math.random() * 900);
const BASE = process.env.BASE_URL || `http://localhost:${PORT}/`;

async function solve(page, pid, { wrongFirst = false } = {}) {
  const p = source.puzzles[pid];
  const answer = p.answers[0];
  const check = () => page.getByRole('button', { name: /^(Check answer|Submit finding…)$/ }).click();
  switch (p.input.type) {
    case 'keyword':
      if (wrongFirst) {
        await page.fill(`#in-${pid}`, 'Mount Tabor'); await check();
        await page.getByText('Close. Helen said one word.').waitFor();
      }
      await page.fill(`#in-${pid}`, answer);
      assert.match(await page.locator('.decoded').innerText(), /THE STONE REMEMBERS/);
      await check(); break;
    case 'text':
      if (wrongFirst) { await page.fill(`#in-${pid}`, '1895'); await check(); await page.getByText('You have the rows').waitFor(); }
      await page.fill(`#in-${pid}`, '');
      for (const [i,n] of [...'1895'].entries()) await page.locator('.cell').nth(Number(n)*4+i).click();
      assert.equal((await page.locator('.field').inputValue()).toLowerCase(),answer);
      await check(); break;
    case 'light':
      if (wrongFirst) {
        await page.locator('.stock').first().click(); await check();
        await page.locator('.feedback.miss').waitFor();
      }
      await page.locator('.stock[data-id="' + answer + '"]').click();
      await page.getByText('Flip upper print').click();
      await page.getByText('Read exact measurements').click();
      await check(); break;
    case 'choice': {
      const label = p.input.options.find(o => o.id === answer).label;
      if (wrongFirst) { await page.locator('.choice', { hasText: p.input.options.find(o => o.id !== answer).label }).click(); await check(); await page.locator('.feedback.miss').waitFor(); }
      await page.locator('.choice', { hasText: label }).click(); await check(); break;
    }
    case 'multi':
      if (wrongFirst) { await page.locator('.choice', { hasText: 'Iris Calloway' }).click(); await check(); await page.getByText('Would a late arrival').waitFor(); await page.locator('.choice', { hasText: 'Iris Calloway' }).click(); }
      for (const id of answer.split(',')) await page.locator('.choice', { hasText: p.input.options.find(o => o.id === id).label }).click();
      await check(); break;
    case 'final': {
      if (wrongFirst) { await page.locator('.choice', { hasText: 'Victor Hale' }).click(); await check(); await page.getByRole('button', { name: 'Submit finding', exact: true }).click(); await page.locator('.feedback.miss').waitFor(); }
      await page.locator('.choice', { hasText: p.input.options.find(o => o.id === answer).label }).click();
      await check(); await page.getByRole('button', { name: 'Submit finding', exact: true }).click(); break;
    }
    case 'section':
      if (wrongFirst) {
        await page.locator('.field-row[data-id="lake"]').click();
        await check();
        await page.locator('.feedback.info').waitFor();
        await page.getByRole('button',{name:'Clear'}).click();
      }
      for (const id of answer.split(',')) await page.locator('.marker[data-id="'+id+'"]').click();
      await check(); break;
    case 'order':
      if (wrongFirst) {
        for (const id of [...answer.split(',')].reverse()) await page.locator('.pool .card-btn', { hasText: p.input.items.find(i => i.id === id).x }).click();
        await check(); await page.locator('.feedback.miss').waitFor(); await page.getByRole('button', { name: 'Clear' }).click();
      }
      for (const id of answer.split(',')) await page.locator('.pool .card-btn', { hasText: p.input.items.find(i => i.id === id).x }).click();
      await check(); break;
    case 'strips':
      for (const id of answer.split(',')) await page.locator('.pool .strip', { hasText: p.input.items.find(i => i.id === id).x }).click();
      await check(); break;
    case 'classify':
      if (wrongFirst) { await check(); await page.getByText('Choose an answer for every line first.').waitFor(); }
      for (const pair of answer.split(',')) {
        const [item, opt] = pair.split(':');
        const label = p.input.options.find(o => o.id === opt).label;
        await page.getByRole('radiogroup', { name: `Line ${item.toUpperCase()}` }).getByRole('radio', { name: label, exact: true }).click();
      }
      await check(); break;
  }
  await page.locator('.solved .stamp').waitFor();
}

(async () => {
  const server = process.env.BASE_URL ? null : spawn('python3', ['-m', 'http.server', String(PORT), '--directory', path.join(ROOT, 'site')], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {});
  const errors = [];
  try {
    for (const [scheme, mode, width, height] of [['light','solve',390,844], ['dark','backup',375,667], ['light','assisted',320,568]]) {
      const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1, colorScheme: scheme, viewport: {width, height}, reducedMotion: mode === 'backup' ? 'reduce' : 'no-preference' });
      const page = await ctx.newPage();
      page.setDefaultTimeout(10000);
      page.on('pageerror', e => errors.push(`${scheme}: ${e.message}`));
      page.on('console', m => { if (m.type() === 'error') errors.push(`${scheme}: ${m.text()}`); });
      const snap = async name => { if (shots) await page.screenshot({ path: path.join(shots, `${mode}-${name}.png`), fullPage: true }); };
      await page.goto(BASE);
      await page.getByRole('button', { name: 'Open the case' }).waitFor();
      // offline download in the browser context
      await page.getByRole('button', { name: 'Download for offline play' }).click();
      await page.getByRole('heading', { name: 'Ready offline', exact: true }).waitFor({ timeout: 30000 });
      await snap('00-prep');
      await ctx.setOffline(true);
      await page.reload();
      await page.getByRole('heading', {name:'Ready offline',exact:true}).waitFor();
      await page.getByRole('button', { name: 'Open the case' }).click();
      const order = source.chapters.flatMap(c => c.puzzles);
      let n = 0;
      for (const chapter of source.chapters) {
        await page.locator('.chapter-title', { hasText: chapter.title }).waitFor();
        if (chapter.number === 1) {
          await page.evaluate(()=>document.fonts.ready);
          const top = await page.locator('.brief').evaluate(b=>b.getBoundingClientRect().top);
          assert(top < height,'brief hidden on opening');
          console.log('Opening',width,'brief starts at',Math.round(top),'page height',await page.evaluate(()=>document.documentElement.scrollHeight));
        }
        await snap(`c${chapter.number}-intro`);
        await page.locator('.intro .btn.primary').click();
        for (const pid of chapter.puzzles) {
          n++;
          await page.locator('h1', { hasText: source.puzzles[pid].title }).waitFor();
          // no future content leaks onto the page
          const text = await page.locator('main').innerText();
          for (const later of order.slice(n)) assert(!text.includes(source.puzzles[later].title), `${pid} shows later puzzle ${later}`);
          assert(!text.includes(source.ending.headline), `${pid} shows the ending`);
          await snap(`p${n}-${pid}`);
          const puzzle = source.puzzles[pid];
          const fits = async () => {
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1), mode+' overflow '+n);
          };
          await fits();
          if (mode==='backup') {
            const doc = page.locator('.evidence .doc').last();
            await doc.evaluate(d=>{ d.open=true; });
            await page.getByRole('button',{name:'Answer',exact:true}).click();
            await page.waitForTimeout(100);
            const y = await page.evaluate(()=>scrollY);
            await page.getByRole('button',{name:'File',exact:true}).click();
            await page.getByRole('button',{name:'Case',exact:true}).click();
            assert(await doc.evaluate(d=>d.open));
            assert(Math.abs(await page.evaluate(()=>scrollY)-y)<3,'reading position lost');
          }
          if (mode !== 'solve' && puzzle.fallback) {
            await page.getByRole('button', {name:'Can’t access this clue'}).click();
            for (const id of puzzle.fallback) await page.locator('#ev-'+id+'[open]').waitFor();
            await fits();
          }
          if (mode === 'solve') {
            await page.getByRole('button',{name:'Compare',exact:true}).click();
            assert.equal(await page.locator('.pane').count(),2);
            await page.getByRole('button',{name:'Done',exact:true}).click();
          }
          if (mode === 'assisted') {
            for (let k=1;k<=3;k++) await page.getByRole('button',{name:'Show hint '+k+' of 3'}).click();
            await page.reload();
            await page.locator('.hint').nth(2).waitFor();
            await page.getByRole('button',{name:'Reveal answer…'}).click();
            await page.getByRole('button',{name:'Keep trying'}).click();
            await page.getByRole('button',{name:'Reveal answer…'}).click();
            await page.getByRole('button',{name:'Reveal',exact:true}).click();
            await page.locator('.solved.revealed').waitFor();
          } else {
            await solve(page, pid, { wrongFirst: mode === 'backup' });
          }
          await page.waitForTimeout(150);
          const visible = await page.evaluate(() => {
            const r = s => document.querySelector(s).getBoundingClientRect();
            return [r('.answer').top,r('.objective').bottom,r('#tabs').top];
          });
          assert(visible[0] >= visible[1]-1 && visible[0] < visible[2], 'result hidden '+n+' '+JSON.stringify(visible));
          await fits();
          await snap(`p${n}-${pid}-done`);
          if (mode === 'solve') {
            await page.reload();
            await page.locator('.solved .stamp').waitFor();
          }
          await page.locator('.solved .btn.primary').click();
        }
      }
      await page.getByRole('heading', { name: source.ending.headline }).waitFor();
      await page.getByText('Read the full case explanation').click();
      await snap('99-ending');
      await page.getByRole('button', { name: 'File', exact: true }).click();
      await page.getByRole('heading', { name: 'Case file' }).waitFor();
      await snap('98-file');
      await page.getByRole('tab',{name:'Findings'}).click();
      assert.equal(await page.locator('.findings details').count(),n);
      await page.locator('.findings summary').first().click();
      await page.getByRole('tab',{name:'Places'}).click();
      assert.equal(await page.locator('.map').count(),source.chapters.filter(c=>c.location).length);
      await page.getByRole('tab',{name:'People'}).click();
      assert.equal(await page.locator('.person').count(),source.cast.length);
      // restart
      await page.getByRole('button', { name: 'Setup', exact: true }).click();
      await page.getByText('Restart', { exact: true }).click();
      await page.getByRole('button', { name: 'Restart the investigation…' }).click();
      await page.getByRole('button', { name: 'Erase and restart' }).click();
      await page.getByRole('button', { name: 'Open the case' }).waitFor();
      // offline relaunch: content served from the verified package
      await ctx.setOffline(true);
      await page.reload();
      await page.getByRole('button', { name: 'Open the case' }).waitFor();
      await page.getByRole('heading', { name: 'Ready offline', exact: true }).waitFor({ timeout: 30000 });
      await ctx.close();
      console.log(`PASS ${mode} ${scheme}: ${n} puzzles, ending, file, restart, offline relaunch`);
    }
    assert.deepStrictEqual(errors, [], 'browser errors');
  } finally {
    await browser.close(); server?.kill();
  }
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
