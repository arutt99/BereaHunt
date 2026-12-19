// Browser storage tests use disposable local profiles. Never point these at Pages.
const { chromium, devices } = require('playwright');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve, extname } = require('node:path');
const { createServer } = require('node:http');
const assert = require('node:assert/strict');

const current = resolve(__dirname,'../site');
const old = process.env.PREVIOUS_SITE;
const profile = mkdtempSync(join(tmpdir(),'case-test-'));
const key = 'berea-case-02:investigation';
const scope = '/BereaHunt/';
const btn = (p,name) => p.getByRole('button',{name,exact:true});
const ready = p => p.getByRole('heading',{name:'Ready offline',exact:true}).waitFor();
let root = old || current, blocked = '', ctx, url;
const server = createServer((req,res) => {
  const file = req.url.slice(scope.length) || 'index.html';
  if (!req.url.startsWith(scope) || file.includes('..') || file === blocked || blocked === '*') {
    res.writeHead(503).end(); return;
  }
  const mime = { '.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.svg':'image/svg+xml' };
  try {
    const data = readFileSync(join(root, file));
    res.writeHead(200,{'Content-Type':mime[extname(file)] || 'application/octet-stream','Cache-Control':'no-store'}).end(data);
  } catch { res.writeHead(404).end(); }
});
async function launch() {
  ctx = await chromium.launchPersistentContext(profile, {
    ...devices['iPhone 13'], executablePath:process.env.CHROME_PATH
  });
  ctx.setDefaultTimeout(8000);
  const page = ctx.pages()[0];
  await page.goto(url);
  return page;
}
async function start(p) {
  await btn(p,'Open the case').click();
  await p.locator('.intro .btn.primary').click();
  await btn(p,'Show hint 1 of 3').click();
}
async function run() {
  await new Promise(r => server.listen(0,'127.0.0.1',r));
  url = 'http://127.0.0.1:' + server.address().port + scope;
  let p = await launch();
  blocked = 'assets/icons/icon-512.png';
  await btn(p,'Download for offline play').click();
  await p.getByText(/download didn’t finish/).waitFor();
  assert.equal(await p.getByText('Ready offline',{exact:true}).count(),0);
  blocked = '';
  await btn(p,'Download for offline play').click();
  await ready(p);
  if (old) {
    await start(p);
    await btn(p,'Setup').click();
    root = current;
    blocked = 'content/edition-2.json';
    await btn(p,'Check again for updates').click();
    await p.getByText(/download didn’t finish/).waitFor();
    blocked = '*';
    await p.reload();
    await p.locator('.hint').waitFor();
    await btn(p,'Setup').click();
    await ready(p);
    blocked = '';
    await btn(p,'Check again for updates').click();
    await p.getByText(/newer version is downloaded/).waitFor();
    await ctx.close();
    blocked = '*';
    p = await launch();
    await p.locator('.hint').waitFor();
    await btn(p,'Setup').click();
    await p.getByText(/original edition/).first().waitFor();
    await p.getByText('Restart',{exact:true}).click();
    await btn(p,'Restart the investigation…').click();
    await btn(p,'Erase and restart').click();
    await ready(p);
    await p.getByText('Edition 3.0.0').waitFor();
    console.log('PASS interrupted update, previous edition offline resume and confirmed transition');
  }
  await start(p);
  await p.locator('.field').fill('partial');
  await ctx.close();
  blocked = '*';
  p = await launch();
  await p.locator('.hint').waitFor();
  assert.equal(await p.locator('.field').inputValue(),'partial');
  const second = await ctx.newPage();
  await second.goto(url);
  await second.locator('.hint').waitFor();
  await btn(p,'Show hint 2 of 3').click();
  await btn(second,'Reload saved progress').click();
  await second.locator('.hint').nth(1).waitFor();
  await second.close();
  await p.evaluate(async () => {
    const meta = await caches.open((await caches.keys()).find(k=>k.endsWith('metadata-v1')));
    const {id} = await (await meta.match(new URL('__active__',location.href))).json();
    const cache = await caches.open((await caches.keys()).find(k=>k.endsWith('package:'+id)));
    await cache.delete(new URL('content/adventure.json',location.href));
  });
  await p.reload();
  await btn(p,'Retry complete download').waitFor();
  blocked = '';
  await btn(p,'Retry complete download').click();
  await p.locator('.hint').nth(1).waitFor();
  assert.equal(await p.locator('.field').inputValue(),'partial');
  await p.evaluate(k=>localStorage.setItem(k,'{'),key);
  await p.reload();
  await btn(p,'Start fresh…').click();
  await btn(p,'Cancel').click();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'{');
  await btn(p,'Start fresh…').click();
  await btn(p,'Erase and restart').click();
  await ready(p);
  await btn(p,'Check this phone').click();
  await btn(p,'Open the case').waitFor();
  console.log('PASS interrupted download, process restart, draft, conflict, cache repair, recovery confirmation');
}
run().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(async()=>{
  await ctx?.close();
  server.close();
  rmSync(profile,{recursive:true,force:true});
});
