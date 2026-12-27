const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(__dirname+'/orbit-core.js','utf8'),c);const C=c.OrbitCore;
const p=(extra)=>C.normalize({id:'late-test',title:'Homework',completed:true,...extra});
assert.equal(p({due:'2026-11-10T12:00:00Z',completedAt:'2026-11-10T14:30:00Z'}).isLateSubmission,true);
assert.equal(C.timing(p({due:'2026-11-10T12:00:00Z',completedAt:'2026-11-10T14:30:00Z'})).hours,2.5);
assert.equal(p({due:'2026-11-10T12:00:00Z',completedAt:'2026-11-10T12:00:00Z'}).isLateSubmission,false);
assert.equal(C.timing(p({completedAt:'2026-11-10T12:00:00Z'})).status,'unknown');
assert.equal(p({due:'bad',completedAt:'bad',isLateSubmission:true}).isLateSubmission,false);
assert.equal(p({due:'2026-11-10',completedAt:'2026-11-10T23:30:00-05:00'}).isLateSubmission,false);
assert.equal(p({due:'2026-11-10',completedAt:'2026-11-11T00:00:01-05:00'}).isLateSubmission,true);
assert.equal(p({dueAt:'2026-11-10T12:00:00Z',submittedAt:'2026-11-10T13:00:00Z'}).isLateSubmission,true);
assert.equal(C.timing(p({due:'2026-11-10T12:00:00Z',completedAt:'2026-11-10'})).status,'unknown');
console.log('PASS late timestamps, equality, aliases, unknowns, invalids and all-day deadlines');
const fixture={version:1,planets:[p({completedAt:'2026-11-12T15:00:00Z'})],assignments:[{...p({completedAt:'2026-11-12T15:00:00Z'}),due:'2026-11-12T12:00:00Z',completed:true}]};
let saved=JSON.stringify(fixture),nodes={'orbit-results':{innerHTML:''},'assignment-results':{innerHTML:''}};
const ui={window:{addEventListener(){}},matchMedia:()=>({matches:true}),StudioStorage:{getItem:()=>saved,setItem:(k,v)=>saved=v},document:{getElementById:id=>nodes[id]},cancelAnimationFrame(){},render(){},Date,console};vm.createContext(ui);vm.runInContext(fs.readFileSync(__dirname+'/orbit-core.js','utf8'),ui);ui.OrbitCore=ui.window.OrbitCore;vm.runInContext(fs.readFileSync(__dirname+'/orbitarium.js','utf8'),ui);const U=ui.window.Orbitarium;
U.mount();assert.match(nodes['orbit-results'].innerHTML,/1 moon/);assert.match(nodes['orbit-results'].innerHTML,/3.0 hrs late/);
U.timingFilter('on-time');assert.doesNotMatch(nodes['orbit-results'].innerHTML,/planet-card/);U.timingFilter('late');assert.match(nodes['orbit-results'].innerHTML,/planet--late/);
U.toggleAssignment(0);assert.equal(JSON.parse(saved).planets.length,0);U.toggleAssignment(0);const restored=JSON.parse(saved).planets[0];assert.equal(restored.isLateSubmission,true);assert.equal(restored.dueAt,'2026-11-12T12:00:00Z');assert.equal(restored.completedAt,'2026-11-12T15:00:00Z');
console.log('PASS legacy assignment due-date migration, moon filters and completion reversal persistence');
const base=Date.parse("2026-03-07T17:00Z");
for(const [delta,count] of [[0,0],[1,1],[86400000,1],[86400001,2],[172800000,2],[172800001,3],[259200000,3],[259200001,null]]){
  assert.equal(C.moonCount({dueAt:new Date(base).toISOString(),completedAt:new Date(base+delta).toISOString()}),count);
}
for(const [day,count] of [[7,0],[8,1],[9,2],[10,3],[11,null]]){
  assert.equal(C.moonCount({dueAt:"2026-03-07",completedAt:"2026-03-"+String(day).padStart(2,"0")}),count);
}
