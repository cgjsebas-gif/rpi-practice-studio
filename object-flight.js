// Object-specific scenery. PlanetFlight owns timing, reversal and cleanup.
window.ObjectFlight=(()=>{
  const tau=Math.PI*2;
  const colors={
    blackhole:"#ffad49",binary:"#68cdff",quasar:"#eb86ff",pulsar:"#64fff1",
    sun:"#ffda69",nebula:"#ff89cd",red:"#ff693c",rift:"#baff72",
    comet:"#6ceaff",star:"#ffce5c",asteroid:"#ffab77"
  };
  function describe(kind,body){
    const color=kind==="moon"?OrbitCompanions.moonColor(body.index):
      kind==="station"?["#71eaff","#f7aaff","#9bffcf","#ffe08c","#b8caff"][body.index%5]:
      kind==="pulsar"?"#d595ff":colors[body.type||kind];
    return {...body,kind,color,seed:body.seed??OrbitCore.hash(body.name)};
  }
  function scene({g,W,H,surface,world,color,rand,sky,stars,ramp,mix,kind}){
    const span=Math.min(W,H), type=world.type;
    const dust=Array.from({length:112},()=>[rand(),rand(),rand()]);
    const dot=(x,y,c,n=1,h=n)=>{
      g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(n)),Math.max(1,Math.round(h)));
    };
    function ring(rx,ry,c,angle=0){
      g.strokeStyle=c;g.beginPath();g.ellipse(0,0,rx,ry,angle,0,tau);g.stroke();
    }
    function glow(radius,c){
      const glow=g.createRadialGradient(0,0,0,0,0,radius);
      glow.addColorStop(0,c+"b0");glow.addColorStop(.42,c+"44");glow.addColorStop(1,c+"00");
      g.fillStyle=glow;g.fillRect(-radius,-radius,radius*2,radius*2);
    }
    // A faceted, cratered nucleus shared by the ice and stone flybys.
    const rock=document.createElement("canvas");
    if(kind==="asteroid"||kind==="comet"){
      const ice=kind==="comet";
      rock.width=rock.height=64;
      const ctx=rock.getContext("2d");
      const palette=ice?["#163775","#1467ac","#379ede","#83faff","#f5ffff"]:
        ["#322038","#563346","#945a50","#d69262","#ffda9a"];
      const pits=Array.from({length:15},()=>[rand()*42-21,rand()*36-18,rand()*5+2]);
      for(let y=-30;y<=30;y++)for(let x=-30;x<=30;x++){
        const a=Math.atan2(y,x),d=Math.hypot(x,y*1.14)/(26+2*Math.cos(5*a)+2*Math.sin(8*a));
        if(d>1)continue;
        let light=2.8-(x+y)/17-d*d+Math.sin(x*.35+y*.26)*.28+rand()*.48;
        for(const [u,v,r] of pits){
          const q=((x-u)**2+(y-v)**2)/(r*r);
          if(q<1)light+=q>.62?(y<v?1:-1):y<v?-1.7:-.7;
        }
        ctx.fillStyle=palette[Math.max(0,Math.min(4,Math.floor(light)))];
        ctx.fillRect(x+32,y+32,1,1);
      }
    }
    function fragments(t,r,icy){
      for(const [u,v,z] of dust){
        const a=tau*u+t*(z-.5), d=r*(1.25+v*3+t*z);
        const x=Math.cos(a)*d,y=Math.sin(a)*d*.79;
        if(Math.hypot(x,y)<r)continue;
        const n=1+Math.floor(z**5*r*.14);
        dot(x,y,icy?"#477995":"#71464d",n,n*.82);
        dot(x,y,icy?"#adffff":color,n*.72,1);
      }
    }
    function companion(t,r){
      if(kind==="moon"){
        ring(r*2.2,r*.58,color+"65",-.29);
        for(const [u,v,z] of dust){
          const a=u*tau+t*(.6+z),d=r*(1.45+v);
          dot(Math.cos(a)*d,(Math.sin(a)*.27-Math.cos(a)*.3)*d,color+"a8",z*2);
        }
      }else{
        // Approach lamps and docking reticle move in opposite directions.
        const reach=r*(1.6-.53*t);
        for(const side of [-1,1])for(const top of [-1,1]){
          const x=side*reach,y=top*reach*.69;
          dot(x-(side>0?11:0),y,color,12,2);
          dot(x,y-(top>0?11:0),color,2,12);
          for(let k=0;k<7;k++){
            const f=(k/7+t*1.4)%1;
            dot(x*(1+f),y*(1+f),color+"85",1+3*f);
          }
        }
      }
      g.save();
      g.rotate(kind==="station"?-.52*(1-ramp(.05,.61,t)):-.15);
      const k=r/(kind==="moon"?28:43);
      g.scale(k,k);OrbitCompanions.portrait(g,world,t*3);g.restore();
    }
    function lecture(t,r){
      if(kind==="comet"||kind==="asteroid"){
        if(kind==="comet"){
          // Narrow ion tail and a second, curved dust plume.
          for(const [u,v,z] of dust){
            const d=(u+t*1.6)%1, spread=(v-.5)*(1+d);
            dot(-r*d*6,r*(spread+d*1.9+d*d*z),z>.45?"#4acbff88":"#a0faff99",r*(1-d)*.72,r*.11);
            dot(-r*d*6,r*(.38*spread+d*1.6),"#e5ffffbb",r*.54,2);
          }
          glow(2*r,color);
        }else fragments(t,r,false);
        g.rotate(t*(kind==="comet" ? .56:2.45));
        g.drawImage(rock,-r*1.18,-r*1.18,r*2.36,r*2.36);
        return;
      }
      const pulse=kind==="pulsar";
      g.rotate(pulse?t*3.4-.65:.13*Math.sin(t*6));
      glow(2.4*r,color);
      if(pulse){
        for(const side of [-1,1]){
          g.save();g.scale(side,1);
          for(let j=1;j<5;j++){
            g.save();g.translate(j*r*.36,0);ring(j*r*.36,j*r*.5,j%2?color:"#63ffff");g.restore();
          }
          g.restore();
        }
      }
      for(let i=0;i<(pulse?2:8);i++){
        g.rotate(tau/(pulse?2:8));
        const length=pulse?Math.max(W,H):r*(i%2 ? .77:1.58);
        const thick=r*(pulse ? .13:i%2 ? .19:.36);
        for(let j=0;j<42;j++){
          const n=thick*(1-j/42)**2;
          dot(length*j/42,-n,color,length/42+1,n*2);
          dot(length*j/42,-n*.48,"#fffbe0",length/42+1,n*.96);
        }
      }
      const core=r*(pulse ? .36:.52)*(1+.07*Math.sin(13*t));
      for(let y=-Math.floor(core);y<=core;y++){
        const x=Math.sqrt(core*core-y*y);
        dot(-x,y,"#fffde9",x*2,1);
      }
    }
    function center(t,r){
      // Each star system keeps its live core, surrounded by its own field.
      const turn=t*tau;
      g.save();
      switch(type){
        case "blackhole":
          for(let n=1;n<=5;n++)ring(r*(.97+n*.18),r*(.16+n*.035),"#ffa2387a",-.12);
          break;
        case "binary":
          for(const side of [-1,1]){
            g.save();g.rotate(t*.6);g.translate(side*r*.6,0);
            glow(r*1.12,side>0?"#ff702e":"#24bfff");g.restore();
          }
          break;
        case "sun":
          g.rotate(turn*.18);
          for(let i=0;i<40;i++){g.rotate(tau/40);dot(r*1.05,0,i%5?"#52e0fa":"#fff78d",i%5?4:10,2)}
          break;
        case "nebula":
          for(let j=0;j<5;j++){
            const d=(j*.2+t*.65)%1;
            ring(r*(.8+d),r*(.7+d),j%2?"#63fdfb73":"#ff71cd7a",turn*.11+j);
          }
          break;
        case "pulsar":
          for(let j=0;j<4;j++){
            const wave=(j*.25+t*1.3)%1;
            g.globalAlpha=.75*(1-wave);
            ring(r*(.38+wave*1.5),r*(.38+wave*1.5),color);
          }
          break;
        case "quasar":
          g.rotate(-.62);
          for(const side of [-1,1])for(let j=1;j<40;j++){
            dot(-j*.25,side*r*j*.067,"#30daff66",j*.52,r*.084);
            dot(-1,side*r*j*.067,"#adffff",2,r*.08);
          }
          break;
        case "red":
          for(const [u,v,z] of dust){
            const a=u*tau,d=r*(.6+((v+t)%1)*1.4);
            dot(Math.cos(a)*d,Math.sin(a)*d,z>.5?"#ff9238":"#ed4631",1+z*2);
          }
          break;
        case "rift":
          g.rotate(-turn*.22);
          for(let i=0;i<22;i++){
            g.rotate(tau/22);
            for(let n=0;n<40;n++){
              const d=n*.045;
              dot((.69+d)*r,r*.38*d*d,i%2?"#bafa6c88":"#bf84fc99",2);
            }
          }
      }
      g.restore();
      // Keep detail in the event horizon and collector trusses without
      // exposing the square black corners of the original star sheets.
      const shade=g.createRadialGradient(0,0,0,0,0,r);
      shade.addColorStop(0,"#020414");
      shade.addColorStop(type==="blackhole" ? .39:.22,"#030619f5");
      shade.addColorStop(1,"#03061900");
      g.fillStyle=shade;g.fillRect(-r,-r,2*r,2*r);
      g.globalCompositeOperation="lighten";
      g.drawImage(surface,-r,-r,r*2,r*2);
    }
    return (t,now,sx,sy,startRadius)=>{
      const lift=1-(1-Math.min(1,t/.46))**3, approach=ramp(.34,1,t);
      const drift=Math.sin(Math.PI*lift);
      const x=mix(sx,W*.5,lift)+(kind==="comet"?-.16:kind==="moon" ? .12:0)*span*drift;
      const y=mix(sy,H*.43,lift)+(kind==="station" ? .11:kind==="comet" ? .16:0)*span*drift;
      const radius={moon:.227,station:.32,center:.34,comet:.137,asteroid:.218,star:.159,pulsar:.182}[kind];
      const r=mix(startRadius,span*radius,lift)*(1+.55*approach);
      g.save();g.globalAlpha=ramp(0,.13,t);g.drawImage(sky,0,0);
      for(const [a,b,z] of stars){
        const d=1+t*z*.75;
        dot(W/2+(a-W/2)*d,H*.43+(b-H*.43)*d,z>.9?color:"#7487b9",z>.94?2:1);
      }
      g.globalAlpha=1;g.translate(Math.round(x),Math.round(y));
      g.globalAlpha=kind==="center" ? .36:.82;
      glow(r*1.65,color);
      g.globalAlpha=1;
      if(kind==="center")center(t,r);
      else if(kind==="moon"||kind==="station")companion(t,r);
      else lecture(t,r);
      g.restore();
    };
  }
  return {describe,scene};
})();
