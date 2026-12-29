/* Desert, snow and cavern regions, music, battle maps, Defence maps and genBattle() */
/* ---- new regions: Sandstone Desert, Frostveil Reaches, Gemstone Caverns ---- */
/* fields: see the CLASSES key in 01-data.js */
Object.assign(CLS,{
  SandWorm:{n:'Sand Worm',w:['heavy'],body:'worm',mov:4,wade:true},
  Armadillo:{n:'Armadillo',w:['heavy'],body:'beast',mov:4},Scorpion:{n:'Scorpion',w:['blade'],body:'beast',mov:5},
  PyriteColossus:{n:'Pyrite Colossus',w:['heavy'],body:'cubes',mov:0},
  FrostWolf:{n:'Frost Wolf',w:['blade'],body:'beast',mov:6,wade:true},FrostWorm:{n:'Frost Worm',w:['heavy'],body:'worm',mov:4,wade:true},
  AmethystGolem:{n:'Amethyst Golem',w:['heavy'],body:'golem',mov:4},
  CaveBat:{n:'Cave Bat',w:['blade'],body:'beast',mov:6},
  AmethystTurtle:{n:'Amethyst Turtle',w:['heavy','art'],body:'turtle',mov:0},
  HollowBear:{n:'Hollow Bear',w:['heavy'],body:'bear',mov:4},
  /* the Yeti keeps the golem body for rules, its art is Rhi's art/bosses/yeti.png */
  IceGolem:{n:'Ice Golem',w:['heavy'],body:'vest',mov:4,wade:true,crit:5},
  Yeti:{n:'Yeti',w:['heavy'],body:'golem',mov:4,wade:true},
  Sage:{n:'Sage',w:['art'],body:'robe',mov:0},
  /* a Cracked Wall (X tile): an object anyone can attack (team 'o', see wallUnits); when it breaks the tile turns to rubble */
  CrackedWall:{n:'Cracked Wall',w:[],body:'wall',mov:0},
  Vase:{n:'Vase',w:[],body:'wall',mov:0},
  AmethystCrystal:{n:'Amethyst Crystal',w:[],body:'wall',mov:0},
  WardCrystal:{n:'Ward Crystal',w:[],body:'wall',mov:0},
  /* a Great Tree (T tile): the same kind of object, 25 HP, a Plant (fire burns it at double damage) */
  GreatTree:{n:'Great Tree',w:[],body:'wall',mov:0},
  /* a Barricade (Z tile): a wooden barricade, 15 HP; broken, the tile becomes the ground beside it */
  Barricade:{n:'Barricade',w:[],body:'wall',mov:0},
  /* a Keep Crystal (a map's guard tiles, e.g. The Breach's sapphires): on your side, only enemies hit it; lose the fight if one is destroyed */
  KeepCrystal:{n:'Keep Crystal',w:[],body:'wall',mov:0},
  /* the villager you protect in some Defence fights (team 'g'): stays put, can't fight back; lose the fight if they fall */
  Villager:{n:'Villager',w:[],body:'robe',mov:0}
});
/* elemental resistances (half damage): the monsters 5e would call immune */
for(const[k,e]of Object.entries({HellHound:'fire',MagmaDragon:'fire',MagmaSprite:'fire',BoulderGolem:'fire',FrostWolf:'ice',FrostWorm:'ice',Yeti:'ice'}))if(CLS[k])CLS[k].res=e;
IT.batBite={n:'Bite',t:'blade',kind:'claw',mt:4,hit:90,crit:5,r:[1,1],uses:99,key:'bite'};/* the Cave Bat's bite: weaker than the big Bite */
IT.crystalBall={n:'Crystal Ball',t:'item',kind:'orb',uses:1,key:'crystalBall'};
IT.crystalShards={n:'Crystal Shards',t:'art',kind:'talisman',el:'earth',mt:7,hit:80,crit:10,r:[1,2],uses:99,mag:true,key:'crystalShards'};
/* fields: see the ENEMY STATS key in 01-data.js (b/g order: HP, Str, Mag, Skl, Spd, Lck, Def, Res) */
Object.assign(FOE,{
  CrackedWall:{b:[20,0,0,0,0,0,3,0],g:[0,0,0,0,0,0,0,0],items:[]},
  Vase:{b:[1,0,0,0,0,0,0,0],g:[0,0,0,0,0,0,0,0],items:[]},/* one hit breaks it */
  AmethystCrystal:{b:[10,0,0,0,0,0,3,3],g:[0,0,0,0,0,0,0,0],items:[]},/* breaks into shards (the Amethyst Geode) */
  WardCrystal:{b:[14,0,0,0,0,0,3,3],g:[0,0,0,0,0,0,0,0],items:[]},/* while one stands, every enemy is warded (WARD_POW, WARD_DEF) */
  GreatTree:{b:[25,0,0,0,0,0,2,0],g:[0,0,0,0,0,0,0,0],items:[]},
  Barricade:{b:[15,0,0,0,0,0,2,0],g:[0,0,0,0,0,0,0,0],items:[]},
  KeepCrystal:{b:[20,0,0,0,0,0,3,3],g:[0,0,0,0,0,0,0,0],items:[]},
  Villager:{b:[24,0,0,0,3,0,4,4],g:[0,0,0,0,0,0,0,0],items:[]},
  SandWorm:{b:[20,6,0,4,4,1,4,1],g:[.35,.5,0,.35,.35,.35,.35,.35],items:['bite']},
  /* the desert's beasts (Rhi): a tough armadillo that rolls into foes, and a fast scorpion with a poison sting */
  Armadillo:{b:[22,6,0,3,4,1,6,2],g:[.4,.45,0,.35,.35,.25,.4,.35],items:['armClaws']},
  Scorpion:{b:[17,6,0,6,7,2,4,2],g:[.35,.5,0,.4,.4,.35,.35,.35],items:['pincers']},
  FrostWolf:{b:[16,5,0,4,7,1,2,2],g:[.35,.5,0,.35,.35,.35,.35,.35],items:['fangs']},
  FrostWorm:{b:[21,6,0,4,4,1,5,2],g:[.35,.5,0,.35,.35,.35,.35,.35],items:['bite']},
  IceGolem:{b:[24,8,8,3,3,0,5,1],g:[.4,.5,.5,.35,.35,.35,.35,.35],items:['slam']},
  AmethystGolem:{b:[22,7,0,3,2,0,9,3],g:[.35,.5,0,.35,.35,.25,.5,.5],items:['slam']},
  CaveBat:{b:[14,5,5,5,8,2,1,2],g:[.3,.5,.5,.35,.35,.35,.35,.35],items:['batBite']}
});
/* GEMS: crystal colours (green, red, blue, gold, violet) */
const GEMS=['#3aa86a','#c8323a','#3a5ac8','#c8a83a','#9a5ac8'];
/* fields: see the TERRAIN key in 01-data.js */
Object.assign(TER,{
  'D':{n:'Deep Mud',k:'mud',c:99,av:0,df:0},/* impassable mud: paint it where a map wants mud rather than water */
  'k':{n:'Sandstone Rocks',k:'sandstone',c:99,av:0,df:0},'^':{n:'Boulders',k:'boulder',c:99,av:0,df:0},'z':{n:'Quicksand',k:'quicksand',c:1,av:0,df:0,slow:true},'C':{n:'Cactus',k:'cactus',c:2,av:10,df:0},
  'o':{n:'Snow',k:'snow',c:1,av:0,df:0},'a':{n:'Blue Agate',k:'agate',c:2,av:10,df:2},'i':{n:'Frozen Lake',k:'ice',c:1,av:-10,df:0},
  'c':{n:'Cave Floor',k:'cave',c:1,av:0,df:0},'x':{n:'Iridescent Rock',k:'cavewall',c:99,av:0,df:0},
  'e':{n:'Emerald Cluster',k:'emerald',c:2,av:10,df:2},'u':{n:'Ruby Cluster',k:'ruby',c:2,av:10,df:2},'p':{n:'Sapphire Cluster',k:'sapphire',c:2,av:10,df:2},
  /* the Heart of the Blight: scorched ground with glowing gem veins, blighted gem clusters and crystal spires */
  'S':{n:'Scorched Ground',k:'scorch',c:1,av:0,df:0},'G':{n:'Blighted Emerald',k:'bgem-g',c:2,av:10,df:2},'U':{n:'Blighted Ruby',k:'bgem-r',c:2,av:10,df:2},
  'P':{n:'Blighted Sapphire',k:'bgem-b',c:2,av:10,df:2},'Y':{n:'Blighted Amethyst',k:'bgem-v',c:2,av:10,df:2},
  /* Tom's orange and yellow crystals as terrain too */'h':{n:'Blighted Amber',k:'bgem-o',c:2,av:10,df:2},'q':{n:'Blighted Citrine',k:'bgem-y',c:2,av:10,df:2},'K':{n:'Crystal Spire',k:'spire',c:99,av:0,df:0},
  /* forts and ruins: stone walls (W) and sandstone ruins (Q) stand 2 levels up and block everything, fliers too; a Cracked Wall (X)
     is the same but can be broken (it holds a CrackedWall object with HP: break it and the tile becomes Rubble); Flagstones (F) are a fort's floor */
  'W':{n:'Stone Wall',k:'wall',c:99,av:0,df:0},'X':{n:'Cracked Wall',k:'crackwall',c:99,av:0,df:0},'V':{n:'Vase',k:'vase',c:99,av:0,df:0},'J':{n:'Amethyst Crystal',k:'amcrystal',c:99,av:0,df:0},'M':{n:'Ward Crystal',k:'wardcrystal',c:99,av:0,df:0},'Z':{n:'Barricade',k:'barricade',c:99,av:0,df:0},'H':{n:'Amethyst Shards',k:'cave',c:1,av:0,df:0,shards:1},'Q':{n:'Sandstone Ruin',k:'ruin',c:99,av:0,df:0},
  'F':{n:'Flagstones',k:'flagstone',c:1,av:0,df:0},
  /* a cobbled Stone Bridge (B) and a Dirt Path (P): plain ground, just drawn differently */
  'B':{n:'Stone Bridge',k:'stonebridge',c:1,av:0,df:0},'A':{n:'Dirt Path',k:'path',c:1,av:0,df:0},
  /* a Great Tree (T) blocks the way and holds a GreatTree object with HP; fell it and it crashes over away from whoever felled it
     (fellTree), turning up to 2 tiles into a Fallen Log (L): a bridge over water, cover on land, 10 damage to foes caught under it */
  'T':{n:'Great Tree',k:'greattree',c:99,av:0,df:0},'L':{n:'Fallen Log',k:'log',c:1,av:10,df:0}
});
texStyle.textContent+=['sandstone','quicksand','snow','ice','cave','cavewall','scorch','spire'].map(k=>`.t-${k}{background:url(${bioTile2(k)}) 0 0/100% 100%}`).join('');
texStyle.textContent+=['wall','ruin','flagstone'].map(k=>`.t-${k}{background:url(${bioTile2(k)}) 0 0/100% 100%}`).join('')+`.t-log{background:url(${bioTile2('log')}) 0 0/100% 100%}.t-crackwall{background:url(${bioTile2('wall-cracked')}) 0 0/100% 100%}.t-stonebridge{background:url(${ART_PNG.has('tiles/stonebridge')?'art/tiles/stonebridge.png':bioTile2('wall')}) 0 0/100% 100%}.t-path{background:url(${bioTile2('path')}) 0 0/100% 100%}`;
texStyle.textContent+=`.tile.frz{background:url(${bioTile2('ice')}) 0 0/100% 100% !important}`;/* water frozen by an ice ability */
/* fields: see the REGIONS key in 15-regions-monsters.js */
Object.assign(BIOMES,{
  desert:{n:'Sandstone Desert',bg:'#4a3a24',town:['n','k'],townN:'Ancient Town',townMaps:['desertDef2'],d:'Dunes and sandstone ruins under a white sun. Sand worms hunt beneath the dunes, and the quicksand swallows the careless.',
    tip:['desert','Quicksand','A unit that starts its turn in quicksand has 1 less Move. Sandstone rocks block the way.'],
    maps:['dunes','oasis','canyon','desert2'],bossMap:'sunTemple',pool:[['SandWorm',4],['Scorpion',4],['Armadillo',3]],elitePool:[['Armadillo',3],['Scorpion',3],['SandWorm',2]],
    boss:{name:'The Pyrite Colossus',cls:'PyriteColossus',mov:3,s:[42,13,0,5,3,2,12,7],items:['slam'],skill:'steadfast'}},
  snow:{n:'Frostveil Reaches',mapBg:'map-bg-snow',mapBgTop:'#fff',bg:'#2a3a4e',town:['o','a'],townN:'Hill Village',townMaps:['snowDef2'],d:'Snowfields studded with blue agate. Frost wolves hunt the drifts, and ice worms tunnel beneath them.',
    tip:['snow','Frozen lakes','Frozen lakes give −10 Avoid; blue agate gives +10 Avoid and +2 Def.'],
    maps:['tundra','frozenLake','agateField','frostBridge','frostCrossing','snow2'],bossMap:'agateSpire',pool:[['FrostWolf',4],['FrostWorm',2,4],['IceGolem',2,5]],elitePool:[['FrostWorm',3],['IceGolem',2],['FrostWolf',2]],
    boss:{name:'The Yeti',cls:'Yeti',mov:4,s:[42,13,0,6,5,2,9,8],items:['slam'],skill:'wrath'}},
  cavern:{n:'Gemstone Caverns',bg:'#2a2436',town:['c','e'],townN:'Glowing Grotto',townMaps:['cavernDef2'],d:'Caves glittering with emerald, ruby and sapphire, and golems made of the gems themselves.',
    tip:['cavern','Gem clusters','Gem clusters give +10 Avoid and +2 Def. The cave walls can’t be crossed.'],
    maps:['geode','mineshaft','glitter','cavern2'],bossMap:'amethystHollow',pool:[['CaveBat',4],['AmethystGolem',3,2]],elitePool:[['AmethystGolem',3],['CaveBat',2]],
    boss:{name:'The Amethyst Turtle',cls:'AmethystTurtle',s:[46,11,8,5,2,3,14,11],items:['slam','crystalShards'],skill:'steadfast'}}
});
Object.assign(BIOMES.swamp,{town:['n','v'],townN:'Bog Maze',townMaps:['swampDef2']});Object.assign(BIOMES.forest,{town:['.','f'],townN:'The Breach',townMaps:['forestDef2']});Object.assign(BIOMES.mountain,{town:['b','m'],townN:'Defence',townMaps:['mountainDef2']});
for(const k in BIOMES)BIOMES[k].id=k;
/* region name with its article: 'the Frostveil Reaches', 'The Labyrinth', 'Huntsman’s Hollow' */
const theN=B=>B.noThe||/^The /.test(B.n)?B.n:'the '+B.n,TheN=B=>{const t=theN(B);return t[0].toUpperCase()+t.slice(1)};
/* acts 1 and 2 are drawn from the regions; act 3 is always the Heart of the Blight */
const ACTS=3;
/* REGION_ACTS: the regions each act draws from, so monsters can be balanced for their act */
const REGION_ACTS=[['forest','swamp','desert'],['mountain','snow','cavern']];
const MUSIC={title:'music/title.mp3',tavern:'music/tavern.mp3',desert:'music/desert.mp3'};/* region music by Tivien (the desert); Sobek's Mire keeps just its swamp ambience; regions without music just have their ambience */
/* music sits under the battle sounds: MUSIC_VOL is the overall level, MUSIC_TRACK_VOL turns single tracks down further */
const MUSIC_VOL=.3,MUSIC_TRACK_VOL={desert:.5};
const musicVol=()=>MUSIC_VOL*(MUSIC_TRACK_VOL[bgmKey]??1)*(settings.volMusic??1);
let bgm=null,bgmKey='';
/* Background music: music/title.mp3 and music/tavern.mp3. Missing files are skipped. */
/* ambience: a region's sound, looping on its map, events and battles (under its music, if it has any) */
const AMBIENCE={swamp:'sfx/swamp-ambience.mp3'};let amb=null,ambKey='';
function ambience(k){k=k||'';if(k===ambKey&&amb)return;ambKey=k;try{if(amb)amb.pause();amb=null;if(!settings.sound||!AMBIENCE[k])return;amb=new Audio(AMBIENCE[k]);amb.loop=true;amb.volume=.35*(settings.volAmb??1);amb.play().catch(()=>{})}catch(_){}}
/* in a region: its music (if it has any) and its ambience */
function regionSound(k){music(MUSIC[k]?k:null);ambience(k)}
/* Options volume sliders: apply to what's playing now */
function applyVol(){if(AU.out)AU.out.gain.value=SFX_VOL*(settings.volSfx??1);if(bgm)bgm.volume=musicVol();if(amb)amb.volume=.35*(settings.volAmb??1)}
function music(k){if(k===bgmKey&&bgm)return;bgmKey=k;try{if(bgm)bgm.pause();bgm=null;if(!settings.sound||!MUSIC[k])return;bgm=new Audio(MUSIC[k]);bgm.loop=true;bgm.volume=musicVol();bgm.play().catch(()=>{})}catch(_){}}

