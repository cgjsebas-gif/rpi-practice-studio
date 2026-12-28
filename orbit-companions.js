// Pixel art shared by the map, the keyboard-accessible catalogue and the survey viewer.
window.OrbitCompanions = (() => {
  const types = [
    ["Rime","Ice","Blue vents whistle beneath the frozen tide. Every eclipse, glass crabs thread the new cracks with silver, stitching the ice back together before sunrise.","#142246 #25447c #398ac0 #70dafa #d9ffff"],
    ["Cinder","Basalt","A chain of copper calderas runs all the way around the equator. Ember moths spend the long night ferrying sparks from the last active crater to its sleeping neighbors.","#331632 #772339 #cc3b31 #ff8936 #ffe49b"],
    ["Opal","Crystal","The mountains here grow a finger taller with each meteor shower. Beneath them, violet geodes pick up distant radio calls and play them back as soft chords.","#211347 #503186 #9053cb #e191ff #fff1fa"],
    ["Tide","Ocean","The pale streaks on the night side are schools of lantern rays. They rise in formation over drowned observatories and trace the constellations their builders once studied.","#062d40 #0c525f #119e95 #59ebc2 #ddffe5"],
    ["Ochre","Dune","Wind pushes the dunes into great concentric circles around each impact basin. Sail beetles use the ridges as racetracks, leaving a fine gold line where their wings skim the sand.","#432239 #844638 #d47d41 #ffc765 #fff4c5"],
    ["Pearl","Metal","Iron dust floats just above the ground in the magnetic valleys. When a solar gust arrives, the dust settles into tiny towers that ring like bells until the wind dies.","#182139 #394965 #7888a7 #bdd2e7 #fffdee"]
  ];
  const names=["Aster","Kiri","Senna","Mira","Velis","Orin","Lyra","Eos","Elara","Io","Vela","Nysa","Tavi","Oriel","Fenn","Rune"];
  function moon(p,j,offset=0){
    const seed=OrbitCore.hash(p.key+"/"+j), index=(offset+j)%types.length;
    const [suffix,terrain,bio]=types[index];
    return {kind:"moon",index,seed,name:names[seed%names.length]+" "+suffix,terrain,bio};
  }
  const cache=new Map();
  function rock(g,m,t){
    const palette=types[m.index][3].split(" "), phase=m.seed%127+t*.23;
    // Project craters in longitude so they disappear around the limb.
    const craters=[];
    for(let k=0;k<34;k++){
      const a=k*2.4+phase, y=Math.sin(k*57+m.seed)*.82;
      if(Math.cos(a)>0)craters.push([Math.sin(a)*Math.sqrt(1-y*y),y,.045+(k%5)*.029,Math.cos(a)]);
    }
    for(let j=-28;j<=28;j++){
      const y=j/28, band=craters.filter(c=>Math.abs(c[1]-y)<c[2]);
      for(let i=-28;i<=28;i++){
        const x=i/28,d=x*x+y*y;
        if(d>1)continue;
        const z=Math.sqrt(1-d),u=Math.atan2(x,z)-phase;
        const ripple=Math.sin(6*u+Math.sin(y*13))+Math.cos(14*y+Math.cos(4*u))+Math.sin(u*19+y*32)*.55;
        let light=1.15+1.92*(z*.6-x*.65-y*.6)+ripple*.42;
        for(const [cx,cy,r,tilt] of band){
          const q=((x-cx)/(r*tilt))**2+((y-cy)/r)**2;
          if(q<1)light+=q>.65?(y<cy?1:-.5):y<cy?-1.6:-.65;
        }
        if(d>.94)light=x+y<0?4:1;
        g.fillStyle=palette[Math.max(0,Math.min(4,Math.floor(light)))];
        g.fillRect(i,j,1,1);
      }
    }
  }
  function station(g,i,t){
    const [dark,mid,lit]=["1c3974 287ddb 71eaff","3e2765 8954cf f7aaff","095865 17b49d 9bffcf","802d37 e4753e ffe08c","35337e 535adc b8caff"].map(v=>v.split(" ").map(x=>"#"+x))[i%5];
    function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
    const steel="#556785",white="#eff8ff",ink="#131c36", shadow="#253653";
    const pulse=(Math.sin(3*t+i)+1)/2;
    for(const side of [-1,1]){
      g.save();g.scale(side,1);
      rect(6,-2,31,5,steel);rect(6,-2,29,1,white);
      const h=9+i%3*2;
      for(let k=0;k<2;k++){
        const x=14+14*k,y=-h+(i%2?3*k:0);
        rect(x-1,y-1,14,h*2+2,ink);rect(x,y,12,h*2,steel);
        for(let a=0;a<3;a++)for(let b=0;b<4;b++){
          const v=y+1+b*(h>>1);
          rect(x+1+4*a,v,3,(h>>1)-1,dark);
          rect(x+1+4*a,v,3,2,((a+k*3+Math.floor(t*4))%7===b)?lit:mid);
        }
        rect(x,y,12,1,white);
      }
      rect(10,-5,3,10,shadow);rect(10,-4,2,6,lit);
      rect(4,11,4,4,steel);rect(5,15,2,2+4*pulse,lit);
      rect(5,15,1,2,white);
      g.restore();
    }
    rect(-9,-12,18,24,steel);rect(-10,-9,20,18,shadow);
    rect(-8,-11,16,20,"#a3b6ca");rect(-8,-11,3,19,white);
    rect(-8,6,16,3,mid);rect(-7,-8,14,12,ink);
    if(i%3===0){
      for(let a=-4;a<=4;a++){const w=Math.round(Math.sqrt(21-a*a));rect(-w,a-2,2*w+1,1,a<0?mid:dark)}
      rect(-3,-5,3,2,lit);rect(-2,-5,2,1,white);
    }else for(let a=-5;a<=4;a+=3)rect(a,-6,2,8,Math.sin(t*4+a)>0?lit:mid);
    rect(-1,-17,2,5,steel);
    const dx=Math.round(Math.sin(t*1.5+i)*4);
    for(let k=0;k<5;k++)rect(-8+k+dx,-20+k,16-2*k,1,k<2?white:steel);
    rect(dx,-24,1,6,white);rect(dx-1,-25,3,3,pulse>.55?"#ff7065":lit);
  }
  function sprite(g,m,x,y,t){
    const small=m.kind==="moon", key=small?"m"+m.index:"s"+m.index;
    if(!cache.has(key)){
      const tile=document.createElement("canvas");tile.width=90;tile.height=64;
      const c=tile.getContext("2d");c.translate(45,32);
      if(small)rock(c,{...m,seed:m.index},0);else station(c,m.index,0);
      cache.set(key,tile);
    }
    const w=small?24:48,h=small?18:34;
    x=Math.round(x);y=Math.round(y);
    g.drawImage(cache.get(key),x-w/2,y-h/2,w,h);
    if(!small&&Math.sin(t*4+m.index)>0){g.fillStyle="#ffbd86";g.fillRect(x-1,y-14,3,3)}
  }
  function cards(){
    document.querySelectorAll("[data-station]").forEach(c=>{
      const g=c.getContext("2d");g.save();g.clearRect(0,0,90,64);g.translate(45,32);station(g,+c.dataset.station,0);g.restore();
    });
  }
  function draw(g,m,t){
    const small=m.kind==="moon",color=types[m.index%types.length][3].split(" ")[3];
    g.fillStyle="#060713";g.fillRect(0,0,168,168);
    for(let n=1;n<=96;n++){
      const h=(n*12347+m.index*31)%28224;
      g.fillStyle=Math.sin(t*2+n)>.87?"#ddefff":"#455a82";
      g.fillRect(h%168,Math.floor(h/168),1,1);
    }
    g.save();g.translate(84,84+Math.round(3*Math.sin(t*1.7)));
    const halo=g.createRadialGradient(0,0,31,0,0,79);
    halo.addColorStop(0,color+"62");halo.addColorStop(1,color+"00");
    g.fillStyle=halo;g.fillRect(-80,-80,160,160);
    g.scale(2,2);
    if(small)rock(g,m,t);else station(g,m.index,t);
    g.restore();
  }
  function portrait(g,body,t){
    if(body.kind==="moon")rock(g,body,t);
    else station(g,body.index,t);
  }
  const moonColor=index=>types[index][3].split(" ")[3];
  return {moon,draw,sprite,cards,portrait,moonColor};
})();
