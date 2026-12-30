// All art is local. Draw each pixel landscape once, then reuse the bitmap.
window.Arcade=(()=>{
  const root=document.documentElement;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const names=["Calculus I","Physics I","Organic Chemistry I","Calculus II","Organic Chemistry II"];
  const colors=["#69dafe","#ffb560","#66e5b0","#ff8ab2","#c6acff"];
  const captions={learn:"Planetary codex",hub:"Star archive",library:"Sector select",mistakes:"Asteroid repair bay",
    bookmarks:"Ship’s log",reference:"Data pad",progress:"Telemetry",coverage:"Star charts",builder:"Session planner",summary:"Flight report"};
  const palettes=[
    ["#0d2462","#1846b7","#168fef","#60daff","#c9fcff"],
    ["#501137","#ab183e","#f54b30","#ffab37","#fff288"],
    ["#0a3448","#086867","#16b69a","#71ed98","#edffad"],
    ["#47164c","#9e2066","#ed427c","#ff9183","#ffefb5"],
    ["#29164b","#5342b5","#8174f7","#d3a8ff","#ffeeff"]
  ];
  let prefs,ctx,previousGoal,bitmap;
  const color=name=>colors[names.indexOf(name)]||"#69e1d1";
  const effective=()=>prefs.fx==="off"?"off":motion.matches?"minimal":prefs.fx;
  function apply(s){
    prefs=s;
    root.dataset.fx=effective();
    root.dataset.sound=s.audio?"on":"off";
    const fx=document.getElementById("studio-fx");
    if(fx)fx.value=s.fx;
    const status=document.getElementById("fx-switch");
    if(status)status.textContent="FX · "+({full:"Full",minimal:"Minimal",off:"Off"})[effective()];
  }
  motion.addEventListener("change",()=>{if(prefs){apply(prefs);window.dispatchEvent(new Event("studio:theme"))}});
  function tone(hz,length=.045){
    if(!prefs?.audio || !window.AudioContext)return;
    try{
      ctx??=new AudioContext();
      if(ctx.state==="suspended")ctx.resume().catch(()=>{});
      const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
      osc.type="triangle";osc.frequency.value=hz;
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(.05,now+.006);
      gain.gain.linearRampToValueAtTime(0,now+length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);osc.stop(now+length);
    }catch{/* Audio is optional. */}
  }
  // A short, locally synthesized engine pass. Cache the mono samples and
  // pan at playback so reversing a jump never regenerates the same sound.
  const passes=new Map();
  let activePass;
  function flightBuffer(kind,seconds){
    const key=kind+seconds;
    if(passes.has(key))return passes.get(key);
    const rate=24000,buffer=ctx.createBuffer(1,Math.round(rate*seconds),rate);
    const samples=buffer.getChannelData(0),tau=2*Math.PI;
    const entry=kind==="entry",back=kind==="return",sector=kind==="sector";
    const ramp=(x,a,b)=>{
      const u=Math.max(0,Math.min(1,(x-a)/(b-a)));
      return u*u*(3-2*u);
    };
    let low=0,high=0,engine=0,whine=0,arrival=0;
    for(let i=0;i<samples.length;i++){
      const t=i/samples.length;
      // The streaks reach full speed at 43% and recede from 58%.
      const warp=ramp(t,.06,.43)*(1-ramp(t,.58,.96));
      // A sector pass sweeps past the listener at the tunnel midpoint.
      const pitch=sector?1-ramp(t,.34,.65):back?1-t:t;
      const rush=Math.random()*2-1;
      high+=(rush-high)*(.06+.58*warp);
      low+=(high-low)*.045;
      engine+=tau/rate*((entry?58:94)+48*pitch+(entry?72:110)*warp);
      whine+=tau/rate*(185+365*pitch+warp*(entry?175:390));
      arrival+=tau/rate*((back?460:entry?710:590)-230*ramp(t,.76,.98));
      const thrust=Math.sin(engine)+.28*Math.sin(2*engine);
      const air=(high-low)*(sector ? .026+.076*warp**4 : .032+.038*warp);
      const lock=ramp(t,.765,.795)*(1-ramp(t,.795,.985));
      samples[i]=ramp(t,0,.11)*(1-ramp(t,.78,1))*(
        (entry ? .031 : .019)*thrust*(1-.65*warp)+air+
        (sector ? .019 : .010)*Math.sin(whine)*warp)+.017*lock*Math.sin(arrival);
    }
    passes.set(key,buffer);
    return buffer;
  }
  function silenceFlight(){
    activePass?.();
    activePass=null;
  }
  function flightSound(kind,direction,seconds,survey){
    silenceFlight();
    if(!prefs?.audio||effective()!=="full"||document.hidden||!window.AudioContext)return;
    try{
      ctx??=new AudioContext();
      if(ctx.state==="suspended")ctx.resume().catch(()=>{});
      const source=ctx.createBufferSource(),volume=ctx.createGain();
      const offset=survey?.offset||0;
      if(survey&&!window.SurveyAudio)return;
      source.buffer=survey?SurveyAudio.buffer(ctx,kind,survey.world,direction<0,seconds):flightBuffer(kind,seconds);
      const now=ctx.currentTime;
      if(offset){
        volume.gain.setValueAtTime(0,now);
        volume.gain.linearRampToValueAtTime(1,now+.015);
      }
      source.connect(volume);
      if(kind==="sector"&&ctx.createStereoPanner){
        const pan=ctx.createStereoPanner();
        pan.pan.setValueAtTime(-.72*direction,now);
        pan.pan.linearRampToValueAtTime(.72*direction,now+seconds*.74);
        pan.pan.linearRampToValueAtTime(0,now+seconds);
        volume.connect(pan).connect(ctx.destination);
      }else volume.connect(ctx.destination);
      const stop=()=>{
        const at=ctx.currentTime;
        const level=volume.gain.value;
        volume.gain.cancelScheduledValues(at);
        volume.gain.setValueAtTime(level,at);
        volume.gain.linearRampToValueAtTime(0,at+.025);
        source.stop(at+.03);
      };
      source.onended=()=>{
        source.disconnect();
        volume.disconnect();
        if(activePass===stop)activePass=null;
      };
      source.start(now,offset);
      activePass=stop;
      return ()=>{if(activePass===stop)silenceFlight()};
    }catch{/* Sound must never interrupt navigation. */}
  }
  document.addEventListener("click",e=>{
    const button=e.target.closest?.("button:not([disabled]):not([type=submit])");
    if(!button||!prefs?.audio)return;
    const action=button.getAttribute("onclick");
    const page=document.getElementById("app")?.dataset.route;
    const survey=button.matches("#orbit-dialog[data-flight] .dialog-top button,.station-card")||
      /^(?:Orbitarium\.(?:open|openMoon|inspectCenter|lecture)|SkillStudio\.openSatellite)\(/.test(action||"");
    const flight=button.matches(".course-card")||survey||(action==="go('orbitarium')"&&page!=="orbitarium")||
      (action==="go('home')"&&page==="orbitarium")||
      action?.startsWith("Orbitarium.page(");
    if(!flight){tone(395,.035);return;}
    // Unlock the context during the user gesture, before hash navigation.
    if(effective()==="full"&&window.AudioContext){
      try{
        ctx??=new AudioContext();
        if(ctx.state==="suspended")ctx.resume().catch(()=>{});
      }catch{/* Audio is optional. */}
    }
  },true);
  window.addEventListener("study:rewards",()=>{
    const streak=window.StudyConsistency?.snapshot?.();
    if(!streak)return;
    if(streak.currentStreak>previousGoal)tone(1100,.16);
    previousGoal=streak.currentStreak;
  });
  function feedback(status){
    if(status==="correct")tone(820,.12);
    if(status==="incorrect")tone(245,.08);
  }
  function planet(g,cx,cy,r,i,scale=1){
    const pal=palettes[i],ring=i===0||i===4;
    function band(front){
      for(let x=-r*1.52;x<r*1.52;x+=.35){
        const y=(front?1:-1)*.37*r*Math.sqrt(Math.max(0,1-(x/(r*1.52))**2))-.35*x;
        g.fillStyle=pal[front?3:1];g.fillRect(Math.round(cx+x),Math.round(cy+y),1,2);
        if(scale<1){
          g.fillStyle=pal[front?2:0];g.fillRect(Math.round(cx+x),Math.round(cy+y)+2,1,3);
          g.fillStyle=pal[front?4:2];g.fillRect(Math.round(cx+x),Math.round(cy+y)-3,1,1);
        }
      }
    }
    if(ring)band(false);
    for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
      const d=(x*x+y*y)/(r*r);
      if(d>1)continue;
      const cloud=Math.sin((.55*y+.14*x)*scale+2*d)+Math.sin((1.4*y+.34*x)*scale);
      const light=Math.sqrt(1-d)-.72*y/r+.22*x/r;
      const texture=i===2?Math.sin(x*.47*scale+Math.cos(y*.5*scale))*Math.cos(y*.41*scale):cloud*.33;
      let n=Math.max(0,Math.min(4,Math.floor(.7+light*2.3+texture+Math.sin(x*751+y*391)*.29)));
      if(d>.9&&y<0)n=4;
      g.fillStyle=pal[n];g.fillRect(cx+x,cy+y,1,1);
    }
    if(ring)band(true);
  }
  function icon(i){
    const canvas=document.createElement("canvas");canvas.width=64;canvas.height=48;
    canvas.setAttribute("aria-hidden","true");canvas.className="sector-planet";
    planet(canvas.getContext("2d"),32,24,19,i);
    return canvas;
  }
  // Low-resolution art layers for the trip from a course card to its archive.
  // Paint only on demand. CSS moves the layers independently during descent.
  function courseScene(host,name) {
    const i=names.indexOf(name);
    if(i<0)return;
    const pal=palettes[i], accent=colors[i];
    const w=Math.max(120,Math.min(560,Math.round(224*innerWidth/innerHeight)));
    const h=224, mid=w/2, horizon=132;
    let seed=293+i*191;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    function paint(cls,width=w,height=h) {
      const c=document.createElement("canvas");
      c.width=width;c.height=height;c.className=cls;
      host.append(c);
      return c.getContext("2d");
    }
    function sky(g,count,limit) {
      for(let n=0;n<count;n++){
        const x=Math.floor(random()*w), y=Math.floor(random()*limit);
        g.fillStyle=[accent,"#fdf5dc","#7789cd","#515784"][n%4];
        g.fillRect(x,y,1,1);
        if(n%32===0){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}
      }
    }
    const space=paint("arrival-space");
    const halo=space.createRadialGradient(mid,94,0,mid,94,Math.max(115,w*.47));
    halo.addColorStop(0,pal[1]);halo.addColorStop(.53,pal[0]+"70");halo.addColorStop(1,"#060a1a");
    space.fillStyle=halo;space.fillRect(0,0,w,h);
    sky(space,w,224);
    const globe=paint("arrival-globe",256,192);
    // Use the same light, cloud bands and ring angle as the small emblem.
    planet(globe,128,96,76,i,.25);
    const terrain=paint("arrival-land");
    const dawn=terrain.createLinearGradient(0,0,0,h);
    const sunlight=["#9cfaff","#ffdb77","#c3ff98","#ffad8b","#f7bbff"][i];
    ["#080e28",pal[0],pal[2],sunlight,pal[1],"#080e28"].forEach((color,j)=>
      dawn.addColorStop([0,.24,.5,.59,.65,1][j],color));
    terrain.fillStyle=dawn;terrain.fillRect(0,0,w,h);
    sky(terrain,Math.floor(w*.5),86);
    // Striped dawn, wind bands, and broken light across the basin.
    for(let y=-27;y<=27;y++){
      if(y>0 && y%5===0)continue;
      const dx=Math.floor(Math.sqrt(729-y*y));
      terrain.fillStyle=y<-8?"#fff8dd":sunlight;
      terrain.fillRect(Math.floor(mid)-dx,106+y,2*dx,1);
    }
    for(let n=0;n<w;n++){
      terrain.fillStyle=n%2?pal[3]+"55":pal[0]+"44";
      terrain.fillRect(Math.floor(random()*w),Math.floor(52+random()*74),Math.ceil(random()*36),1);
    }
    for(let n=0;n<w*3;n++){
      const dy=Math.floor(random()*92),x=Math.floor(random()*w);
      terrain.fillStyle=Math.abs(x-mid)<(5+dy*.46)*random()?sunlight:pal[n%4]+"99";
      terrain.fillRect(x,horizon+dy,Math.ceil(random()*(2+dy*.13)),1);
    }
    // Receding cliffs frame the landing corridor. Each course has its own skyline.
    for(let depth=0;depth<3;depth++){
      const g=depth===2?paint("arrival-rim"):terrain;
      const base=[133,150,183][depth], phase=seed%31;
      const rock=[pal[1],pal[0],"#070d24"][depth];
      const edge=[pal[3],pal[2],pal[1]][depth];
      for(let x=0;x<w;x++){
        const side=Math.abs(x-mid)/mid;
        const shore=side-(.09+depth*.15);
        if(shore<=0)continue;
        const wave=Math.sin(x*.073+phase)+.46*Math.sin(.23*x)+.2*Math.sin(x*.51);
        let ridge=(22+depth*7+wave*11)*side;
        if(i===0) ridge+=22*Math.abs(Math.sin(x*.15))*side;
        if(i===1) ridge=Math.round(ridge/10)*10+8;
        if(i===2) ridge+=Math.abs(Math.cos(x*.39))*11;
        if(i===3) ridge+=14*Math.sin(x*.058+phase);
        if(i===4) ridge+=Math.abs(Math.sin(Math.floor(x/6)*19))*27;
        const taper=Math.min(1,shore*4);
        const y=base-Math.floor((ridge+random()*2)*taper)+(depth===2?Math.floor((h-base)*(1-taper)):0);
        const foot=base+Math.floor(taper*(4+3*Math.sin(x*.16)+2*random()));
        g.fillStyle=rock;g.fillRect(x,y,1,depth===2?h:foot-y+1);
        g.fillStyle=edge;g.fillRect(x,y,1,1+Math.floor(random()*4));
        if(random()<.21){
          g.fillStyle=accent;g.fillRect(x,y,1,1);
          if(i===4)g.fillRect(x,y+7,1,2);
        }
      }
    }
  }
  function scene(){
    if(bitmap)return bitmap.cloneNode();
    const c=document.createElement("canvas");c.width=540;c.height=156;
    const g=c.getContext("2d");
    const gradient=g.createLinearGradient(0,0,0,156);
    ["#080b23","#241443","#852467","#ee227d","#fd8083","#fff07e","#193d56","#0a1129"].forEach((v,i)=>gradient.addColorStop([0,.31,.49,.585,.64,.705,.75,1][i],v));
    g.fillStyle=gradient;g.fillRect(0,0,540,156);
    let seed=860;
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let j=0;j<700;j++){
      const x=Math.floor(rnd()*540),y=Math.floor(rnd()*108);
      g.fillStyle=["#ffd680","#fff1ce","#67ece1","#ff86bb","#756cab"][j%5];
      g.fillRect(x,y,1,1);
      if(j%54===0){g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5)}
    }
    for(let j=0;j<140;j++){
      g.fillStyle=j%2?"#ffce7644":"#36083f44";
      g.fillRect(Math.floor(rnd()*540),Math.floor(57+rnd()*52),Math.ceil(65*rnd()),1);
    }
    planet(g,477,28,13,0);planet(g,316,45,8,4);
    // A backlit gas giant with broken bands, distant ridges and reflected sky.
    for(let y=-62;y<=20;y++){
      const w=Math.floor(Math.sqrt(62*62-y*y));
      for(let x=-w;x<=w;x++){
        const depth=y+62-.24*x+.005*x*x+3*rnd()+2*Math.sin(.3*y+.06*x);
        g.fillStyle=depth<5?"#fff7ba":depth<14?"#ffbf57":depth<21?"#ff8353":depth<29?"#d44462":depth<36?"#79285f":depth<43?"#341944":"#100e2a";
        if(y<0&&Math.abs(x)===w)g.fillStyle="#ffcf73";
        g.fillRect(400+x,94+y,1,1);
      }
    }
    for(let k=0;k<3;k++)for(let x=0;x<540;x++){
      const h=Math.floor(4+(Math.abs(x-392)/150)**1.65*(48+10*Math.sin(.12*x+k)+11*Math.cos(.06*x-k)+5*rnd())-k*5);
      g.fillStyle=["#633666","#292459","#0c102e"][k];g.fillRect(x,111-h,1,h+4);
      g.fillStyle=["#ffac64","#de648b","#44c5d5"][k];g.fillRect(x,111-h,1,1);
    }
    g.fillStyle="#0d132f";g.fillRect(0,114,540,42);
    for(let j=0;j<940;j++){
      const y=rnd(),x=390+(rnd()-.5)*(150+240*y);
      g.fillStyle=Math.abs(x-390)<18+40*y?["#ffb766","#fd8083","#ed3268","#ffdb74"][j%4]:["#498099","#1e345d","#30c0b7","#432357"][j%4];
      g.globalAlpha=.89-.66*y;g.fillRect(Math.floor(x),114+Math.floor(42*y),Math.ceil(22*rnd()),1);
    }
    const img=document.createElement("img");img.src=c.toDataURL();img.alt="";img.className="skyline";bitmap=img;
    return img;
  }
  function mount(state,page,p,courses,persist){
    const app=document.getElementById("app");
    if(!app?.querySelector)return;
    const $=s=>app.querySelector(s),all=s=>[...app.querySelectorAll(s)];
    const brand=$(".logo");
    if(brand){
      const mark=icon(0);
      mark.className="brand-planet";
      brand.replaceChildren(mark);
    }
    apply(state);
    previousGoal??=window.StudyConsistency?.snapshot?.().currentStreak;
    app.dataset.route=page;
    app.dataset.focus=String(["practice","summary"].includes(page));
    const subject=page==="practice"?p?.subject:page==="hub"?hubs.find(h=>h.id===state.route.id)?.course:state.filters.course;
    app.style.setProperty("--course",color(subject));
    const select=$("#theme");
    if(!select)return;
    select.insertAdjacentHTML("afterend",'<div class="fx-settings"><label>Motion / FX<select id="studio-fx"><option value="full">Standard</option><option value="minimal">Minimal</option><option value="off">Off</option></select></label><label><input type="checkbox" id="studio-audio"> Sound FX</label></div>');
    const fx=$("#studio-fx"),audio=$("#studio-audio");
    audio.checked=state.audio;fx.value=state.fx;
    const save=()=>{apply(state);persist();window.dispatchEvent(new Event("studio:theme"))};
    audio.onchange=()=>{state.audio=audio.checked;save();tone(610)};
    fx.onchange=()=>{state.fx=fx.value;save()};
    $(".topbar .search").insertAdjacentHTML("beforebegin",'<button id="fx-switch" type="button" title="Cycle effects: Full, Minimal, Off. Reduced motion follows your device."></button>');
    $("#fx-switch").onclick=()=>{state.fx=effective()==="full"?"minimal":effective()==="minimal"?"off":"full";save()};
    apply(state);
    if(page==="reference"||page==="bookmarks"||page==="hub"){
      all(".equation").forEach(el=>{
        const copy=document.createElement("button");copy.type="button";copy.textContent="Copy formula";
        copy.onclick=async()=>{try{await navigator.clipboard.writeText(el.dataset.formula||el.textContent);copy.textContent="Copied"}catch{const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);copy.textContent="Selected · copy manually"}};
        el.after(copy);
      });
    }
    if(state.theme!=="arcade")return;
    const label=$(".page-head .eyebrow");
    if(label&&captions[page])label.textContent=captions[page];
    if(page==="home"){
      $(".hero").prepend(scene());
      $(".hero-art").remove();
      $(".hero .eyebrow").textContent="Mission control";
      $(".page-head").hidden=true;
      $(".hero h2").outerHTML='<h1>'+$(".hero h2").textContent+'</h1>';
      $(".page-head h1").removeAttribute("id");
      $(".hero h1").id="main-heading";$(".hero h1").tabIndex=-1;
      all(".course-card").forEach((card,i)=>{
        card.style.setProperty("--course",color(courses[i]));
        card.querySelector(".course-icon").replaceChildren(icon(i%5));
        card.querySelectorAll("p").forEach(p=>{if(!p.textContent)p.textContent=["MATH 1010","PHYS 1100","CHEM 2250"][i]||""});
      });
    }
    if(page==="mistakes"){
      const ids=new Set(bank.filter(x=>subject==="All"||x.subject===subject).map(x=>x.id));
      const due=StudyEngine.reviewDue(state.attempts,[...ids]);
      const tried=new Set(state.attempts.filter(a=>ids.has(a.id)).map(a=>a.id));
      $(".page-head").insertAdjacentHTML("beforeend",'<label class="repair">'+due.length+' due for review <progress aria-label="Attempted questions clear of review" max="'+Math.max(1,tried.size)+'" value="'+Math.max(0,tried.size-due.length)+'"></progress></label>');
    }
    if(page==="library"||page==="learn"||page==="hub"){
      const i=names.indexOf(subject);
      if(i>=0&&$(".page-head"))$(".page-head").prepend(icon(i));
    }
  }
  return {tone,mount,apply,color,feedback,courseScene,flightSound,silenceFlight};
})();