/* BATTLE MAPS: every map's data is in MAP_DATA (js/16a-map-data.js), in a per-map legend format (see the top of that file).
   expandMap turns each one into the grids the rest of the game reads:
     map  rows of terrain letters (TER), v  art variant digits (TILE_VARS), h  heights;
     decor names wait in m.decor until DECOR_ITEMS exists (js/16b-terrain3d.js turns them into m.d codes).
   A map already in the old form (map/v/d rows) is used as it is. */
const TER_BY_NAME=Object.fromEntries(Object.entries(TER).map(([c,t])=>[t.n,c]));
function parseCell(t){const[a,dec]=t.split(' + '),[name,v]=a.split(' #');return{c:TER_BY_NAME[name],v:+v||0,dec:dec||null}}
function expandMap(id,m){
  if(!m.key)return m;
  const{key,tiles,...o}=m,P={};
  for(const[ch,t]of Object.entries(key)){const p=parseCell(t);if(!p.c)throw new Error(`map ${id}: unknown terrain in "${t}"`);P[ch]=p}
  const cell=(ch,x,y)=>{const p=P[ch];if(!p)throw new Error(`map ${id}: "${ch}" at ${x},${y} isn't in its key`);return p};
  o.map=tiles.map((r,y)=>[...r].map((ch,x)=>cell(ch,x,y).c).join(''));
  if(Object.values(P).some(p=>p.v))o.v=tiles.map(r=>[...r].map(ch=>P[ch].v).join(''));
  if(Object.values(P).some(p=>p.dec))o.decor=tiles.map(r=>[...r].map(ch=>P[ch].dec));
  for(const f of['guard','spawnOn'])if(o[f]&&TER_BY_NAME[o[f]])o[f]=TER_BY_NAME[o[f]];/* given by terrain name */
  return o}
