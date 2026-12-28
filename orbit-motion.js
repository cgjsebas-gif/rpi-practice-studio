/* Artwork stays intact. Paint local, low-resolution effects in sheet coordinates. */
window.OrbitMotion=(()=>{
  const {sin,cos,PI,round}=Math, tau=2*PI;
  const noise=n=>{const v=sin(n*91.47+4)*23478;return v-Math.floor(v)};
  function tile(w,h=w){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    return c;
  }
  function dot(g,x,y,color,size=3,alpha=1,h=size){
    g.globalAlpha=Math.max(0,Math.min(1,alpha));
    g.fillStyle=color;g.fillRect(round(x),round(y),size,h);
    g.globalAlpha=1;
  }
  function bolt(g,x,y,X,Y,t){
    const age=t%5;
    if(age>1.1)return;
    const charge=sin(PI*age/1.1)**2;
    g.beginPath();g.moveTo(x,y);
    for(let j=1;j<=16;j++){
      const f=j/16;
      g.lineTo(x+(X-x)*f+(noise(j+x+Math.floor(t/5))-0.5)*45*sin(PI*f),y+(Y-y)*f);
    }
    for(const [width,color,a] of [[21,"#bb50ff",.15],[8,"#de83ff",.45],[3,"#fff7ff",.97]]){
      g.globalAlpha=charge*a;g.lineWidth=width;g.strokeStyle=color;g.stroke();
    }
    g.globalAlpha=1;
  }
  function cascade(g,x,y,width,height,t,lava=false){
    for(let i=0;i<52;i++){
      const u=noise(i),f=(noise(i+165)+t*(lava?.38:.76)*(1+u*.42))%1;
      const px=x+width*u+sin(i+t*3)*f*4;
      dot(g,px,y+height*f,lava?"#ffde65":"#ccffff",2+i%3,.65*sin(PI*f),6+12*noise(i+4));
      if(i<20)dot(g,px+(u-.5)*f*48,y+height-18*sin(f*PI),lava?"#ff8e31":"#b7ffff",4,.7*(1-f));
    }
  }
  // Globe center, radius and optional foreground belt (height, slope, bend, half width)
  // in the original left-hand 654 px portrait. Keep rings in the observer's frame.
  const globes={
    ice:[331,384,194,502,-.38,.00083,22],lava:[334,379,207,467,-.44,.00086,20],
    forest:[335,379,250],cloud:[335,380,244,480,-.59,.00083,32],
    brass:[331,378,224,460,-.58,.00074,19],desert:[335,379,208],
    ocean:[335,377,254],rift:[335,380,266],
    mycelia:[335,385,201,478,-.42,.00076,15],aurelia:[334,377,196,459,-.44,.00066,14],
    kuro:[335,378,255],vitro:[334,380,245,449,-.64,.00063,17],
    ferrum:[335,381,202,474,-.45,.00093,20],rosa:[333,378,202,440,-.43,.00066,10],
    zephyr:[336,414,201,354,-.13,.00138,29],vectra:[334,381,189,468,-.43,.00083,17]
  };
  function spin(source,w){
    const [cx,cy,r,belt,slope,bend,width]=globes[w.src.slice(6,-4)];
    const size=source.width,scale=size/654, X=(w.flip?654-cx:cx)*scale,Y=(cy-46)*scale,R=r*scale;
    const frame=tile(size),g=frame.getContext("2d");
    const duration=11+w.seed%17,phase=(w.seed>>>8)%360/360;
    let pixels;
    try{pixels=source.getContext("2d").getImageData(0,0,size,size)}
    catch{
      // Local file previews can disallow reading pixels. Limit the spin to the disk.
      return seconds=>{
        g.clearRect(0,0,size,size);g.drawImage(source,0,0);
        g.save();g.beginPath();g.arc(X,Y,R,0,tau);g.clip();
        g.translate(X,Y);g.rotate(tau*seconds/duration);g.drawImage(source,-X,-Y);g.restore();
        return frame;
      };
    }
    const output=new Uint32Array(pixels.data.buffer),texture=output.slice();
    const beltAt=x=>{
      const dx=(x+.5-X)/scale*(w.flip?-1:1);
      return (belt-46+slope*dx-bend*dx*dx)*scale;
    };
    // Fill hidden terrain from adjoining latitudes so the belt never spins into view.
    if(belt)for(let x=0;x<size;x++){
      const mid=beltAt(x),lo=Math.floor(mid-width*scale),hi=Math.ceil(mid+width*scale);
      if(lo<1||hi>=size)continue;
      for(let y=lo;y<hi;y++)texture[y*size+x]=output[(y<mid?lo-1:hi)*size+x];
    }
    // Precompute longitude once. Reflect the single illustrated hemisphere onto
    // the far side, compressing features as they approach the limb.
    const samples=256,rows=[];
    for(let y=0;y<size;y++){
      const span=Math.sqrt(R*R-(y+.5-Y)**2);
      if(!(span>1))continue;
      const strip=new Uint32Array(samples);
      for(let u=0;u<samples;u++)strip[u]=texture[y*size+Math.floor(X+(span-.6)*sin(tau*u/samples))];
      for(let x=0;x<size;x++){
        if(Math.abs(x+.5-X)>=span-.5||belt&&Math.abs(y+.5-beltAt(x))<width*scale)continue;
        rows.push({index:y*size+x,strip,u:round(Math.asin((x+.5-X)/span)*samples/tau)});
      }
    }
    // A fixed terminator keeps the globe rounded as its continents move.
    const shade=g.createLinearGradient(X-R,Y-R*.4,X+R,Y+R*.4);
    shade.addColorStop(.4,"#04092000");
    shade.addColorStop(1,"#04092085");
    let last=-1;
    return seconds=>{
      const offset=round(samples*(phase+seconds/duration))&255;
      if(last!==offset){
        for(const p of rows)output[p.index]=p.strip[(p.u-offset)&255];
        g.putImageData(pixels,0,0);
        g.fillStyle=shade;g.beginPath();g.arc(X,Y,R,0,tau);g.fill();
        last=offset;
      }
      return frame;
    };
  }
  function surface(g,art,t){
    g.save();
    g.globalCompositeOperation="screen";
    switch(art){
      case "mycelia":
        for(let i=0;i<72;i++){
          const f=(noise(i)+t*.094)%1;
          dot(g,noise(i+70)*660+sin(t+i)*12,690-f*610,"#baff57",3+i%4,.86*sin(PI*f)**2);
        }
        break;
      case "aurelia":
        for(let i=0;i<65;i++){
          const f=(noise(i)+t*.21)%1;
          dot(g,331+(noise(i+99)-.5)*(18+f*f*250),450+305*f,"#ffda71",4+f*18,.78*sin(f*PI),3);
        }
        break;
      case "kuro":
        g.globalCompositeOperation="source-over";
        for(let i=0;i<19;i++){
          const f=(noise(i)+t*(.074+.003*i))%1;
          dot(g,noise(i+31)*535+100-f*115+sin(i+t*1.7)*23,96+f*520,i%2?"#ffab39":"#d44e20",4+4*sin(t+i)**2,.88*sin(PI*f),4);
        }
        break;
      case "vitro":
      case "rosa":{
        const salt=art==="rosa";
        const vents=salt?[[189,408,121],[462,405,96],[553,408,222]]:[[152,573,185],[571,497,178],[114,285,137],[492,286,138]];
        for(const [x,y,h] of vents)for(let i=0;i<40;i++){
          const f=(noise(i)+t*(salt?.73:.35))%1;
          const drift=salt?0:f*64;
          if(salt)g.globalCompositeOperation="source-over";
          dot(g,x+drift+(noise(i+4)-.5)*(9+42*f*f),y-f*h*(1+.15*sin(t*2+x)),salt?"#89ffff":"#ffdf49",salt?4:7+f*12,(salt?.78:.24)*sin(PI*f),salt?9:10);
        }
        break;
      }
      case "ferrum":
        for(const [x,X,h] of [[81,222,147],[462,581,167],[45,464,221]]){
          const f=(t*.57+x*.1)%1;
          for(let i=0;i<9;i++){
            const u=f-i*.011;
            if(u>0)dot(g,x+(X-x)*u,488-h*4*u*(1-u),"#ff6258",5,(1-i/9)*.86);
          }
        }
        break;
      case "zephyr":
        cascade(g,145,329,10,94,t);
        cascade(g,539,315,18,143,t);
        cascade(g,197,583,22,114,t);
        break;
      case "vectra":
        for(let i=-2;i<=2;i++){
          const f=((t*.43+noise(i+5))%1)**2;
          dot(g,335+i*(9+f*140),443+f*310,i%2?"#ff50be":"#53faff",3+7*f,.9,4+f*24);
        }
        break;

      case "ice":
        for(let j=0;j<2;j++)for(let x=0;x<670;x+=3){
          const wave=x*.014+t*.66+j*2;
          const y=122+j*41+sin(wave)*28+sin(wave*2.2)*14-0.09*x;
          const power=.25+.17*sin(x*.033-t*1.4);
          for(let k=0;k<9;k++)dot(g,x,y-k*8,"#45ffac",3,power*(1-k/9)*(.7+.25*sin(x*.18+t)),8);
        }
        for(let i=0;i<50;i++)dot(g,(noise(i)*680+t*10)%680,(noise(50+i)*756+t*25)%756,"#ecffff",2,.62);
        break;
      case "forest":
        cascade(g,450,373,48,157,t);
        cascade(g,354,547,78,119,t);
        for(let i=0;i<54;i++){
          const x=noise(i)*660+sin(t+i)*7,y=200+(noise(i+2)*500+500-t*10%500)%500;
          dot(g,x,y,"#6affc0",4,.52+.47*sin(t*2+i));
        }
        break;
      case "lava":
        cascade(g,142,357,24,110,t,true);
        cascade(g,137,527,70,144,t,true);
        cascade(g,471,354,16,68,t,true);
        for(let i=0;i<72;i++){
          const a=(t*.43+noise(i))%1;
          dot(g,189+sin(i*53)*a*93,183-a*(90+noise(i+50)*100),"#ff9d26",4,1-a,7);
          dot(g,noise(i)*630,680+noise(i+30)*80-50*a,"#ffcb56",10,(1-a)*.55,3);
        }
        break;
      case "ocean":
        bolt(g,158,99,239,333,t);bolt(g,485,85,422,381,t+2.7);
        for(let i=0;i<185;i++){
          const y=(noise(i)*756+t*184)%756;
          dot(g,(noise(i+4)*770-y*.12+670)%670,y,"#abcfff",2,.26,9);
          if(i<60)dot(g,(noise(i)*660+t*21)%660,649+noise(i+60)*108+sin(t*3+i)*5,"#80eaff",14,.26+.23*sin(i+t*3),3);
        }
        break;
      case "rift":
        bolt(g,151,167,261,242,t);
        bolt(g,525,380,282,525,t+1.7);
        bolt(g,262,550,470,660,t+3.3);
        for(let i=0;i<36;i++)dot(g,noise(i)*660+cos(i+t)*10,noise(i+2)*740+sin(i+t)*14,i%2?"#baff62":"#ff80ff",4,.5+.5*sin(t+i));
        break;
      case "desert":
        for(let i=0;i<85;i++)dot(g,(noise(i)*680+t*(28+i%9))%680,455+noise(i*7)*131+sin(i+t)*6,"#ffcd81",13,.32,2);
        for(const [x,y] of [[174,302],[123,398],[559,411],[107,609],[605,511]]){
          const a=Math.max(0,sin(t*1.9+x))**5;
          dot(g,x-14,y,"#ffbcff",30,a,3);dot(g,x,y-18,"#ffedff",3,a,36);
        }
        break;
      case "cloud":
        for(let i=0;i<48;i++){
          const x=(noise(i)*800+t*(6+i%6))%800-80;
          const y=302+noise(i+5)*420;
          for(let k=0;k<6;k++){
            const width=14+k*10;
            dot(g,x-width/2,y+k*4,"#f2c1ff",width,(.16+.09*sin(t+i))*(1-k/6),4);
          }
        }
        for(const [x,y] of [[485,148],[143,329],[429,452],[477,291],[524,381]]){
          dot(g,x,y,"#ffbb72",6,.5+.5*sin(t*3+x));
        }
        for(let i=0;i<10;i++){
          const x=(noise(i)*680+t*60)%680;
          dot(g,x,247-x*.29-x*x*.00018+i%3*8,"#98ffff",8,.66,3);
        }
        break;
      case "brass":
        for(const [x,y,r] of [[414,412,59],[472,303,51],[241,573,48]]){
          for(let i=0;i<8;i++){
            const a=i*PI/4+t*(r===51?-.36:.36);
            dot(g,x+r*cos(a),y+r*sin(a),"#ffb04b",5,.72);
          }
        }
        for(let i=0;i<24;i++){
          const a=(i/24+t*.17)%1;
          dot(g,65+590*a,652-Math.max(0,Math.min(48,(a-.32)*350)),"#ffe18d",8,.65,3);
          dot(g,83+sin(t+i)*8,177-a*94,"#ffdfaf",12,.16*(1-a),9);
        }
        break;
    }
    g.restore();
  }
  // Coordinates normalized to a 256-square center portrait.
  function stellar(g,type,t){
    g.save();g.globalCompositeOperation="screen";
    const orbit=(a,r,h,c,s=2,alpha=.9)=>dot(g,r*cos(a),h*sin(a),c,s,alpha);
    switch(type){
      case "blackhole":
        for(let j=0;j<3;j++)for(let k=0;k<20;k++){
          const a=t*1.8+j*tau/3-k*.026;
          if(sin(a)>0||Math.abs(cos(a))>.7)orbit(a,88,14,"#ffcc55",3,1-k/20);
          orbit(a,55,55,"#ff942d",2,.8*(1-k/20));
        }
        for(let i=0;i<60;i++){
          const a=t*(.86+noise(i)*.42)+i*17;
          if(sin(a)>0||Math.abs(cos(a))>.66)orbit(a,71+noise(i)*43,14,"#ffab42",2,.67);
          orbit(i*2+t*.75,55+noise(i)*9,55+noise(i)*9,"#ffac44",1,.52);
        }
        break;
      case "binary":
        for(let i=0;i<26;i++){
          const f=(i/26+t*.45)%1;
          dot(g,110*f-55,23*sin(f*tau)+sin(i)*2,i%2?"#a3ffff":"#ffe391",2,sin(PI*f));
        }
        break;
      case "pulsar":
      case "quasar":
        g.rotate(type==="quasar"?1.015:PI/4);
        for(const sign of [-1,1]){
          const f=(t*.75)%1;
          const r=4+f*14;
          for(let i=0;i<28;i++)dot(g,sign*(38+92*f)+cos(i*tau/28)*r*.32,sin(i*tau/28)*r,"#92ffff",2,1-f);
        }
        for(let i=0;i<42;i++){
          const f=(i/42+t*.49)%1;
          dot(g,(i%2?1:-1)*(f*136+12),sin(i*13)*f*18,"#64faff",5,1-f,1);
        }
        if(type==="quasar")for(let i=0;i<55;i++)orbit(i+t*1.5,26,90,"#ff90ee",2,.68);
        break;
      case "sun":
        for(let i=0;i<8;i++){
          const a=t*.6+i*PI/4;
          orbit(a,103,103,"#7befff",4);orbit(a-.05,103,103,"#49f7ff",2);
        }
        break;
      case "nebula":
        for(let i=0;i<3;i++){
          const f=(t*.14+i/3)%1;
          for(let j=0;j<135;j++){
            const a=j*tau/135;
            const r=17+91*f+sin(8*a+t)*5;
            orbit(a,r,r,f>.57?"#ff6ace":"#69ffff",2,.45*sin(f*PI));
          }
        }
        break;
      case "red":
        for(let i=0;i<120;i++){
          const f=(noise(i)+t*.3)%1;
          const r=81+sin(PI*f)*31;
          orbit(PI/4+PI/2*(i%4)+.53*(f-.5),r,r,"#ffad1a",2,sin(PI*f)*.75);
          const q=71*Math.sqrt(noise(i));
          orbit(i+t*.05,q,q,"#ff9226",3,.32+.3*sin(t*3+i));
        }
        break;
      case "rift":
        for(let i=0;i<70;i++){
          const f=(noise(i)+t*.19)%1;
          orbit(i*4+f*4,95*(1-f),95*(1-f),i%2?"#e588ff":"#b8ff61",2,.84*sin(f*PI));
        }
        break;
    }
    g.restore();
  }
  function center(type,size,onReady){
    const img=new Image(),sheet=tile(size),out=tile(size);
    const g=out.getContext("2d"),s=sheet.getContext("2d");
    let ready=false;
    img.onload=()=>{
      s.imageSmoothingQuality="high";s.drawImage(img,0,0,size,size);
      const mask=s.createRadialGradient(size/2,size/2,size*.38,size/2,size/2,size*.51);
      mask.addColorStop(0,"black");mask.addColorStop(1,"transparent");
      s.globalCompositeOperation="destination-in";s.fillStyle=mask;s.fillRect(0,0,size,size);
      ready=true;onReady();
    };
    img.src="core-"+type+".png";
    let last=-1;
    return t=>{
      if(!ready)return out;
      const frame=Math.floor(t*16);
      if(last===frame)return out;
      last=frame;
      g.clearRect(0,0,size,size);g.save();g.translate(size/2,size/2);
      const angle={binary:t*.32,pulsar:t*.83,rift:t*.36,sun:t*.09,nebula:t*.03}[type]||0;
      g.rotate(angle);
      const scale=type==="nebula"?1+.055*sin(t*1.4):type==="red"?1+.022*sin(t*2):1;
      g.scale(scale,scale);g.imageSmoothingEnabled=false;
      g.drawImage(sheet,-size/2,-size/2);
      g.scale(size/256,size/256);
      stellar(g,type,t);
      g.restore();return out;
    };
  }
  function portraits(el){
    for(const svg of el.querySelectorAll?.(".planet-card svg")||[]){
      const src=svg.querySelector("image"),img=new Image();
      img.onload=()=>{
        if(!svg.isConnected)return;
        const canvas=tile(148),g=canvas.getContext("2d");
        canvas.className="atlas-portrait";canvas.setAttribute("aria-hidden","true");
        canvas.style.filter=svg.style.filter;
        if(src.getAttribute("transform")){g.translate(148,0);g.scale(-1,1)}
        g.imageSmoothingQuality="high";
        g.drawImage(img,0,46,654,654,0,0,148,148);
        svg.replaceWith(canvas);
      };
      img.src=src.getAttribute("href");
    }
  }
  let stop=()=>{};
  function viewer(dialog,w,type,companion){
    stop();
    const wrap=dialog.querySelector(".surface"),img=wrap.querySelector("img");
    const canvas=companion?tile(168):type?tile(240):tile(304,344);
    const g=canvas.getContext("2d");
    canvas.setAttribute("aria-hidden","true");
    if(w)canvas.style.filter="hue-rotate("+w.hue+"deg)";
    if(w?.flip)canvas.style.transform="scaleX(-1)";
    wrap.append(canvas);
    const fx=dialog.querySelector(".scene-fx");
    fx.onclick=()=>document.getElementById("fx-switch")?.click();
    let id,ended=false,paint,last=-100,elapsed=0;
    function tick(now){
      if(ended)return;
      if(!dialog.open||!canvas.isConnected){stop();return}
      const full=document.documentElement.dataset.fx==="full";
      if(full)id=requestAnimationFrame(tick);
      if(!paint||full&&(document.hidden||now-last<65))return;
      if(full)elapsed+=Math.min(90,now-last)/1000;
      last=now;paint(elapsed,full);
      if(img)img.style.opacity="0";
    }
    function refresh(){
      cancelAnimationFrame(id);
      fx.textContent="FX · "+({full:"Full",minimal:"Minimal",off:"Off"})[document.documentElement.dataset.fx];
      id=requestAnimationFrame(tick);
    }
    stop=()=>{ended=true;cancelAnimationFrame(id);window.removeEventListener("studio:theme",refresh);dialog.removeEventListener("close",stop)};
    dialog.addEventListener("close",stop);
    window.addEventListener("studio:theme",refresh);
    if(companion){
      paint=t=>window.OrbitCompanions.draw(g,companion,t);
    }else if(type){
      const render=center(type,240,()=>{
        if(ended)return;
        paint=t=>{g.clearRect(0,0,240,240);g.drawImage(render(t),0,0)};
        refresh();
      });
    }else{
      const ready=()=>{
        if(ended)return;
        const base=tile(304,344),b=base.getContext("2d");
        b.imageSmoothingQuality="high";b.drawImage(img,684,0,660,756,0,0,304,344);
        const art=w.src.slice(6,-4);
        paint=(t,full)=>{
          g.drawImage(base,0,0);
          if(!full)return;
          g.save();g.scale(304/660,344/756);g.translate(-12,0);
          surface(g,art,t);g.restore();
        };
        refresh();
      };
      if(img.complete&&img.naturalWidth)ready();else img.onload=ready;
    }
    refresh();
  }
  return {spin,center,portraits,viewer,clear:()=>stop()};
})();
