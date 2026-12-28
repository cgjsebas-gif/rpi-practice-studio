const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync('orbit-core.js','utf8'),ctx);const C=ctx.OrbitCore;
let count=0;const test=(name,fn)=>{fn();count++;console.log('PASS',name)};
test('Past scheduled events do not count',()=>{assert.equal(C.completed({status:'confirmed',end:{date:'2020-01-01'}}),false);assert.equal(C.completed({summary:'Not completed homework'}),false)});
test('Explicit completion markers only',()=>{for(const e of [{completed:true},{status:'completed'},{summary:'[DONE] HW'},{summary:'✅ Physics'},{extendedProperties:{private:{orbitariumCompleted:'true'}}}])assert(C.completed(e));assert(!C.completed({status:'cancelled',completed:true}))});
test('Stable source IDs and calendar namespaces',()=>{const e={id:'x',title:'[ASSIGNMENT] Derivatives',completed:true};assert.notEqual(C.normalize(e,'google','a').key,C.normalize(e,'google','b').key);assert.equal(C.normalize(e).key,C.normalize(e).key)});
test('Repeated sync merges and keeps manual entries',()=>{const a=C.normalize({id:'a',title:'Manual',completed:true}),b=C.normalize({id:'b',title:'[DEADLINE] Calendar',completed:true},'google');const merged=C.merge([a,b],[b]);assert.equal(merged.length,2)});
test('Unknown completion date remains unknown',()=>assert.equal(C.normalize({id:'x',title:'HW',completed:true}).completedAt,null));
test('Invalid records rejected',()=>{for(const p of [null,{}, {id:'x',completed:true},{title:'x',completed:true}])assert.equal(C.normalize(p),null)});
test('Deterministic topic themes and lore',()=>{assert.equal(C.themeFor('Calculus'),'cyber');assert.equal(C.themeFor('Organic Chemistry'),'crystal');assert.equal(C.themeFor('Physics'),'ice');let p=C.normalize({id:'x',title:'HW',completed:true});assert.deepEqual(C.world(p),C.world(p));assert(C.sprite(p).includes('crispEdges'))});
test('Imported text cannot enter SVG markup',()=>{const p=C.normalize({id:'x',title:'<script>',completed:true,theme:'<script>'});assert(!C.sprite(p).includes('<script>'))});
test('10,000 records merge without duplication',()=>{const a=Array.from({length:10000},(_,i)=>C.normalize({id:String(i),title:'HW '+i,completed:true}));assert.equal(C.merge(a,a).length,10000)});