const MAPS=Object.fromEntries(Object.entries(MAP_DATA).map(([id,m])=>[id,expandMap(id,m)]));

/* ADJ: adjectives for generated names */
const ADJ=['Howling','Silent','Broken','Ashen','Bitter','Hollow','Moonlit','Drowned'];
/* the tiles joined to the deploy tiles by walkable ground (breakable walls, trees and barricades count as a way through; heights don't), so
   enemies never start in a walled-off corner of a big map */
function joined(m){const H=m.map.length,W=m.map[0].length,ok=(x,y)=>{const c=m.map[y][x],t=TER[c];return t&&!t.v&&(t.c<99||'XTVJMZ'.includes(c))&&!decorBlocksIn(m.map,m.d,x,y)};
  const seen=new Set(),q=m.start.filter(([x,y])=>m.map[y]&&ok(x,y)).map(([x,y])=>[x,y]);q.forEach(([x,y])=>seen.add(x+','+y));
  while(q.length){const[x,y]=q.shift();for(const[dx,dy]of DIRS){const a=x+dx,b=y+dy,k=a+','+b;if(a<0||b<0||a>=W||b>=H||seen.has(k)||!ok(a,b))continue;seen.add(k);q.push([a,b])}}
  return seen}
function spawnTiles(m){const J=joined(m);
  const out=[];for(let y=0;y<m.map.length;y++)for(let x=0;x<m.map[0].length;x++){const t=TER[m.map[y][x]];if(t.c>=99||decorBlocksIn(m.map,m.d,x,y)||!J.has(x+','+y)||m.spawnOn&&m.map[y][x]!==m.spawnOn)continue;const d=Math.min(...m.start.map(([sx,sy])=>Math.abs(sx-x)+Math.abs(sy-y)));if(d>=6)out.push({x,y,d})}
  return shuffle(out);
}
/* a Cracked Wall object on every X tile: 20 HP, Def 3, anyone can attack it. Team 'o': it never acts or counters, gives no EXP */
function wallUnits(map){const out=[];map.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='X'&&c!=='T'&&c!=='V'&&c!=='J'&&c!=='M'&&c!=='Z')return;const u=foe(c==='T'?'GreatTree':c==='V'?'Vase':c==='J'?'AmethystCrystal':c==='M'?'WardCrystal':c==='Z'?'Barricade':'CrackedWall',1,x,y);u.id='wall'+x+'_'+y;u.team='o';u.wall=1;u.mov=0;out.push(u)}));return out}
/* a broken Cracked Wall turns its tile to Rubble (called by render) */
/* ---- the Volcano Edge (maps with rising:1) ----
   The fight starts with the magma at its highest: it fills the crater and laps over the low rim (every tile joined to the pool
   that is no higher than MAGMA_MAX). From turn 2 it sinks a level a turn until the crater is empty on turn MAGMA_MAX+1 (turn 5), showing a
   gold chest on the crater floor with a relic inside (the ramp down is on the deploy side). MAGMA_WINDOW turns later the magma rises
   again, a level a turn, back to the top, burying the chest. Anyone the rising magma reaches is thrown clear to the nearest safe
   tile and takes 4 damage (magma-walkers don't mind). */
