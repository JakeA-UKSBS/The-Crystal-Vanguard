/* The one-off converter that turned the old map format (map/v/d rows in js/16-maps-battles.js) into MAP_DATA (js/16a-map-data.js), Dec 2026.
   Kept for reference: it ran in the game page with window.__MAPS0 set to MAPS as the old file left it. Not loaded by the game. */
/* runs in the game page after load; window.__MAPS0 = MAPS as js/16-maps-battles.js left it (before auto heights) */
(()=>{
const M0=window.__MAPS0;
const terName=c=>{const t=TER[c];if(!t)throw new Error('unknown terrain '+c);return t.n};
const seen={},DID=DECOR_ITEMS.map((d,i)=>{const n=d[0];if(!seen[n]){seen[n]=1;return n}return n+' '+(d[4]?d[4].join('x'):d[3]||i)});
const decorAt=(m,x,y)=>{const ch=m.d&&m.d[y]&&m.d[y][x];if(!ch||ch==='0')return null;const i=ITEM_CODES.indexOf(ch);if(i<0)throw new Error('bad decor '+ch);return DID[i]};
const terCodes=new Set(Object.keys(TER));
const POOL=[...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*+-:;<=>?@^_~.,/|()[]{}'];
const order=[];const kindOf={};
for(const[bid,B]of Object.entries(BIOMES)){for(const id of(B.maps||[]))if(M0[id]&&!kindOf[id]){order.push(id);kindOf[id]=[B.n,'battle']}
  if(M0[B.bossMap]&&!kindOf[B.bossMap]){order.push(B.bossMap);kindOf[B.bossMap]=[B.n,'boss']}
  for(const id of['town_'+bid,...(B.townMaps||[])])if(M0[id]&&!kindOf[id]){order.push(id);kindOf[id]=[B.n,'defence']}}
for(const id of Object.keys(M0))if(!kindOf[id]){order.push(id);kindOf[id]=['','extra']}
const q=s=>JSON.stringify(s);
let out='';const stats={};
for(const id of order){const m=M0[id],H=m.map.length,W=m.map[0].length;
  const tok=(x,y)=>{const c=m.map[y][x],v=m.v&&m.v[y]?+m.v[y][x]||0:0,ch=m.d&&m.d[y]&&m.d[y][x],d=PROPS[TER[c].k]?(ch&&ch!=='0'?'pick '+(ITEM_CODES.indexOf(ch)+1):null)/* a feature (rock, tree...): the code picks its art */:decorAt(m,x,y);return terName(c)+(v?' #'+v:'')+(d?' + '+d:'')};
  const key={},chOf={},used=new Set();
  const take=t=>{if(chOf[t])return chOf[t];let ch=null;
    if(!t.includes('#')&&!t.includes(' + ')){const c=Object.keys(TER).find(k=>TER[k].n===t);if(c&&!used.has(c)&&c!=='"'&&c!=='\\')ch=c}
    if(!ch)ch=POOL.find(p=>!used.has(p));
    if(!ch)throw new Error(id+': out of legend chars');used.add(ch);chOf[t]=ch;key[ch]=t;return ch};
  /* plain terrain keeps its old letter where it can (first pass), everything else gets a free character (second pass) */
  const all=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)all.push(tok(x,y));
  for(const t of all)if(!t.includes('#')&&!t.includes(' + '))take(t);
  const tiles=[];for(let y=0;y<H;y++){let r='';for(let x=0;x<W;x++)r+=take(tok(x,y));tiles.push(r)}
  const extra=Object.entries(m).filter(([k])=>!['n','map','start','h','v','d'].includes(k));
  stats[id]=Object.keys(key).length;
  const [rn,kind]=kindOf[id];
  out+=`  /* ${m.n}: ${rn?rn+' ':''}${kind} map, ${W}×${H} */\n  ${id}:{n:${q(m.n)},start:${q(m.start)}${extra.map(([k,v])=>`,${k}:${q(v)}`).join('')},\n`;
  out+=`    key:{${Object.entries(key).map(([c,t])=>`${q(c)}:${q(t)}`).join(', ')}},\n`;
  out+=`    tiles:[\n${tiles.map(r=>'      '+q(r)).join(',\n')}]`;
  if(m.h)out+=`,\n    h:[\n${m.h.map(r=>'      '+q(r)).join(',\n')}]`;
  out+='},\n';
}
window.__CONV={src:out,stats,order};
})();
