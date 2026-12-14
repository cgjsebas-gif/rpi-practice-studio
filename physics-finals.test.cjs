const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const ctx={bank:[]};ctx.window=ctx;
vm.createContext(ctx);
for(const file of ["engine.js","physics-index.js","physics-finals.js"])vm.runInContext(fs.readFileSync(__dirname+"/"+file,"utf8"),ctx);
const grade=vm.runInContext("StudyEngine.grade",ctx), F=ctx.PhysicsFinals;
assert.equal(ctx.bank.length,606);
assert.equal(new Set(ctx.bank.map(p=>p.dup)).size,574);
assert.equal(F.pick("PF").length,31);
for(const k in ctx.PhysicsIndex.sources)if(k!=="PF")assert.equal(F.pick(k).length,25);
for(let i=0;i<50;i++){
 const set=F.pick("mixed");
 assert.equal(set.length,40);
 assert.equal(new Set(set.map(p=>p.dup)).size,40);
 assert.equal(new Set(set.map(p=>p.n)).size,17);
}
if(process.argv[2])F.ingest(fs.readFileSync(process.argv[2],"utf8"));
for(const p of ctx.bank){
 assert.equal(grade(p,"").status,"invalid");
 for(const letter of p.options)assert.equal(grade(p,letter.toLowerCase()).status,letter===p.answer[0]?"correct":"incorrect");
 if(process.argv[2]){
   assert.ok(F.visual(p).length>35 && p.hint && p.solution.includes(p.q.explain));
   p.options.forEach((_,i)=>assert.ok(F.option(p,i)));
   assert.ok(p.g.qids.includes(p.id));
 }
}
console.log("Physics exam bank passed");
