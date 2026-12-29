// One reversible path from an orbiting sprite to its live surface survey.
window.PlanetFlight = (() => {
  const skies = {
    ice:"#80faff", lava:"#ff7138", forest:"#57ffbf", cloud:"#eba3ff",
    brass:"#ffd37d", desert:"#ffad69", ocean:"#54cbff", rift:"#ca84ff",
    mycelia:"#fc86dd", aurelia:"#ffc349", kuro:"#ff8964", vitro:"#d6ef54",
    ferrum:"#ff7781", rosa:"#ffb6cd", zephyr:"#98e6ff", vectra:"#ff66c9"
  };
  const mix=(a,b,t)=>a+(b-a)*t;
  function ramp(a,b,t){
    const q=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return q*q*(3-2*q);
  }
  function tile(w,h=w){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    return c;
  }
  function planetScene({g,W,H,image,surface,world,color,rand,sky,stars}){
    const globe=tile(218),b=globe.getContext("2d");
    if(world.flip){b.translate(218,0);b.scale(-1,1)}
    b.filter="hue-rotate("+world.hue+"deg)";
    b.drawImage(image,0,46,654,654,0,0,218,218);
    b.filter="none";b.globalCompositeOperation="destination-in";
    const edge=b.createRadialGradient(109,109,88,109,109,110);
    edge.addColorStop(0,"black");edge.addColorStop(1,"transparent");
    b.fillStyle=edge;b.fillRect(0,0,218,218);
    const spin=OrbitMotion.spin(globe,world);
    // Layered banks of lit vapor with different depths and pixel-sized wisps.
    const clouds=Array.from({length:3},(_,layer)=>{
      const bank=tile(W,H),c=bank.getContext("2d");
      for(let n=0;n<52;n++){
        const x=rand()*W,y=(.25+rand()*.5)*H;
        const r=(.035+rand()*.09)*Math.min(W,H);
        for(let j=0;j<9;j++){
          const a=Math.round(x+(rand()-.5)*r*3), d=Math.round(y-r*rand());
          c.fillStyle=[color+"62",color+"94","#fff6ef70"][layer];
          c.fillRect(a,d,Math.ceil(r*(.4+rand())),Math.ceil(r*(.1+rand()*.42)));
          c.fillStyle="#fffaff70";c.fillRect(a,d,Math.ceil(r*.6),1);
        }
      }
      return bank;
    });
    return (t,now,sx,sy,startRadius)=>{
      const lift=1-(1-Math.min(1,t/.34))**3;
      const dive=Math.max(0,(t-.3)/.36)**2;
      const x=mix(sx,W/2,lift);
      const y=mix(sy,H*.43,lift)+dive*H*.16;
      const radius=mix(startRadius,Math.min(W,H)*.36,lift)+dive*Math.max(W,H)*.83;
      const land=ramp(.49,.65,t);
      if(t<.65){
        g.globalAlpha=ramp(0,.15,t);
        g.drawImage(sky,0,0);
        for(const [sx,sy,z] of stars){
          const k=1+z*(t*.38+dive*.9);
          const px=W/2+(sx-W/2)*k,py=H*.43+(sy-H*.43)*k;
          if ((px-x)**2+(py-y)**2 < (.81*radius)**2) continue;
          g.fillStyle=z>.88?color:"#cedaff";
          g.fillRect(Math.round(px),Math.round(py),1,1);
          if(z>.96){g.fillRect(Math.round(px)-1,Math.round(py),3,1);g.fillRect(Math.round(px),Math.round(py)-1,1,3)}
        }
        g.globalAlpha=1;
        const frame=spin(now/1000);
        const box=[Math.round(x-radius),Math.round(y-radius),Math.round(radius*2),Math.round(radius*2)];
        // Blend the outer debris belt into space.
        g.globalCompositeOperation="lighten";
        g.drawImage(frame,...box);
        g.globalCompositeOperation="source-over";

      }
      if(land>0){
        const scale=Math.max(W/surface.width,H/surface.height)*(1+.2*ramp(.57,1,t));
        g.save();g.globalAlpha=land;
        g.translate(W/2,H/2);g.scale(world.flip?-1:1,1);
        if(world.hue)g.filter="hue-rotate("+world.hue+"deg)";
        g.drawImage(surface,-surface.width*scale/2,-surface.height*scale/2,surface.width*scale,surface.height*scale);
        g.restore();
      }
      if(t>.37 && t<.78){
        const haze=ramp(.37,.57,t)*(1-ramp(.57,.78,t));
        g.fillStyle=color;g.globalAlpha=haze*.63;g.fillRect(0,0,W,H);
        for(let i=0;i<clouds.length;i++){
          const depth=(t-.57)*(i+1), k=1.3+depth*.7;
          g.globalAlpha=haze*.8;
          g.drawImage(clouds[i],W*(1-k)/2+depth*W*.22,H*(1-k)/2+depth*H*(i===1?1:-1),W*k,H*k);
        }
        g.globalAlpha=1;
      }
    };
  }
  function start(v,returning){
    const {dialog,world,locate}=v;
    const image=dialog.querySelector(".surface img");
    const surface=dialog.querySelector(".surface canvas");
    const planet=v.kind==="planet";
    if(!world || (planet && (!surface || !image?.naturalWidth)))return null;
    const color=planet ? skies[world.src.slice(6,-4)] || "#81eaff" : world.color;
    const size=Math.max(innerWidth,innerHeight);
    const ratio=Math.min(1,520/size);
    const W=Math.round(innerWidth*ratio),H=Math.round(innerHeight*ratio);
    const view=tile(W,H),g=view.getContext("2d");
    view.className="survey-flight";
    view.setAttribute("aria-hidden","true");
    g.imageSmoothingEnabled=false;
    let seed=world.seed||1;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const stars=Array.from({length:190},()=>[rand()*W,rand()*H,rand()]);
    const sky=tile(W,H),s=sky.getContext("2d");
    s.fillStyle="#040717";s.fillRect(0,0,W,H);
    const glow=s.createRadialGradient(W/2,H*.43,0,W/2,H*.43,Math.max(W,H)*.65);
    glow.addColorStop(0,color+"40");glow.addColorStop(.62,"#10102c");glow.addColorStop(1,"#040717");
    s.fillStyle=glow;s.fillRect(0,0,W,H);
    const paint=planet
      ? planetScene({g,W,H,image,surface,world,color,rand,sky,stars})
      : ObjectFlight.scene({g,W,H,surface,world,color,rand,sky,stars,ramp,mix,kind:v.kind});
    const title=document.createElement("div");
    title.className="survey-destination";
    title.setAttribute("aria-hidden","true");
    const realm=document.createElement("b");
    realm.style.color=color;realm.textContent=world.realm;
    title.append(realm,document.createTextNode(world.name));
    dialog.dataset.voyage="true";
    dialog.append(view,title);
    const origin=locate();
    function draw(t,now){
      const source=(returning?locate():origin);
      const onScreen=source && source.x>=0 && source.x<=innerWidth && source.y>=0 && source.y<=innerHeight;
      const reveal=ramp(.82,1,t);
      dialog.toggleAttribute("data-in-space",t<.82);
      view.style.opacity=String(1-reveal);
      title.style.opacity=String(ramp(.09,.22,t)*(1-ramp(.71,.84,t)));
      g.clearRect(0,0,W,H);
      paint(t,now,onScreen?source.x*ratio:W/2,onScreen?source.y*ratio:H/2,onScreen?source.width*ratio/2:10);
    }
    let progress=returning?1:0, id, last=-100, done=false, resolve, quiet;
    const finished=new Promise(r=>{resolve=r});
    function cancel(){
      if(done)return;
      done=true;cancelAnimationFrame(id);quiet?.();
      view.remove();title.remove();delete dialog.dataset.voyage;dialog.removeAttribute("data-in-space");resolve();
    }
    function run(out){
      returning=out;
      cancelAnimationFrame(id);
      const from=progress,ms=out?1850:2100;
      quiet?.();
      // Escape during descent uses only the remaining arc of the departure.
      if(!out||from>.025)quiet=window.Arcade?.flightSound?.(v.kind,out?-1:1,ms/1000,{
        world,offset:out?(1-from)*ms/1000:0
      });
      const start=performance.now();
      function tick(now){
        if(done)return;
        if(!dialog.open || !dialog.isConnected || document.hidden){cancel();return}
        const dt=(now-start)/ms;
        progress=out?Math.max(0,from-dt):Math.min(1,from+dt);
        if(progress===(out?0:1)){cancel();return}
        if(now-last>=30){draw(progress,now);last=now}
        id=requestAnimationFrame(tick);
      }
      last=-100;tick(start);
    }
    run(returning);
    return {finished,cancel,reverse:()=>run(true),get active(){return !done}};
  }
  return {start};
})();
