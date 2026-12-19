// DEVELOPMENT SPOILERS. Independent constraints, evaluated against the built,
// player-facing data. Do not use the authoring answers, hints or explanations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { actions, checkAnswer, newState, puzzleOrder, restoreState, unlockedEvidence } from '../site/scripts/engine.js';
const m = JSON.parse(readFileSync('site/content/adventure.json'));
const e = id => m.evidence[id].blocks;
const input = id => m.puzzles[id].input;
async function accepted(id,value) {
  assert.ok((await checkAnswer(id,m.puzzles[id],value)).correct, id);
}
function orders(xs) {
  if (!xs.length) return [[]];
  return xs.flatMap(x=>orders(xs.filter(y=>y!==x)).map(rest=>[x,...rest]));
}
test('field order is unique under the three written constraints', async () => {
  const places = e('E07');
  const by = pattern => places.find(x=>pattern.test(x.x)).id;
  const first = by(/promenade/), joined = by(/Two former/), last = by(/Big Quarry/);
  const possible = orders(input('P2').items.map(i=>i.id)).filter(a=>
    a.indexOf(first)+1===a.indexOf(joined) && a.indexOf(last)-a.indexOf(joined)>1);
  assert.equal(possible.length,1);
  assert.equal(possible[0][2],by(/river/i));
  await accepted('P2',possible[0].join(','));
});
test('matching paper and edge constraints yield exactly one physical arrangement', async () => {
  const {items,use} = input('P4');
  const fits = orders(items).map(a=>a.slice(0,use)).filter(a=>a[0].top===0 &&
    a.at(-1).bottom===0 && a.every((piece,i)=>piece.paper===a[0].paper &&
      (i===0 || piece.top===a[i-1].bottom)));
  assert.equal(fits.length,1);
  assert.deepEqual(fits[0].map(i=>i.x),e('E12').slice(0,use).map(b=>b.x));
  await accepted('P4',fits[0].map(i=>i.id).join(','));
});
test('the accessible reference alone supplies the two plate inputs', async () => {
  const ref = e('E14').at(-1).x;
  const startsAt = ['north','east','south','west'].indexOf(ref.match(/photograph looks (\w+)/)[1]);
  assert(startsAt>=0);
  const digits = ref.match(/Nokes, “The Big Quarry,” (\d{4})/)[1];
  const reading = [...digits].map((row,i)=>input('P5').grid[+row][(startsAt+i)%4]).join('');
  await accepted('P5',reading);
});
test('a textual echo is distinct from the independently dated contradiction', async () => {
  const words = s => s.toLowerCase().match(/[a-z]+/g);
  const source = words(e('E14').at(-1).x).join(' ');
  const letter = e('E02').filter(b=>b.t==='line');
  const echo = letter.filter(b=>words(b.x).some((_,i,a)=>i>=9 && source.includes(a.slice(i-9,i+1).join(' '))));
  assert.equal(echo.length,1);
  const date = +e('E02')[0].x.match(/\d{4}/)[0];
  const built = +e('E16').at(-1).x.match(/spire was added in (\d{4})/)[1];
  assert(date<built);
  await accepted('P6',letter.map(b=>b.id+':'+(b===echo[0]?'echo':b.x.includes('spire')?'x':'ok')).join(','));
});
test('one reflected match, one collector, correct desk, opportunity, and final answer',async()=>{
  const {options,lower} = input('P9');
  const match = options.filter(o=>o.edge.every((v,i)=>v===lower.edge.at(-1-i)) &&
    o.wire.every((v,i)=>12-v===lower.wire.at(-1-i)));
  assert.equal(match.length,1);
  await accepted('P9',match[0].id);
  const stock = match[0].label.match(/\d+/)[0];
  const slips = e('E24').slice(1).map(b=>Object.fromEntries(b.rows)).filter(s=>s.Stock===stock+' · upper');
  assert.equal(slips.length,1);
  const desk = slips[0]['Collected by'].toLowerCase();
  const people = e('E05').at(-1).rows.filter(([,v])=>v.toLowerCase().endsWith(desk));
  assert.equal(people.length,1);
  const owner = input('P8').options.find(o=>o.label.endsWith(people[0][0].split(' ').at(-1)));
  const mins = s => { const [,h,n] = [...s.matchAll(/(\d+):(\d+) pm/g)].at(-1); return +h*60 + +n; };
  const end = mins(e('E18')[0].rows[1][1].split('–')[1]);
  const travel = e('E18')[1].rows.map(r=>parseInt(r[1]));
  const records = e('E19');
  const possible = input('P7').options.filter(o=>{
    const rec = records.find(b=>b.head.startsWith(o.label)).rows[0][1];
    if (/offline/.test(rec)) return true;
    const i = /shop/.test(rec)?0:/office/.test(rec)?1:2;
    const clock = records[0].rows[i][1];
    const adjust = (parseInt(clock.match(/\d+/)?.[0]) || 0) * (clock.includes('fast')?-1:1);
    return mins(rec) + adjust + travel[i] <= end;
  }).map(o=>o.id);
  assert(possible.includes(owner.id));
  await accepted('P7',possible.sort().join(','));
  await accepted('P8',owner.id);
});
test('all solve/reveal combinations, with and without all field references, restore at every transition',()=>{
  const order = puzzleOrder(m);
  for (let mask=0;mask<2**(order.length+1);mask++) {
    let s=actions.start(newState());
    order.forEach((pid,i)=>{
      const p = m.puzzles[pid];
      s=actions.openChapter(s,p.chapter);
      if(mask&1 && p.fallback) s=actions.reference(s,pid);
      const ids=unlockedEvidence(m,s);
      for(const id of p.grants) assert(!ids.includes(id));
      for(const id of p.evidence) assert(ids.includes(id));
      for(const future of order.slice(i+1)) for(const id of m.puzzles[future].grants) assert(!ids.includes(id));
      s=actions.solve(s,pid,mask&(2<<i)?'revealed':'solved');
      s=restoreState(m,JSON.parse(JSON.stringify(actions.advance(m,s))));
    });
    assert.equal(s.finished,true);
  }
});
test('field labels support the geological order and clean fallback', async()=>{
  const {items,use} = input('P3');
  const stages = [/cracks/,/washes/,/projects/,/drops/].map(re=>items.find(x=>re.test(x.x)));
  assert.equal(stages.length,use);
  assert(stages.every(x=>x.point.length===2));
  assert.deepEqual(stages.map(x=>x.x[0]).join(''),'FOLD');
  await accepted('P3',stages.map(x=>x.id).join(','));
  const source = e('E10')[0].x;
  assert.match(source,/cracks.*shale.*eroded.*undermined.*break off/);
});
test('every new screen and destination is associated with its correct chapter',()=>{
  const all = puzzleOrder(m);
  assert.equal(new Set(all).size,Object.keys(m.puzzles).length);
  for (const ch of m.chapters) {
    if (ch.location) assert.match(m.locations[ch.location].mapUrl,/^https:\/\/maps\.google\.com\//);
    for (const pid of ch.puzzles) {
      const p=m.puzzles[pid];
      assert.equal(p.chapter,ch.id);
      if (p.onSite) assert(p.fallback?.every(id=>m.evidence[id].source));
      assert.equal(new Set(p.hints).size,3);
    }
  }
});