test('Only leading assignment or deadline calendar tags qualify',()=>{for(const title of ['[ASSIGNMENT] HW','[DEADLINE] Exam','[assignment] Quiz'])assert(C.eligible({title}));for(const title of ['Lecture','Office hours','Reminder [ASSIGNMENT]','[DONE] HW',' [DEADLINE] HW','[ASSIGNMENTS] HW']){assert(!C.eligible({title}));assert.equal(C.normalize({id:'x',title,completed:true},'google'),null)}assert(C.normalize({id:'manual',title:'Untagged manual work',completed:true}));assert(!C.completed({title:'[ASSIGNMENT] HW'}))});
test('Atlas portraits, paired landscapes and persistent names',()=>{
  const worlds=Object.keys(C.themes).map((theme,i)=>C.world({key:'old-'+i,theme}));
  assert.equal(new Set(worlds.map(w=>w.src)).size,16);
  assert.equal(new Set(worlds.map(w=>w.name)).size,worlds.length);
  worlds.forEach((w,i)=>{
    assert.equal(w.name,C.world({key:'old-'+i,theme:'forest'}).name);
    assert(!/\d/.test(w.name));
    assert.equal(w.bio.split('\n\n').length,2);
    const png=fs.readFileSync(w.src);
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1344,756]);
  });
});
test('A legacy lecture picks one nearby sector and retains it on reimport',()=>{
  const ps=Array.from({length:25},(_,i)=>({completedAt:i===24?'2026-10-30':'2026-09-03'}));
  const l={id:'class-1',date:'2026-10-30',title:'Diffusion',reflection:'x'.repeat(100)};
  const rows=C.lectureRecords([l,l,{...l,id:'short',reflection:'x'.repeat(99)}],ps);
  assert.equal(rows.length,1);assert.equal(rows[0].sector,1);
  assert.equal(C.lectureRecords(rows,[])[0].sector,1);
  assert.equal(C.lectureRecords([{...l,sector:0}],ps)[0].sector,0);
});
console.log(count+' Orbitarium checks passed');
test("Lecture capacity survives import, duplicates and manual placement",()=>{
 const rows=Array.from({length:25},(_,i)=>({id:String(i),sector:0,reflection:"x".repeat(101)}));
 const placed=C.lectureRecords([...rows,rows[0]],[]);
 assert.deepEqual([0,1,2].map(n=>placed.filter(l=>l.sector===n).length),[12,12,1]);
 assert.equal(C.lectureSlot(placed),2);
 assert.equal(C.lectureSlot(placed,0,placed[1]),0);
 assert.deepEqual(C.lectureRecords(placed,[]),placed);
});
test('Automatic assignment pool includes every new realm with matching story and artwork',()=>{
  const pool=new Set(Array.from({length:1000},(_,i)=>C.normalize({id:'auto'+i,title:'HW',completed:true}).theme));
  for(const [theme,creature] of Object.entries({mycelia:'Cap-Hoppers',aurelia:'Gild-Weavers',kuro:'Ember-Kitsune',vitro:'Alka-Crabs',ferrum:'Mag-Mites',rosa:'Brine-Wraiths',zephyr:'Gale-Drifters',vectra:'Bit-Runners'})){
    assert(pool.has(theme));
    const w=C.world({theme,key:'survey'});
    assert.equal(w.src,'world-'+theme+'.png');
    assert(w.bio.includes(creature)&&w.bio.includes(w.realm));
  }
});
test('Design cycles span sectors and keep identities, timing, variants and saved choices',()=>{
  const planets=Array.from({length:99},(_,i)=>C.normalize({id:'legacy'+i,title:'Problem '+i,theme:'ice',completed:true,dueAt:'2026-11-01',completedAt:'2026-11-0'+(1+i%4)}));
  const identity=()=>planets.map(p=>[p.key,p.title,p.completedAt,p.dueAt,C.moonCount(p),C.world(p).name]);
  const verify=()=>{
    for(let start=0;start<planets.length;start+=16){
      const group=planets.slice(start,start+16);
      assert.equal(new Set(group.map(p=>C.world(p).src)).size,group.length);
    }
  };
  const before=identity();
  assert(C.distribute(planets));verify();
  assert.equal(planets.slice(0,16).filter(p=>C.themes[p.theme].realm).length,8);
  assert(!C.distribute(planets));
  const target=planets.find(p=>p.theme==='forest'),prior=planets[0].theme;
  assert.equal(C.chooseDesign(planets,planets[0],'fungal'),target);
  assert.equal(target.theme,prior);
  assert.deepEqual(identity(),before);verify();
  const saved=planets.map(p=>C.normalize(JSON.parse(JSON.stringify(p))));
  assert(!C.distribute(saved));assert.deepEqual(saved.map(p=>p.theme),planets.map(p=>p.theme));
  planets.splice(3,1);C.distribute(planets);verify();
  const incremental=[];
  for(const p of planets){
    incremental.push({...p,design:undefined});
    C.distribute(incremental);
  }
  for(let i=0;i<incremental.length;i+=16){
    const group=incremental.slice(i,i+16);
    assert.equal(new Set(group.map(p=>C.world(p).src)).size,group.length);
  }
});
test('Center swaps are isolated to eight sectors, validated and reversible',()=>{
  const orders=C.centerOrders({1:['bad']},'rift');
  assert.equal(C.centerAt(orders,0),'rift');
  assert.equal(C.centerAt(orders,8),'blackhole');
  C.swapCenter(orders,10,'sun');
  const load=C.centerOrders(JSON.parse(JSON.stringify(orders)));
  assert.equal(C.centerAt(load,10),'sun');
  for(const start of [0,8,16])
    assert.equal(new Set(Array.from({length:8},(_,i)=>C.centerAt(load,start+i))).size,8);
  C.swapCenter(load,10,'auto');
  assert.equal(C.centerAt(load,10),'quasar');
  assert.equal(C.centerAt(load,0),'rift');
});