const MAGMA_MAX=4,MAGMA_WINDOW=3;
const MAGMA_LOW=MAGMA_MAX+1;/* the turn the crater empties (5); MAGMA_WINDOW turns later (8) it starts to refill */
function magmaLevel(t){if(t<MAGMA_LOW)return MAGMA_MAX-(t-1);if(t<MAGMA_LOW+MAGMA_WINDOW)return -1;return Math.min(MAGMA_MAX,t-MAGMA_LOW-MAGMA_WINDOW)}
/* the map with the magma at level L: the original pool plus every tile joined to it no higher than L (none at all below 0). It never
   reaches the deploy tiles (safe: [[x,y]...]) */
/* core: [x, y] tiles that stay magma even when the crater drains (Volcano Edge's middle) */
function magmaMap(orig,h,L,safe,core){const lava=new Set((core||[]).map(([x,y])=>key(x,y))),q=[],sf=new Set((safe||[]).map(([x,y])=>key(x,y)));
  if(L>=0)orig.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='l'){lava.add(key(x,y));q.push([x,y])}}));
  while(q.length){const[x,y]=q.pop();for(const[dx,dy]of DIRS){const X=x+dx,Y=y+dy,c=(orig[Y]||'')[X],t=c&&TER[c];if(!t||t.v||t.c>=99&&c!=='l'||lava.has(key(X,Y))||sf.has(key(X,Y))||+h[Y][X]>L)continue;lava.add(key(X,Y));q.push([X,Y])}}
  return orig.map((r,y)=>[...r].map((c,x)=>lava.has(key(x,y))?'l':c==='l'?'b':c).join(''))}
/* the relic chest: where the map's chestAt says, else on the pool tile nearest the pool's middle */
function magmaChest(orig,at){if(at)return at;const ls=[];orig.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='l')ls.push([x,y])}));if(!ls.length)return null;
  const cx=ls.reduce((a,p)=>a+p[0],0)/ls.length,cy=ls.reduce((a,p)=>a+p[1],0)/ls.length;return ls.reduce((a,p)=>Math.hypot(p[0]-cx,p[1]-cy)<Math.hypot(a[0]-cx,a[1]-cy)?p:a)}
function magmaTurn(){if(!BATTLE.rising)return;const t=state.turn;if(t<2)return;const L=magmaLevel(t),was=magmaLevel(t-1);if(L===was)return;
  MAP=magmaMap(BATTLE.orig,BATTLE.h,L,BATTLE.magmaSafe,BATTLE.lavaCore);BATTLE.map=MAP;
  const taken=new Set(state.units.filter(u=>u.hp>0).map(u=>key(u.x,u.y)));
  for(const u of state.units)if(u.hp>0&&!u.wall&&ter(u.x,u.y).k==='lava'&&!CLS[u.cls].lava){taken.delete(key(u.x,u.y));const p=freeNear(u.x,u.y,taken,u);u.x=p.x;u.y=p.y;taken.add(key(p.x,p.y));const d=Math.min(4,u.hp-1);if(d>0){u.hp-=d;pop(u,'-'+d,'dmg')}}
  const c=BATTLE.chest,got=c&&chestOpened(...c);
  if(L<was){sfx('earth');toast(L<0?(got?'The magma drains from the crater':'The magma drains away. A gold chest lies on the crater floor!'):`The magma sinks (level ${L})`)}
  else{sfx('fire');toast(L===0&&!got?'The magma is coming back. Get to the chest!':L===0?'The magma rises again':`The magma rises (level ${L})`)}
  buildBoard();render()}
/* ---- avalanche (maps with avalanche:N, the Avalanche map) ----
   From turn AV_START, at the start of each player phase the next column from the left is buried in boulders, starting at column N-1
   (the first column below the raised slope; avalanche:1 starts at the left edge), one column a turn, until only AV_LEFT columns are left.
   Anyone in the column is thrown clear to the nearest free tile and takes AV_DMG (never lethal). Next turn's column is marked red. */
const AV_START=3,AV_LEFT=3,AV_DMG=4;
const avRow=()=>state.turn-AV_START;/* how many turns the avalanche has been coming down (-1: next turn) */
const avCol=i=>(BATTLE.avalanche||1)-1+i;/* the column buried on step i */
const avLast=()=>MW-1-AV_LEFT;
function avalancheTurn(){if(!BATTLE.avalanche)return;const i=avRow(),x=avCol(i);
  if(i===-1){toast('The mountain rumbles. The avalanche comes down next turn, from the left (marked red)');return}
  if(i<0||x>avLast())return;
  for(let y=0;y<MH;y++){const t=TER[MAP[y][x]];if(t&&!t.v)setTile(x,y,'^')}BATTLE.map=MAP;
  const taken=new Set(state.units.filter(u=>u.hp>0).map(u=>key(u.x,u.y)));
  for(const u of state.units)if(u.hp>0&&!u.wall&&u.x===x){taken.delete(key(u.x,u.y));const p=freeNear(u.x,u.y,taken,u);u.x=p.x;u.y=p.y;taken.add(key(p.x,p.y));const d=Math.min(AV_DMG,u.hp-1);if(d>0){u.hp-=d;pop(u,'-'+d,'dmg')}}
  shake();sfx('earth');buildBoard();render();
  for(let y=1;y<MH;y+=4){const p=tileTop(x,y,vhOf(x,y));fxPlay(FX.avalanche,p.x,p.y+TH/2,{k:2})}
  toast(x<avLast()?`The avalanche buries column ${x+1} of ${MW}`:'The avalanche stops. It has buried all but the last columns')}
