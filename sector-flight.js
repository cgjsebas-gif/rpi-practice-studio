// Project a star tunnel over the map. Navigation commits immediately underneath.
window.SectorFlight = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = x => Math.max(0, Math.min(1, x));
  function smooth(a, b, t) {
    const u = clamp((t-a)/(b-a));
    return u*u*(3-2*u);
  }
  let stop;
  function cancel() { stop?.(); window.Arcade?.silenceFlight?.(); }
  function start(results, from, to, source) {
    const target = results.querySelector("#orbit-canvas");
    const host = target?.parentElement || results.querySelector(".planet-grid");
    fly(host,source,target,Math.sign(to-from),'SECTOR ' + (from+1) + '  ››  ' + (to+1));
  }
  function travel(source,target,outbound) {
    fly(document.body,source,target,outbound ? 1 : -1,
      outbound ? "MISSION CONTROL  ››  ORBITARIUM" : "ORBITARIUM  ››  MISSION CONTROL");
  }
  function fly(host,source,target,sign,caption) {
    cancel();
    if (!host) return;
    const route = host === document.body;
    const panel = document.createElement("div");
    panel.className = route ? "hyperjump route-jump" : "hyperjump";
    panel.setAttribute("aria-hidden","true");
    const sky = document.createElement("canvas");
    sky.width = 600;
    sky.height = 372;
    const ctx = sky.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    const label = document.createElement("span");
    label.textContent = caption;
    panel.append(sky,label);
    if(window.Flight?.ship)panel.insertAdjacentHTML("beforeend",Flight.ship());
    host.append(panel);

    const palette = sign>0 ? ["#62eeff","#859aff","#fa85cb","#e9ffff"] :
                             ["#ffae71","#fd87cf","#80ceff","#fff7de"];
    const stars = Array.from({length:360},(_,i)=>{
      const a = i*2.39996;
      return {x:Math.cos(a), y:Math.sin(a), z:Math.random(), speed:.68+Math.random()*.65};
    });
    const glow = ctx.createRadialGradient(0,0,0,0,0,260);
    glow.addColorStop(0,"#dcffff");
    glow.addColorStop(.06,palette[0]);
    glow.addColorStop(.22,"#6253c988");
    glow.addColorStop(1,"#24116700");
    const duration = 2400;
    window.Arcade?.flightSound?.(route ? (sign>0 ? "entry" : "return") : "sector",sign,duration/1000);
    const began = performance.now();
    let frame;
    stop = () => {
      cancelAnimationFrame(frame);
      panel.remove();
      stop = null;
    };
    // Frame the sunset around the gas giant and feather its edges into space.
    const vignette = ctx.createRadialGradient(300,186,75,300,186,184);
    vignette.addColorStop(0,"#06071300");
    vignette.addColorStop(1,"#060713");
    function map(canvas, size, opacity, shift) {
      if (!canvas || opacity<=0) return;
      ctx.globalAlpha = opacity;
      if (route) {
        const skyline = canvas.tagName === "IMG";
        if (skyline && !canvas.naturalWidth) return;
        ctx.save();
        ctx.translate(300+shift,186);
        ctx.scale(size,size);
        ctx.translate(-300,-186);
        if (skyline) ctx.drawImage(canvas,315,0,156,156,114,0,372,372);
        else if (canvas.id === "orbit-canvas") ctx.drawImage(canvas,0,0,600,372);
        else ctx.drawImage(canvas,190,186-110*canvas.height/canvas.width,220,220*canvas.height/canvas.width);
        ctx.globalAlpha = 1;
        ctx.fillStyle = vignette;
        ctx.fillRect(0,0,600,372);
        ctx.restore();
        return;
      }
      const w = Math.round(600*size), h = Math.round(372*size);
      ctx.drawImage(canvas,Math.round((600-w)/2+shift),Math.round((372-h)/2),w,h);
    }
    function paint(now) {
      const t = clamp((now-began)/duration);
      if (t>=1 || !panel.isConnected || reduced.matches || document.documentElement.dataset.fx!=="full") {
        cancel();
        return;
      }
      const lift = smooth(0,.4,t), dock = smooth(.58,1,t);
      const warp = smooth(.06,.43,t)*(1-smooth(.58,.96,t));
      const bend = sign*42*Math.sin(t*2*Math.PI)*warp;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#060713";
      ctx.fillRect(0,0,600,372);
      map(source,1-lift*.94,1-smooth(.04,.34,t),-sign*lift*54);
      map(target,.07+.93*dock,smooth(.57,.93,t),sign*(1-dock)*54);
      ctx.save();
      ctx.translate(300+bend,186);
      ctx.globalAlpha = warp*.86;
      ctx.fillStyle = glow;
      ctx.fillRect(-260,-260,520,520);
      // Integrate the speed envelope so stars never run backwards on approach.
      const distance = 3*(t-Math.sin(2*Math.PI*t)/(2*Math.PI));
      ctx.rotate(sign*distance*.12);
      for (let i=0;i<stars.length;i++) {
        const s = stars[i], depth = (s.z+distance*s.speed)%1;
        const radius = 12+440*depth**3;
        const tail = radius*(1-.64*warp);
        ctx.globalAlpha = (.24+.76*depth)*smooth(0,.16,t)*(1-smooth(.77,1,t));
        ctx.strokeStyle = palette[i%4];
        ctx.lineWidth = i%11===0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(s.x*tail,s.y*tail);
        ctx.lineTo(s.x*radius,s.y*radius);
        ctx.stroke();
      }
      // Broken navigation rings accelerate past the viewer at different depths.
      for (let i=0;i<5;i++) {
        const p = (distance*.55+i/5)%1;
        ctx.globalAlpha = warp*.66*Math.sin(Math.PI*p);
        ctx.strokeStyle = palette[i%4];
        ctx.lineWidth = 1+2*p;
        ctx.beginPath();
        for(let k=0;k<12;k++){
          const a = k*Math.PI/6 + sign*p*.6;
          const r = 15+410*p**3;
          ctx.moveTo(r*Math.cos(a),r*Math.sin(a));
          ctx.arc(0,0,r,a,a+.39);
        }
        ctx.stroke();
      }
      ctx.restore();
      label.style.opacity = smooth(.08,.23,t)*(1-smooth(.69,.87,t));
      panel.style.opacity = (target?1:smooth(0,.14,t))*(1-smooth(.84,1,t));
      frame = requestAnimationFrame(paint);
    }
    paint(began);
  }
  return {start,travel,cancel};
})();
