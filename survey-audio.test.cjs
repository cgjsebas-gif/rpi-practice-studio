// Exercise every audio profile without requiring an audio device.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const window={};
vm.runInNewContext(fs.readFileSync(__dirname+"/survey-audio.js","utf8"),{window});
const ctx={createBuffer(channels,n,rate){
  assert.equal(channels,1);
  const data=new Float32Array(n);
  return {duration:n/rate,getChannelData:()=>data};
}};
let count=0;
function check(kind,world){
  const clips=(kind==="course"?[false]:[false,true]).map(out=>{
    const seconds=out?1.85:2.1;
    const clip=window.SurveyAudio.buffer(ctx,kind,world,out,seconds);
    assert.equal(clip.duration,seconds);
    assert.equal(clip,window.SurveyAudio.buffer(ctx,kind,world,out,seconds));
    const data=clip.getChannelData(0);
    let energy=0;
    for(const x of data){
      assert(Math.abs(x)<.26);
      energy+=x*x;
    }
    assert(Math.sqrt(energy/data.length)>.003);
    assert(Math.abs(data[0])+Math.abs(data.at(-1))<.0001);
    count++;
    return data;
  });
  if(kind==="course")return clips[0];
  assert.notDeepEqual(clips[0].slice(0,5000),clips[1].slice(0,5000));
}
for(const name of "ice lava forest cloud brass desert ocean rift mycelia aurelia kuro vitro ferrum rosa zephyr vectra".split(" "))check("planet",{src:"world-"+name+".png"});
for(const type of "blackhole binary quasar pulsar sun nebula red rift".split(" "))check("center",{type});
for(let index=0;index<6;index++)check("moon",{index});
for(let index=0;index<5;index++)check("station",{index});
for(const kind of ["star","asteroid","comet","pulsar"])check(kind,{});
const launches=[];
for(const name of ["Calculus I","Physics I","Organic Chemistry I","Calculus II","Organic Chemistry II"]){
  const samples=check("course",{name});
  for(const other of launches)assert.notDeepEqual(samples,other);
  launches.push(samples);
}
console.log("PASS",count,"flight effects");