const setTile=(x,y,c)=>{MAP[y]=MAP[y].slice(0,x)+c+MAP[y].slice(x+1);const D=BATTLE&&BATTLE.d;if(D&&D[y])D[y]=D[y].slice(0,x)+'0'+D[y].slice(x+1)};/* the tile's item goes with what was there */
/* Thin Ice (I): when a unit stops on it, it cracks (E); once nobody stands on the cracked ice, it gives way to open water (w) for good.
   Passing over it mid-move doesn't crack it. Checked on every render, like breakWalls. */
function thinIce(){if(!state||!MAP||!MAP.some(r=>/[IE]/.test(r)))return;let ch=0,msg='';
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const c=MAP[y][x];if(c!=='I'&&c!=='E')continue;const on=state.units.some(u=>u.hp>0&&cellsOf(u.x,u.y,u.sz||1).some(([a,b])=>a===x&&b===y));
    if(c==='I'&&on){setTile(x,y,'E');ch=1;msg='The ice cracks under them!'}else if(c==='E'&&!on){setTile(x,y,'w');ch=1;msg='The cracked ice gives way'}}
  if(ch){BATTLE.map=MAP;sfx('broke');toast(msg);buildBoard()}}
function breakWalls(){if(!state||!BATTLE||!BATTLE.walls)return;let hit=0;
  MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if((c==='X'||c==='T'||c==='V'||c==='J'||c==='M'||c==='Z')&&!state.units.some(u=>u.wall&&u.hp>0&&u.x===x&&u.y===y)){if(c==='T')fellTree(x,y);else if(c==='Z'){setTile(x,y,besideGround(x,y));hit=1}else if(c==='V')breakVase(x,y);else if(c==='J')shatterCrystal(x,y);else if(c==='M')breakWard(x,y);else{setTile(x,y,'m');hit=1}}}));
  if(hit){BATTLE.map=MAP;sfx('broke');buildBoard()}}
/* a broken vase (V): its tile becomes the ground beside it with the shards on it, and it drops 10 gold */
/* the ground a broken barricade leaves: the commonest walkable tile beside it (ties: below, above, right, left), else the map's commonest ground */
function besideGround(x,y){const n={};let best=null;for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const c=(MAP[y+dy]||'')[x+dx],t=TER[c];if(!t||t.c>=99||t.v||c==='L')continue;n[c]=(n[c]||0)+1;if(!best||n[c]>n[best])best=c}
  if(best)return best;const m={};MAP.forEach(r=>[...r].forEach(c=>{const t=TER[c];if(t&&t.c===1&&!t.v)m[c]=(m[c]||0)+1}));return Object.keys(m).sort((a,b)=>m[b]-m[a])[0]||'.'}
function breakVase(x,y){const g=besideGround(x,y);
  setTile(x,y,g);const D=BATTLE.d=BATTLE.d||MAP.map(r=>'0'.repeat(r.length));D[y]=D[y].slice(0,x)+ITEM_CODES[DECOR_ITEMS.findIndex(i=>i[0]==='vase-shards')]+D[y].slice(x+1);
  state.gold=(state.gold||0)+10;
  BATTLE.map=MAP;sfx('broke');buildBoard();notify('Vase broken','10 gold, added to the spoils.',art('props/vase-shards'))}
/* Levers (N): a unit next to one can Pull Lever (its action). Every bridge on the map (wooden = and stone B) collapses into water;
   anyone standing on one is thrown to the nearest dry tile and takes BRIDGE_DMG (never lethal). The lever stays down (O). Enemies don't pull. */
const BRIDGE_DMG=5;
const leverNear=u=>u&&u.team==='p'&&DIRS.some(([dx,dy])=>(MAP[u.y+dy]||'')[u.x+dx]==='N');
function pullLever(u){const[dx,dy]=DIRS.find(([dx,dy])=>(MAP[u.y+dy]||'')[u.x+dx]==='N');setTile(u.x+dx,u.y+dy,'O');
  const fell=new Set();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='='||MAP[y][x]==='B'){setTile(x,y,'w');fell.add(key(x,y))}BATTLE.map=MAP;
  const taken=new Set(state.units.filter(o=>o.hp>0).map(o=>key(o.x,o.y)));
  for(const o of state.units)if(o.hp>0&&!o.wall&&fell.has(key(o.x,o.y))&&!CLS[o.cls].fly){taken.delete(key(o.x,o.y));const p=freeNear(o.x,o.y,taken,o);o.x=p.x;o.y=p.y;taken.add(key(p.x,p.y));const dd=Math.min(BRIDGE_DMG,o.hp-1);if(dd>0){o.hp-=dd;pop(o,'-'+dd,'dmg')}}
  sfx('earth');shake();buildBoard();toast(fell.size?'The lever drops the bridge into the water!':'The lever clanks, but nothing happens')}
/* Ward Crystals (M): breakable walls (14 HP) that ward every enemy within WARD_RANGE tiles of a standing one: +WARD_POW Str/Mag and
   +WARD_DEF Def/Res, shown as 'Ward Crystal' in the forecast and a red glow on warded enemies. Breaking a crystal lifts its ward. */
const WARD_POW=2,WARD_DEF=2,WARD_RANGE=5;
const warded=u=>u&&u.team==='e'&&!u.wall&&!!state&&state.units.some(w=>w.cls==='WardCrystal'&&w.hp>0&&man(w,u)<=WARD_RANGE);
function breakWard(x,y){const n={};MAP.forEach(r=>[...r].forEach(c=>{const t=TER[c];if(t&&t.c===1&&!t.v)n[c]=(n[c]||0)+1}));setTile(x,y,Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||'.');
  BATTLE.map=MAP;sfx('broke');buildBoard();toast(state.units.some(w=>w.cls==='WardCrystal'&&w.hp>0)?'A Ward Crystal shatters: its ward is lifted':'The last Ward Crystal shatters: the enemy loses its ward')}
/* an Amethyst Crystal (J) that breaks leaves Amethyst Shards (H): anyone standing on them at the start of their side's turn takes SHARD_DMG */
const SHARD_DMG=3;
function shatterCrystal(x,y){setTile(x,y,'H');const D=BATTLE.d=BATTLE.d||MAP.map(r=>'0'.repeat(r.length));D[y]=D[y].slice(0,x)+ITEM_CODES[DECOR_ITEMS.findIndex(i=>i[3]==='shard')]+D[y].slice(x+1);
  BATTLE.map=MAP;sfx('broke');buildBoard();toast('The crystal shatters. Its shards cut anyone who stands on them')}
