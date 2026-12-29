// Local, nonmusical survey effects. Build each sound once at a modest sample
// rate. The reverse trip has its own envelope and reads the scene in reverse.
window.SurveyAudio=(()=>{
  const cache=new Map(),rate=24000,tau=Math.PI*2;
  // Atmospheric resonance, wind brightness, foreground detail.
  const worlds={
    ice:[210,.44,"glass"], lava:[66,.51,"embers"], forest:[148,.31,"drops"],
    cloud:[127,.69,"wind"], brass:[105,.24,"metal"], desert:[94,.49,"grit"],
    ocean:[87,.37,"surf"], rift:[72,.27,"flux"], mycelia:[174,.21,"spores"],
    aurelia:[135,.32,"hive"], kuro:[112,.39,"leaves"], vitro:[96,.64,"bubbles"],
    ferrum:[78,.33,"metal"], rosa:[194,.38,"drops"], zephyr:[158,.76,"wind"],
    vectra:[123,.18,"digital"]
  };
  const moons=[405,148,547,283,195,337];
  const cores={
    blackhole:[58,1.03],binary:[133,1.52],quasar:[177,2.12],pulsar:[118,2.7],
    sun:[108,1.98],nebula:[221,1.012],red:[71,1.46],rift:[91,2.28]
  };
  function smooth(x){
    x=Math.max(0,Math.min(1,x));
    return x*x*(3-2*x);
  }
  function buffer(ctx,kind,world,out,seconds){
    const variant=kind==="course"?world.name:kind==="planet"?world.src.slice(6,-4):kind==="center"?world.type:
      kind==="moon"?world.index:kind==="station"?world.index%5:0;
    const key=[kind,variant,out,seconds].join("/");
    if(cache.has(key))return cache.get(key);
    const clip=ctx.createBuffer(1,Math.round(seconds*rate),rate);
    const data=clip.getChannelData(0);
    const [base,air,detail]=worlds[variant]||worlds.ice;
    const [core,ratio]=cores[variant]||cores.sun;
    const sin=Math.sin;
    let a=0,b=0,c=0,lo=0,hi=0;
    // Continuous phase even for the fast pitch bends. Dropping the envelope
    // at both ends leaves no discontinuity when a flight ends naturally.
    for(let i=0;i<data.length;i++){
      const u=i/data.length,t=out?1-u:u,s=i/rate;
      const near=smooth((t-.14)/.74),pass=sin(Math.PI*t)**2;
      const gate=smooth(u/.055)*smooth((1-u)/.16);
      const raw=Math.random()*2-1;
      hi+=(raw-hi)*(.13+.55*pass);
      lo+=(hi-lo)*.035;
      const wind=hi-lo;
      const wave=f=>sin(a+=tau*f/rate);
      const overtone=f=>sin(b+=tau*f/rate);
      const glint=f=>sin(c+=tau*f/rate);
      const pulse=(cycles,offset=0)=>Math.max(0,sin(tau*(t*cycles+offset)))**8;
      let v=0;
      switch(kind){
        case "course":{
          // Follow the planet centering, atmospheric dive and horizon flash.
          const lock=smooth(t/.28),dive=smooth((t-.28)/.32);
          const flare=smooth((t-.45)/.14)*(1-smooth((t-.59)/.15));
          const land=smooth((t-.54)/.12);
          switch(variant){
            case "Calculus I":{ // Ice rings refracting into a high, airy glissando
              const f=235+106*lock+382*dive-276*land;
              v=.029*wave(f)*(.7+.3*pass)+.014*overtone(2.01*f)*lock
                +.012*glint(3*f)*flare+.044*wind*(.35*pass+flare);
              break;
            }
            case "Physics I":{ // Thruster ignition, Doppler drop and volcanic rumble
              const engine=102+96*lock-132*smooth((t-.39)/.25);
              v=.046*wave(engine+4*sin(81*s))+.017*overtone(engine*1.51)
                +.19*lo*pass+.053*wind*(flare+.35*land*pulse(18));
              break;
            }
            case "Organic Chemistry I":{ // Rounded bubbles breaking through leafy static
              const ripple=4*t+3*t*t;
              const pop=Math.max(0,sin(tau*ripple));
              v=.024*wave(153+86*dive+17*sin(9*s))
                +.042*pop**4*overtone(375+295*pop+184*dive)
                +.043*wind*(.3*pass+flare+.32*land*pulse(12));
              break;
            }
            case "Calculus II":{ // Accelerating sine ripples with a trailing second wave
              const phase=tau*(2*t+6*t*t);
              const f=180+245*dive-93*land;
              v=.032*wave(f+64*sin(phase))+.019*overtone(1.5*f+83*sin(phase-1.4))*lock
                +.016*glint(2*f+128*sin(phase-2.8))*pass+.029*wind*flare;
              break;
            }
            case "Organic Chemistry II":{ // Twin crystal resonances meet at a bond snap
              const f=443+157*lock+165*dive;
              const strike=Math.exp(-Math.abs(t-.59)*110);
              v=.021*wave(f)+.02*overtone(f+5+120*(1-dive))*lock
                +.019*glint(2.63*f)*(.22*pass+flare+.52*land)
                +wind*(.085*strike+.017*pass);
              break;
            }
          }
          break;
        }
        case "planet":{
          // The wind peaks just before the surface fills the frame.
          const body=wave(base*(1.65-.89*near+.12*pass));
          v=.027*body*(.38+.62*pass)+wind*air*(.038+.095*pass);
          if(detail==="glass"||detail==="drops"||detail==="spores"||detail==="bubbles"){
            const p=pulse(detail==="bubbles"?13:detail==="spores"?8:4.5);
            v+=.019*p*overtone(base*3.4+(detail==="glass"?260:160*p));
          }else if(detail==="metal"||detail==="digital"){
            v+=.018*pulse(7)*overtone(base*(3+Math.floor(near*5)));
          }else if(detail==="flux"||detail==="hive"){
            v+=.018*overtone(base*(2+sin(tau*s*3)*.14)+80*pass);
          }else if(detail==="surf"||detail==="wind"){
            v+=.026*lo*(1+sin(13*t))+.012*overtone(base*(2.5-near));
          }else{
            v+=.041*wind*pulse(detail==="embers"?19:detail==="grit"?12:6);
            if(detail==="embers")v+=.025*lo;
          }
          break;
        }
        case "moon":{
          const f=moons[variant]||305;
          const ring=wave(f*(.93+.19*near))+.45*overtone(f*2.36+14*near);
          v=.022*ring*(.3+.7*pulse(1.7,.06))+.018*wind*pass+.013*glint(f*.49);
          break;
        }
        case "station":{
          // Servo spin followed by short radio packets on approach.
          const scan=pulse(9,.07)*smooth((t-.46)/.19);
          v=.013*wave(90+270*pass)+.023*wind*pass+
            .026*scan*overtone(695+variant*67+Math.floor(t*9)%2*230);
          break;
        }
        case "comet":
          v=.091*wind*pass+.023*wave(1060-885*smooth((t-.25)/.49))*pass+
            .012*overtone(1560-870*t)*pulse(10);
          break;
        case "asteroid":{
          const grit=pulse(5)+.6*pulse(11,.32);
          v=.036*wave(69+23*near+12*grit)*(.4+.6*pass)+.12*lo*grit+.033*wind*grit;
          break;
        }
        case "star":
          v=(.019*wave(530+396*near)+.011*overtone(872+630*near))*(.45+.55*pass)
            +.014*glint(1660-270*t)*pulse(5)+.024*wind*pass;
          break;
        case "pulsar":
          v=.046*pulse(4*t+3)*wave(306+230*near)+.017*overtone(113+40*near)+.022*wind*pass;
          break;
        case "center":{
          // Each core has a different gravitational sweep or emission pattern.
          const drift=variant==="blackhole"?2.6-1.72*near:
            variant==="rift"?1.6+.62*sin(tau*t*2.5):.79+.84*near;
          const beat=variant==="pulsar"?pulse(9):variant==="binary" ? .5+.5*sin(tau*t*3):
            variant==="red"?pulse(3):pass;
          const field=wave(core*drift),halo=overtone(core*ratio*drift);
          v=.031*field+.021*halo*(.35+.65*beat)+.047*wind*beat;
          if(variant==="quasar")v+=.021*glint(380+890*pass)*pass;
          if(variant==="sun")v+=.017*glint(672-233*near)*pulse(6);
          if(variant==="nebula")v+=.011*glint(804+140*near)*pulse(3);
          break;
        }
      }
      data[i]=gate*v*(out?1-.38*u:.6+.4*u);
    }
    if(cache.size>=12)cache.delete(cache.keys().next().value);
    cache.set(key,clip);
    return clip;
  }
  return {buffer};
})();
