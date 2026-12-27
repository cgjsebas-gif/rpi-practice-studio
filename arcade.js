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
  document.addEventListener("click",e=>{
    if(e.target.closest?.("button:not([disabled]):not([type=submit])"))tone(395,.035);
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
  function planet(g,cx,cy,r,i){
    const pal=palettes[i],ring=i===0||i===4;
    function band(front){
      for(let x=-r*1.52;x<r*1.52;x+=.35){
        const y=(front?1:-1)*.37*r*Math.sqrt(Math.max(0,1-(x/(r*1.52))**2))-.35*x;
        g.fillStyle=pal[front?3:1];g.fillRect(Math.round(cx+x),Math.round(cy+y),1,2);
      }
    }
    if(ring)band(false);
    for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
      const d=(x*x+y*y)/(r*r);
      if(d>1)continue;
      const cloud=Math.sin(.55*y+.14*x+2*d)+Math.sin(1.4*y+.34*x);
      const light=Math.sqrt(1-d)-.72*y/r+.22*x/r;
      const texture=i===2?Math.sin(x*.47+Math.cos(y*.5))*Math.cos(y*.41):cloud*.33;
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
    app.dataset.focus=String(["practice","builder","mistakes","summary"].includes(page));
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
  return {mount,apply,color,feedback};
})();