function shardTick(team){for(const u of state.units)if(u.team===team&&u.hp>0&&!u.wall&&TER[MAP[u.y][u.x]]&&TER[MAP[u.y][u.x]].shards){const d=Math.min(SHARD_DMG,u.hp-1);if(d>0){u.hp-=d;pop(u,'-'+d+' shards','dmg')}}}
/* which way a felled tree falls: the side with the most water (then mud, magma or void) in the next 4 tiles; ties go towards you (down the map) */
const FALL_LEN=2,TREE_DMG=10;
function fallDir(x,y){let best=[0,1],bs=-1;for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){let s=0,wet=0;
    for(let i=1;i<=FALL_LEN;i++){const t=TER[(MAP[y+dy*i]||'')[x+dx*i]];if(!t)break;if(['water','mud','lava'].includes(t.k)||t.v){s++;wet=1}else if(t.c>=99)break;else if(wet){s+=2;break}/* reaches the far bank: a real crossing */}
    if(s>bs){bs=s;best=[dx,dy]}}
  return best}
/* a Great Tree comes down: it falls away from whoever felled it (the unit acting when it broke; with no one, e.g. a burn, toward the most water).
   Its tile becomes ground with a stump on it, up to FALL_LEN tiles beyond become a Fallen Log (over water at the stump's height, so you can walk
   across). Every foe of the feller where it lands takes TREE_DMG (it can kill). The tree tips over, dust, a shake, then the board redraws */
function fellerOf(){return phase==='enemy'?acting:(sel&&byId(sel))||(lastActor&&byId(lastActor))||null}
function fellDir(x,y,f){if(!f||f.wall)return fallDir(x,y);const ax=x-f.x,ay=y-f.y;if(!ax&&!ay)return fallDir(x,y);
  return Math.abs(ax)>=Math.abs(ay)?[Math.sign(ax),0]:[0,Math.sign(ay)]}
function fellTree(x,y){const f=fellerOf(),[dx,dy]=fellDir(x,y,f),H=HM,h0=H[y][x],gk=(MAP[y].replace(/[TL]/g,'')[0])||'.',cells=[];
  setTile(x,y,TER[gk]&&TER[gk].c<99?gk:'.');(BATTLE.stumps=BATTLE.stumps||[]).push(key(x,y));/* drawn as a stump (no effect on play) */
  for(let i=1;i<=FALL_LEN;i++){const cx=x+dx*i,cy=y+dy*i,t=TER[(MAP[cy]||'')[cx]];if(!t||t.v||(t.c>=99&&!['water','mud','lava'].includes(t.k)))break;
    const wet=t.c>=99;setTile(cx,cy,'L');if(wet)H[cy][cx]=Math.max(H[cy][cx],h0-(i>2?1:0));cells.push([cx,cy])}
  BATTLE.map=MAP;BATTLE.h=H.map(r=>r.join(''));
  let kill=0;for(const u of state.units)if(u.hp>0&&!u.wall&&(!f||hostile(u,f))&&cells.some(([a,b])=>a===u.x&&b===u.y)){const d=Math.min(TREE_DMG,u.hp);u.hp-=d;pop(u,'-'+d,'crit');if(u.hp<=0)kill=1}
  sfx('earth');toast('The Great Tree comes crashing down!');
  const pr=boardEl.querySelector(`.prop[data-k="${key(x,y)}"]`),right=dx>0||dy<0;
  if(pr){pr.style.transformOrigin='50% 92%';pr.animate([{rotate:'0deg'},{rotate:(right?78:-78)+'deg'}],{duration:D(560),easing:'cubic-bezier(.55,0,1,.45)',fill:'forwards'})}
  setTimeout(()=>{shake();for(const[cx,cy]of cells){const p=tileTop(cx,cy,vhOf(cx,cy));fxPlay(FX.smoke,p.x,p.y+TH/2,{k:1.6})}if(kill)state.units=state.units.filter(o=>o.hp>0);buildBoard();render();if(kill)checkEnd()},D(560))}
function actBiome(){const a=run&&run.act||1;if(a>=3)return BIOMES.heart;
  return BIOMES[run&&run.biomes&&run.biomes[a-1]]||BIOMES.forest}
/* bosses lumber: they move, but only a couple of tiles a turn */
/* BOSS_MOV: max tiles a boss moves per turn */
const BOSS_MOV=2;
/* ACT2_UP: Act 2 monsters (not bosses, who scale on their own) are a little stronger: extra levels, HP, and Str/Mag for whichever they use */
const ACT2_UP={lv:2,hp:4,atk:2,def:1};/* act 2 monsters (incl. reinforcements) sit clearly above act 1's last floors */
function act2Up(u){if((run&&run.act||1)!==2)return u;u.maxhp+=ACT2_UP.hp;u.hp=u.maxhp;if(u.str)u.str+=ACT2_UP.atk;if(u.mag)u.mag+=ACT2_UP.atk;u.def+=ACT2_UP.def;return u}
function genBattle(n,kind){
  const act=run&&run.act||1,B=actBiome(),bossFight=kind==='boss',elite=kind==='elite',town=!bossFight&&!elite&&MAPS['town_'+B.id]&&!!(run&&run.def);/* set from the node (nodeDef in 18-node-map.js) */
  const opts=bossFight?[B.bossMap]:town?['town_'+B.id,...(B.townMaps||[])]:B.maps,fresh=opts.filter(k=>!run||k!==run.lastMap);/* townMaps: more Defence maps for the region */
  const mk=pick(fresh.length?fresh:opts);if(run)run.lastMap=mk;/* never the same map as the fight before */let m=MAPS[mk];
  /* every rock and item stays where the map put it; the swamp's water is deep mud instead. d is copied: items are cleared from it as tiles change in battle */
  m={...m,d:m.d&&m.d.slice()};/* Black Water stays water on swamp maps too (it used to become Deep Mud there); paint Deep Mud (D) for mud */
  /* difficulty climbs with the floor and the act: act 1 floor 1 is Lv 1, act 1 floor 9 is Lv 6, act 2 starts at Lv 7 */
  const fl=flScale(run&&run.n),diff=(act-1)*10+fl,lvBase=1+Math.floor(diff*.6)+(A(1)?1:0)+(A(4)?1:0);
  const pool=(elite?B.elitePool:B.pool).filter(p=>act>=2||fl>=(p[2]||1)),tot=pool.reduce((a,p)=>a+p[1],0);
  const roll=()=>{let r=rand()*tot;for(const[c,w]of pool){if((r-=w)<0)return c}return pool[0][0]};
  const count=bossFight?(B.id==='heart'?0:act>=2?5:4):town?Math.min(4,Math.max(3,1+Math.floor(fl/4)+(act-1))):Math.min(7,Math.max(3,2+Math.floor(fl/3)+(act-1)*2+(elite?1:0)+(A(4)?1:0)+((run&&run.n||1)>=6&&act<=2?1:0)))/* one more foe from floor 6 of acts 1 and 2 *//* at least 3 foes on the field from the first fight (a Defence fight's start at the map edges) */,list=elite?[B.elitePool[0][0]]:[];
  while(list.length<count){const c=roll();list.push(c);if(c==='Wolf'&&list.length<count&&rand()<.6)list.push('Wolf')}
  const bossName=B.boss.name,turns=town?ri(5,6):0;
  const goal=bossFight?'boss':town?'defend':'rout';
    if(m.rising){const ch=magmaChest(m.map,m.chestAt),d=(m.d||m.map.map(r=>'0'.repeat(r.length))).slice();if(ch)d[ch[1]]=d[ch[1]].slice(0,ch[0])+ITEM_CODES[DECOR_ITEMS.findIndex(i=>i[0]==='chest-gold')]+d[ch[1]].slice(ch[0]+1);
      m={...m,orig:m.map,map:magmaMap(m.map,m.h,MAGMA_MAX,m.start,m.lavaCore),d,chest:ch}}/* starts at its highest, with the relic chest under it */
  const def={mapId:mk,siege:!!m.siege,magmaSafe:m.rising?m.start:undefined,guards:m.guard?m.map.join('').split(m.guard).length-1:0,hide:m.hide,relicChests:!!m.relicChests,biome:B.id,lavaCore:m.lavaCore,rising:!!m.rising,avalanche:m.avalanche?+m.avalanche:0,dark:!!m.dark,prisms:!!m.prisms,sleepers:!!m.sleepers,orig:m.orig,chest:m.chest,villager:town&&!!m.villager,walls:m.map.some(r=>r.includes('X')||r.includes('T')||r.includes('V')||r.includes('J')||r.includes('M')||r.includes('Z')),title:bossFight?(B.boss&&B.boss.name||'Boss Battle'):town?'Defence':elite?'Elite Battle':'Battle',/* no map names in titles; bosses go by their own name */goal,turns,map:m.map,h:m.h,v:m.v,d:m.d,start:m.start,gifts:{},
    intro:bossFight&&B.boss.intro?B.boss.intro:bossFight?`${bossName} waits for you in the ${m.n}. Defeat it to clear ${theN(B)}.`:town?`Crystallised beasts are closing on the ${m.n.toLowerCase()}. Hold them off for ${turns} turns`+(m.villager?', and keep the villager alive.':'.'):elite?`A pack led by something old and strong holds the ${m.n.toLowerCase()}. Rout them all.`:''};/* ordinary fights: no intro line, the goal says it */
  /* drops: 12% of enemies carry gear (at most one weapon a battle, and never a weapon the squad already has); of the rest, 10% carry a salve */
  def.foes=()=>{const H=m.map.length,Wd=m.map[0].length,edge=t=>t.x<=1||t.x>=Wd-2||t.y<=1||t.y>=H-2;/* a Defence fight's first foes come in from the edges, not from inside the fort */
    const tiles=town?spawnTiles(m).filter(edge):spawnTiles(m),out=[];let wDrop=0;
    list.forEach((c,i)=>{const lv=Math.max(1,lvBase+(rand()<.3?1:0)-(c==='Wolf'?1:0)+(elite?2:0)+(act===2?ACT2_UP.lv:0)),u=mkMon(c,lv),t=tiles[i%tiles.length];u.x=t.x;u.y=t.y;
      act2Up(u);
      if(elite&&i===0){u.name='Elder '+u.name;u.boss=true;u.elder=true;const eb=A(2)?2:1;ST.forEach(k=>{if(k==='hp'){u.maxhp+=6*eb;u.hp+=6*eb}else u[k]+=2*eb});u.skill=u.skill||pick(['wrath','steadfast','swiftstrike','bulwark'])}
      if(rand()<.12){const k=pick(['claymore','steelHatchet','steelSpear','yewGreatbow','javelin','javelin','throwingAxe','throwingAxe','throwingKnives','leatherArmour','wardingCloak','travellersBoots'].filter(k=>!isWpn(k)||!wDrop&&!squadHas(k)));if(isWpn(k))wDrop=1;u.items.push({k,u:IT[k].uses,d:true})}else if(rand()<.1)u.items.push({k:'salve',u:IT.salve.uses,d:true});/* salves have their own roll: 10% of the enemies that carry nothing else */out.push(u)});
    if(bossFight){let[bx,by]=MAPS[mk].boss||[6,3];/* the map's boss:[x,y] is where the boss stands */
      const b=B.boss,up=[10,3,3,3,2,2,3,3].map((v,i)=>v*(act-1)+(A(2)?[8,2,2,1,1,0,2,2][i]:0));
      const bsz=b.sz||2,fits=(x,y)=>cellsOf(x,y,bsz).every(([cx,cy])=>cy>=0&&cx>=0&&cy<m.map.length&&cx<m.map[0].length&&TER[m.map[cy][cx]].c<99);
      for(const[dx,dy]of[[0,0],[-1,0],[0,-1],[-1,-1],[1,0],[0,1]])if(fits(bx+dx,by+dy)){bx+=dx;by+=dy;break}
      const bu=boss({id:'boss',name:bossName,cls:b.cls,lv:6+6*(act-1),mov:b.mov!=null?b.mov:BOSS_MOV,x:bx,y:by,s:b.s.map((v,i)=>v+up[i]),items:b.items,skill:b.skill,look:{}});bu.sz=bsz;
      if(b.bars){bu.bars=b.bars;bu.maxhp=bu.hp=Math.ceil(bu.hp*2/b.bars)*b.bars}/* health bars: double HP split into equal bars */
      if(b.hp)bu.maxhp=bu.hp=b.hp+(A(2)?16:0);/* a set HP (the Crystal Heart: 200 at Normal, the same Ascension 2 bonus as before) */
      const bc=new Set(cellsOf(bx,by,bsz).map(c=>key(...c))),tk=new Set([...bc,...out.map(u=>key(u.x,u.y))]);
      for(const u of out)if(bc.has(key(u.x,u.y))){let t=null;for(const s of spawnTiles(m))if(!tk.has(key(s.x,s.y))){t=s;break}if(t){u.x=t.x;u.y=t.y;tk.add(key(t.x,t.y))}}
      out.push(bu);
      /* the Crystal Heart's two crystals (the act 1 and act 2 bosses' colours), about 3 tiles out to its west and east (back in the room,
         either side of it), each guarded by a Gem Sentinel that holds its ground beside it; two more Sentinels roam and go for the squad */
      if(b.crystals){const cx=bx+(bsz-1)/2,cy=by+(bsz-1)/2,c=[];for(let y=0;y<m.map.length;y++)for(let x=0;x<m.map[0].length;x++){const d=Math.max(Math.abs(x-cx),Math.abs(y-cy));if(d>=2.5&&d<=3.5&&TER[m.map[y][x]].c<99&&!tk.has(key(x,y)))c.push({x,y,a:Math.atan2(y-cy,x-cx)})}
        const gems=[...new Set((run&&run.biomes||['forest','desert']).slice(0,2).map(b=>BOSS_GEM[b]).filter(Boolean))];while(gems.length<2)gems.push(HEART_CRYSTALS.find(g=>!gems.includes(g)));
        gems.forEach((k,i)=>{const want=i?-Math.PI/8:-Math.PI*7/8;/* y runs down the map: just behind due west / due east */let best=null,bd=9;for(const t of c){const d=Math.abs(Math.atan2(Math.sin(t.a-want),Math.cos(t.a-want)));if(d<bd&&!tk.has(key(t.x,t.y))){bd=d;best=t}}
          if(!best)return;const u=mkMon(k,1);u.x=best.x;u.y=best.y;u.crystal=1;tk.add(key(best.x,best.y));out.push(u);
          const g=[[0,1],[i?1:-1,0],[i?-1:1,0],[0,-1]].map(([dx,dy])=>({x:best.x+dx,y:best.y+dy})).find(p=>m.map[p.y]&&TER[m.map[p.y][p.x]]&&TER[m.map[p.y][p.x]].c<99&&!tk.has(key(p.x,p.y)));
          if(g){const s=mkMon('GemSentinel',lvBase+(act>=2?ACT2_UP.lv:0));s.x=g.x;s.y=g.y;s.hold=true;tk.add(key(g.x,g.y));out.push(s)}});
        /* the two roaming Sentinels: in front of the Heart (south-west and south-east), free to hunt the squad */
        for(const want of[Math.PI*3/4,Math.PI/4]){let best=null,bd=9;for(const t of c){const d=Math.abs(Math.atan2(Math.sin(t.a-want),Math.cos(t.a-want)));if(d<bd&&!tk.has(key(t.x,t.y))){bd=d;best=t}}
          if(best){const s=mkMon('GemSentinel',lvBase+(act>=2?ACT2_UP.lv:0));s.x=best.x;s.y=best.y;tk.add(key(best.x,best.y));out.push(s)}}}
    }
    if(A(5))out.forEach(u=>{if(!u.skill)u.skill=pick(['wrath','steadfast','swiftstrike','bulwark','focus'])});
    out.push(...wallUnits(m.map));
    if(m.guard)m.map.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!==m.guard)return;const u=foe('KeepCrystal',1,x,y);u.id='guard'+x+'_'+y;u.team='g';u.wall=1;u.guard=1;u.mov=0;out.push(u)}));
    if(town&&m.villager){const v=foe('Villager',1,...m.villager);v.id='villager';v.team='g';v.villager=1;out.push(v)}
    return out};
  /* reinforcements are plain data so they survive a save: {turn:[{c,lv,x,y,ifBoss}]} */
  const W={};
  /* defence maps: waves come in from 3 entry points on the map's edges (corners and the middle of each side), only those at least
     6 tiles from every deploy tile: from the top and sides when you start at the bottom, from all round when you start in the middle */
  if(town){const J=joined(m),H=m.map.length,Wd=m.map[0].length,mx=Math.floor(Wd/2),my=Math.floor(H/2),far=([x,y])=>Math.min(...m.start.map(([sx,sy])=>Math.abs(sx-x)+Math.abs(sy-y)))>=6;
    const anchors=[[0,0],[mx,0],[Wd-1,0],[0,my],[Wd-1,my],[0,H-1],[mx,H-1],[Wd-1,H-1]].filter(far);
    const zones=shuffle(anchors.map(([ax,ay])=>{const z=[];for(let y=0;y<H;y++)for(let x=0;x<Wd;x++)if((x<=1||x>=Wd-2||y<=1||y>=H-2)&&Math.abs(x-ax)+Math.abs(y-ay)<=2&&TER[m.map[y][x]].c<99&&!decorBlocksIn(m.map,m.d,x,y)&&J.has(x+','+y)&&(!m.spawnOn||m.map[y][x]===m.spawnOn)&&far([x,y]))z.push({x,y});return shuffle(z)}).filter(z=>z.length)).slice(0,3);
    const used=zones.map(()=>0);let e=0;
    for(let t=2;t<=turns;t++)W[t]=Array.from({length:1+(t%2)+(act>=2?1:0)},()=>{const i=(e++)%zones.length,z=zones[i];return{c:roll(),lv:Math.max(1,lvBase-1+(act===2?ACT2_UP.lv:0)),...z[(used[i]++)%z.length]}})}
  /* ambush maps (m.behind): on turns 2 and 4, two foes burst up from the bottom three rows of the map, behind where you deploy */
  if(m.behind&&!town&&!bossFight){const J=joined(m),H=m.map.length,ts=[];for(let y=H-3;y<H;y++)for(let x=0;x<m.map[0].length;x++){const t=TER[m.map[y][x]];
      if(t&&t.c<99&&!t.v&&!decorBlocksIn(m.map,m.d,x,y)&&J.has(x+','+y)&&Math.min(...m.start.map(([sx,sy])=>Math.abs(sx-x)+Math.abs(sy-y)))>=3)ts.push({x,y})}
    const sh=shuffle(ts);if(sh.length)for(const t of[2,4])W[t]=[0,1].map(i=>({c:roll(),lv:Math.max(1,lvBase-1+(act===2?ACT2_UP.lv:0)),...sh[(t+i)%sh.length]}));def.waveTxt=m.behind}
  /* summoning bosses: two more every other turn. summon:'*' picks from the region's pool */
  if(bossFight&&B.boss.summon){const sc=()=>B.boss.summon==='*'?roll():B.boss.summon;for(const t of(B.id==='heart'?[3,5,7]:[3,5,7,9])){const sx=Math.round(m.map[0].length*.6),sy=Math.round(m.map.length*.3);W[t]=[{c:sc(),lv:lvBase+(act===2?ACT2_UP.lv:0),x:sx,y:sy,ifBoss:1},{c:sc(),lv:lvBase+(act===2?ACT2_UP.lv:0),x:sx,y:sy,ifBoss:1}]};def.summonTxt=B.boss.summonTxt}
  if(Object.keys(W).length)def.waves=W;
  return def;
}

texStyle.textContent+=`.tile.boulder::before{inset:0;background:url(${boulderArt()}) 0 0/100% 100%}`;

/* PNG art (art/<key>.png, see art() in 03-art.js) */
function bioTile2(k){return art('tiles/'+k)}
function mudArt(){return art('tiles/mud')}
texStyle.textContent+=`.t-mud{background:url(${mudArt()}) 0 0/100% 100%}`;
function boulderArt(){return art('props/moss-rock')}/* regions without their own boulder art (only the desert, which has none placed) */
