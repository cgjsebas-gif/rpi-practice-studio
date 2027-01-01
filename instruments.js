(({ $,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,menu })=>{
 const {sin,cos,exp,sqrt,PI,abs}=Math;
 const range=n=>Array.from({length:n},(_,i)=>i);
 Object.assign(menu,{plot:"Calculus grapher",space:"3D geometry",physics:"Physics simulations",method:"Identify the integration method",principle:"Choose the governing principle",network:"Reaction network",groups:"Recognize functional groups",stereo:"Stereo viewer",spectra:"Spectroscopy investigations"});
 hooks.push((page,p)=>{
   if(["library","learn","reference","hub"].includes(page)){
     const course=page==="hub"?hub(state.route.id)?.course:state.filters.course;
     const keys=course?.startsWith("Calculus")?["plot","space","method"]:course==="Physics I"?["physics","fbd","principle"]:course?.startsWith("Organic")?["network","groups","stereo","spectra"]:["plot","space","method","physics","fbd","principle","network","groups","stereo","spectra"];
     const html=panel("Interactive laboratories",keys.map(k=>btn(k,menu[k])).join(""));
     if(page==="hub")add("#content",html,"afterbegin");else add("#content .flight",html)||(!$("#content .flight")&&add("#content",html,"afterbegin"));
   }
 });
 function view(name,items,controls,draw,predict=false){
   const d=dialog(name,`<select aria-label="Experiment">${items.map(x=>`<option>${e(x)}</option>`).join("")}</select><section></section><article></article>`);
   const select=$("select",d),section=$("section",d),out=$("article",d);
   function refresh(){
     const inputs=all("input[type=range]",section);
     inputs.forEach(x=>x.previousElementSibling.textContent=x.value);
     if(predict&&!$("button",section).disabled){out.textContent="Predict how the output will change before revealing the model.";return}
     out.innerHTML=draw(select.selectedIndex,...inputs.map(x=>+x.value));
   }
   select.onchange=()=>{
     const rows=typeof controls==="function"?controls(select.selectedIndex):controls;
     section.innerHTML=rows.map(([label,min,max,v,step=1])=>`<label>${e(label)} · <b></b><input type="range" min="${min}" max="${max}" value="${v}" step="${step}"></label>`).join("")+(predict?'<label>Prediction<input placeholder="What do you expect?"></label><button>Run model</button>':"");
     if(predict)$("button",section).onclick=ev=>{ev.target.disabled=true;refresh()};
     refresh();
   };
   section.oninput=refresh;select.onchange();return d;
 }
 const num=x=>Number(x.toFixed(4));
 const svg=body=>`<svg viewBox="0 0 540 308" role="img" aria-label="Interactive model" style="background:#081226;border-radius:12px;width:100%" fill="#ecf3ff">${body}</svg>`;
 function plot(lines,x0,x1,y0,y1){
   const x=v=>num(36+(v-x0)*470/(x1-x0)),y=v=>num(266-(v-y0)*236/(y1-y0));
   return svg(`<defs><clipPath id="chart-clip"><rect x="36" y="30" width="470" height="236"/></clipPath></defs><g clip-path="url(#chart-clip)">${range(11).map(i=>`<path stroke="#1c3555" d="M36 ${30+i*23.6}h470M${36+i*47} 30v236"/>`).join("")}<path stroke="#91aace" d="M36 ${y(0)}h470M${x(0)} 30v236"/>${lines.map((pts,i)=>`<polyline fill="none" stroke="${["#55e9ee","#ff9c65","#dba5ff"][i]}" stroke-width="2.6" points="${pts.map(([a,b])=>x(a)+","+y(b)).join(" ")}"/>`).join("")}</g><text x="32" y="292">${num(x0)}</text><text x="505" text-anchor="end" y="292">${num(x1)}</text><text x="6" y="21">${num(y1)}</text><text x="5" y="266">${num(y0)}</text>`);
 }
 const curve=(a,b,f)=>range(301).map(i=>{const t=a+(b-a)*i/300;return [t,f(t)]});
 const graphNames=["Secant & tangent","Midpoint rectangles","Area between curves","Polar rose","Parametric ellipse","Improper integral","Taylor · sin x","Series · partial sums","Alternating error","Power series endpoints"];
 actions.plot=()=>view(menu.plot,graphNames,i=>[
   [["Contact x", -1,1,.4,.1],["Secant Δx",.01,1,.5,.01]],
   [["Rectangles",1,48,5],["Upper bound",.1,2,1,.1]],[["Upper bound",.1,1,1,.1]],
   [["Frequency",1,7,3]],[["Angle (degrees)",0,360,240]],[["Cutoff R",2,20,5]],
   [["Odd degree",1,13,5,2]],[["Terms",2,500,50]],[["Terms",2,100,10]],[["x",-1,1,.5,.05],["Terms",2,100,20]]
 ][i],(i,n,b)=>{
   const sq=x=>x*x;
   if(!i)return plot([curve(-2,2,sq),curve(-2,2,x=>n*n+2*n*(x-n)),curve(-2,2,x=>n*n+(2*n+b)*(x-n))],-2,2,-2,4)+`Cyan x² · orange tangent slope ${num(2*n)} · violet secant slope ${num(2*n+b)}.`;
   if(i===1){const h=b/n;return plot([curve(0,b,sq),range(n).flatMap(j=>[[j*h,0],[j*h,sq((j+.5)*h)],[(j+1)*h,sq((j+.5)*h)],[(j+1)*h,0]])],0,b,0,b*b*1.1)+`∫₀ᵇ x² dx · midpoint ${num(b**3*(1/3-1/(12*n*n)))} · exact b³/3 ≈ ${num(b**3/3)}`}
   if(i===2)return plot([curve(0,1,x=>x),curve(0,1,sq),range(40).flatMap(j=>{const t=j*n/39;return [[t,t],[t,t*t]]})],0,1,0,1)+"Area under x above x² from zero to b = b²/2 − b³/3 ≈ "+num(n*n/2-n**3/3);
   if(i===3||i===4)return plot([range(601).map(j=>{const t=(i===3?360:n)*PI*j/108000,r=cos(n*t);return i===3?[r*cos(t),r*sin(t)]:[2*cos(t),sin(t)]})],-2.2,2.2,-1.1,1.1)+(i===3?"r = cos(kθ)":"x = 2 cos t, y = sin t");
   if(i===5)return plot([curve(1,n,x=>1/x**2)],1,n,0,1)+"∫₁ᴿ x⁻² dx = 1 − 1/R ≈ "+num(1-1/n)+" · remainder "+num(1/n);
   if(i===6)return plot([curve(-5,5,sin),curve(-5,5,x=>{let sum=x,t=x;for(let j=3;j<=n;j+=2){t*=-x*x/j/(j-1);sum+=t}return sum})],-5,5,-2,2)+"Cyan sin x · orange Maclaurin polynomial";
   let a=0,c=0;const count=i===9?b:n;
   const pts=range(count).map(j=>{const k=j+1;a+=i===7?1/k:i===8?(-1)**j/k:n**j;c+=1/k**2;return [k,a,c]});
   return plot([pts,...(i===7?[pts.map(([k,,v])=>[k,v])]:[])],1,count,i===8?.4:0,i===7?8:i===8?1.1:Math.max(2,a))+(i===7?`Harmonic ${num(a)} · orange Σ1/k² ${num(c)}`:i===8?`Alternating harmonic · error from ln 2 ≈ ${num(abs(a-Math.LN2))} ≤ ${num(1/(n+1))}`:`Geometric sum starting at x⁰ · ${num(a)} · ${abs(n)<1?"limit "+num(1/(1-n)):"diverges at this endpoint"}`)+"<p>Finite samples illustrate behavior. Use a convergence test to prove it.</p>";
 });
 const rotate=[["Rotate",0,360,30],["Tilt",-75,75,30]];
 function project(a,b){
   const u=a*PI/180,v=b*PI/180;
   return ([x,y,z])=>[270+42*(x*cos(u)-y*sin(u)),154+42*((x*sin(u)+y*cos(u))*sin(v)-z*cos(v))];
 }
 const line=(pts,color="#64eaf4",w=2)=>`<polyline stroke="${color}" stroke-width="${w}" points="${pts.map(p=>p.map(num).join(",")).join(" ")}" fill="none"/>`;
 const label=([x,y],t)=>`<text x="${x+4}" y="${y-4}">${e(t)}</text>`;
 actions.space=()=>view(menu.space,["Vectors & projection","Paraboloid & tangent plane","Helix & tangent","Level curve & slope"],[...rotate,["Parameter t",.1,1.6,1,.1]],(i,a,b,t)=>{
   const P=project(a,b),path=(pts,c,w)=>line(pts.map(P),c,w);
   let body=[[2,0,0],[0,2,0],[0,0,2]].map((p,j)=>path([[0,0,0],p],"#7389af")+label(P(p),"xyz"[j])).join("");
   if(!i)body+=path([[0,0,0],[t,1,0]],"#ff9354",4)+path([[0,0,0],[t,0,0],[t,1,0]])+path([[0,0,0],[0,0,1]],"#f399fa",4);
   else if(i===2)body+=path(range(201).map(j=>[cos(j/15),sin(j/15),j/50-2]))+path([-1,1].map(k=>[cos(t)-k*sin(t),sin(t)+k*cos(t),.3*(t+k)-2]),"#ffae64",4);
   else{
     for(let j=-8;j<=8;j++)for(const dir of [0,1]){
       const grid=f=>range(17).map(k=>{const [x,y]=dir?[j/5,k/5-1.6]:[k/5-1.6,j/5];return [x,y,f(x,y)]});
       body+=path(grid((x,y)=>(x*x+y*y)/2),"#459abc",1);
       if(i===1&&j%2===0)body+=path(grid(x=>t*x-t*t/2),"#ffaf77",1);
     }
     body+=path(range(101).map(k=>[t*cos(k*PI/50),t*sin(k*PI/50),t*t/2]),"#ff88cc",3);
   }
   return svg(body)+["Orange v = (t,1,0). Projection onto x = (t,0,0). Pink eₓ × v = (0,0,1).","z = (x²+y²)/2 · tangent at (t,0) is z = tx − t²/2.","r(t) = (cos t, sin t, 0.3t − 2). Orange tangent r′ = (−sin t, cos t, 0.3).","Pink circle x²+y² = t². The slope along +x at (t,0) is t."][i];
 });
 const simulations=[
 ["Projectile",["Launch speed (m/s)",1,35,14],["Angle °",5,85,45],(v,a)=>{const u=a*PI/180,T=2*v*sin(u)/9.8,R=T*v*cos(u);return [curve(0,R,x=>x*Math.tan(u)-4.9*(x/(v*cos(u)))**2),"Height (m) vs distance (m) · no drag, level ground · range "+num(R)+" m"]}],
 ["Sliding incline",["Slope °",5,70,30],["Kinetic μ",0,1,.2,.05],(a,m)=>[curve(0,70,x=>9.8*(sin(x*PI/180)-m*cos(x*PI/180))),"Downhill acceleration (m/s²) vs degrees while sliding down · selected "+num(9.8*(sin(a*PI/180)-m*cos(a*PI/180)))]],
 ["Spring launcher",["k (N/m)",10,300,100],["Compression (m)",.1,1,.3,.1],(k,x)=>[curve(0,x,t=>k*t*t/2),"Energy (J) vs compression (m) · release into 1 kg gives "+num(x*sqrt(k))+" m/s without friction"]],
 ["Sticking collision",["Moving mass (kg)",1,15,3],["Incoming speed (m/s)",1,15,5],(m,v)=>[curve(0,v,u=>m*u/(m+2)),"Final vs initial speed (m/s) · 2 kg target at rest, isolated · final "+num(m*v/(m+2))]],
 ["Rotating hoop",["Mass (kg)",1,10,2],["Radius (m)",1,5,2],(m,r)=>[curve(0,r,x=>m*x*x),"Axial inertia vs radius · I = MR² = "+m*r*r+" kg·m²"]],
 ["Circular orbit",["Radius (1000 km)",7,40,10],["Mass (Earths)",1,4,1],(r,m)=>[curve(7,40,x=>sqrt(398.6*m/x)),"Speed (km/s) vs radius · point mass approximation · selected "+num(sqrt(398.6*m/r))]],
 ["Oscillator",["k (N/m)",1,40,10],["Mass (kg)",1,10,2],(k,m)=>[curve(0,10,x=>cos(x*sqrt(k/m))),"Position (m) vs time (s) · undamped, released from +1 m · T = "+num(2*PI*sqrt(m/k))+" s"]],
 ["Standing string",["Harmonic",1,8,2],["Phase °",0,360,0],(n,a)=>[curve(0,1,x=>sin(n*PI*x)*cos(a*PI/180)),"Relative displacement vs fraction of string · fixed ends · "+(n-1)+" internal nodes"]],
 ["Ideal pipe",["Inlet speed (m/s)",1,10,2],["Outlet diameter / inlet",.25,1,.5,.05],(v,r)=>[curve(.25,1,x=>v/(x*x)),"Speed (m/s) vs diameter ratio · steady incompressible flow · outlet "+num(v/r**2)]]
 ];
 actions.physics=()=>view(menu.physics,simulations.map(s=>s[0]),i=>simulations[i].slice(1,3),(i,a,b)=>{
   const [pts,text]=simulations[i][3](a,b),ys=pts.map(q=>q[1]);
   return plot([pts],pts[0][0],pts.at(-1)[0],Math.min(0,...ys),Math.max(.01,...ys))+e(text);
 },true);
 const method=[
 ["∫ x³√(x²+1) dx · remove the radical’s inner expression","Substitution","u = x²+1","x dx = du/2 and x² = u−1. Integrate (u−1)√u/2 to get u^(5/2)/5 − u^(3/2)/3 + C."],
 ["∫ x eˣ dx · reduce polynomial degree","Parts","u = x, dv = eˣ dx","du = dx, v = eˣ. Subtract ∫eˣ dx from xeˣ to get (x−1)eˣ+C."],
 ["∫ 1/(x²−1) dx · split into simple poles","Partial fractions","½/(x−1) − ½/(x+1)","Combine to recover numerator 1. Integrate to ½ ln|(x−1)/(x+1)| + C on each interval excluding ±1."],
 ["∫ √(9−x²) dx · use a circular identity","Trig substitution","x = 3 sin θ","On −π/2 ≤ θ ≤ π/2 obtain 9 cos²θ. Use the half-angle identity to get x√(9−x²)/2 + 9 arcsin(x/3)/2 + C."]
 ];
 const principle=[
 ["Two carts stick. Find shared velocity from initial velocities.","Linear momentum","Negligible external impulse","Add signed momenta, then divide by combined mass. Kinetic energy decreases for nonzero relative speed."],
 ["A frictionless skier drops h from rest. Find speed.","Mechanical energy","Only gravity does work","The normal does no work. Set mgh = mv²/2 and take the positive root."],
 ["A skater pulls in their arms. Relate spin rates.","Angular momentum","Negligible external torque about the spin axis","Set I₁ω₁ = I₂ω₂. Rotational kinetic energy can change through internal work."],
 ["A block slides right while pulled right on a level rough floor. Find acceleration.","Newton’s second law","Use net horizontal force in an inertial frame","Subtract kinetic friction from the horizontal pull, then divide by mass."],
 ["A train brakes uniformly. Find distance from speeds and acceleration.","Constant-acceleration kinematics","Acceleration is constant and nonzero","Eliminate time to get Δx = (v²−v₀²)/(2a)."]
 ];
 function quiz(k,rows){
   const d=dialog(menu[k],"<article></article>"),out=$("article",d);
   function run(i,n){
     const row=rows[i];
     out.innerHTML=`<h3>${e(row[0])}</h3><p>${n===1?"Choose the requested method":"Choose its setup or assumption"}</p>${shuffle(rows.map(r=>r[n])).map(x=>`<button>${e(x)}</button>`).join("")}<output></output>`;
     all("button",out).forEach(b=>b.onclick=()=>{
       if(b.textContent!==row[n]){$("output",out).textContent="Recheck the stated goal and assumptions.";return}
       if(n===1)return run(i,2);
       out.innerHTML=`<h3>${e(row[0])}</h3><p>${e(row.slice(1).join(" · "))}</p><button>${i===rows.length-1?"Finish":"Next"}</button>`;
       $("button",out).onclick=()=>i===rows.length-1?d.close():run(i+1,1);
     });
   }run(0,1);
 }
 actions.method=()=>quiz("method",method);actions.principle=()=>quiz("principle",principle);
 const edges=[
 ["Terminal alkene","Primary alcohol","BH₃·THF then H₂O₂/OH⁻ · syn hydroboration, anti-Markovnikov alcohol. Avoid acid hydration for this target."],
 ["Primary alcohol","Aldehyde","Dry PCC · oxidation via chromate ester. Aqueous strong oxidation may overshoot."],
 ["Aldehyde","Primary alcohol","NaBH₄ then aqueous workup · nucleophilic hydride addition, then protonation."],
 ["Aldehyde","Acid","Jones oxidation · hydrate oxidation. Dry PCC is unsuitable for this step."],
 ["Acid","Ester","Excess methanol, catalytic acid, remove water · reversible Fischer esterification."],
 ["Ester","Acid","Aqueous hydroxide, heat, then acidify · acyl substitution gives carboxylate before workup."],
 ["Acid","Acyl chloride","SOCl₂ · activate the hydroxyl leaving group. Exclude water."],
 ["Acyl chloride","Amide","Excess ammonia · addition, chloride elimination and deprotonation. Allow base for HCl."],
 ["Terminal alkene","Epoxide","Peracid · concerted stereospecific oxygen transfer. Relative alkene geometry is retained."],
 ["Epoxide","Vicinal diol","Aqueous acid · protonation then backside attack with anti opening. Attack favors the more substituted carbon in typical unsymmetrical cases."]
 ];
 actions.network=()=>{
   const nodes=[...new Set(edges.flatMap(r=>r.slice(0,2)))],d=dialog(menu.network,'<label><input type="checkbox"> Reverse · find precursors</label><section></section><article></article>');
   let pick=nodes[0];
   const show=()=>{
     const dir=+$("input",d).checked;
     $("section",d).innerHTML=nodes.map(x=>`<button aria-pressed="${x===pick}">✦ ${e(x)}</button>`).join("");
     all("section button",d).forEach((b,i)=>b.onclick=()=>{pick=nodes[i];show()});
     $("article",d).innerHTML=edges.filter(r=>r[dir]===pick).map(([a,b,t])=>`<h3>${a} → ${b}</h3><p>${t}</p>${btn("related","Practice related questions",b.split(" ").at(-1))}`).join("")||"No routes in this direction. Reverse to explore.";
   };$("input",d).onchange=show;show();
 };
 actions.related=(_,v)=>{const ids=bank.filter(p=>p.subject.startsWith("Organic")&&(p.prompt+" "+p.title).toLowerCase().includes(v.toLowerCase())).map(p=>p.id);if(ids.length)start(shuffle(ids).slice(0,5),"Reaction network");else dialog("Practice","No exact topic matches.")};
 const groups=[
 ["Select the electrophilic carbonyl carbon",["CH₃","C(=O)","O","CH₃"],1,"Oxygen polarizes the C=O bond toward itself."],
 ["Select the α carbon bearing acidic H",["CH₃","CH₂","C(=O)","OH"],1,"The α carbon is directly bonded to the carbonyl carbon."],
 ["Select the β carbon relative to the aldehyde",["CH₃","CH=","CH","CHO"],1,"Count two carbon positions away from CHO. This is the conjugate attack site."],
 ["Select the stereocenter",["CH₃","CH(Br)","CH₂","CH₃"],1,"H, Br, methyl and ethyl are four distinct substituents."],
 ["Select the amine nitrogen",["H₂N","CH₂","C(=O)","NH₂"],0,"The other nitrogen belongs to an amide and shares its lone pair with the carbonyl."]
 ];
 actions.groups=()=>{
   const d=dialog(menu.groups,"<article></article>"),box=$("article",d);
   function show(i){
     const [q,parts,k,why]=groups[i];
     box.innerHTML=`<h3>${q}</h3>${parts.map((x,j)=>`<button aria-label="Position ${j+1} ${x}">${x}</button>`).join("")}<output></output>`;
     all("button",box).forEach((b,j)=>b.onclick=()=>{
       if(j!==k){$("output",box).textContent="Try another position.";return}
       $("output",box).innerHTML=e(why)+"<button>Next</button>";$("output button",box).onclick=()=>i===groups.length-1?d.close():show(i+1);
     });
   }show(0);
 };
 const polar=(angle,r)=>[270+r*cos(angle*PI/180),155+r*sin(angle*PI/180)];
 actions.stereo=()=>view(menu.stereo,["Butane · Newman","Methylcyclohexane · chair flip","2-butanol · Fischer and wedge","2-butene · E/Z"],[...rotate,["Dihedral °",0,360,60,5],["Flip / mirror",0,1,0]],(i,a,b,t,f)=>{
   const P=project(a,b),bond=(u,v,c)=>line([P(u),P(v)],c,5);
   if(i===0){
     const sides=[0,1].map(k=>range(3).map(j=>{const ang=-90+j*120+t*k;return line([polar(ang,k*27),polar(ang,k?116:84)],k?"#ffb558":"#65edee",4)+label(polar(ang,k?119:86),j?"H":"Me")}).join("")).join("");
     const m=k=>[1.4*cos((t*k-90)*PI/180),1.4*sin((t*k-90)*PI/180),k?1.4:-1.4];
     return svg('<circle cx="270" cy="155" r="27" fill="none" stroke="white"/>'+sides)+svg(bond([0,0,-.5],[0,0,.5])+[0,1].map(k=>bond([0,0,k?0.5:-0.5],m(k),k?"#ffb558":"#65edee")+label(P(m(k)),"Me")).join(""))+"Look down C2–C3. Cyan front, gold rear. Anti at 180°, gauche at 60° or 300°. Rotation controls move the lower model.";
   }
   if(i===1){
     const ring=range(7).map(k=>[1.65*cos(k*PI/3),1.65*sin(k*PI/3),.32*(-1)**(k+f)]);
     const end=f?[3,0,.18]:[1.65,0,1.9];
     return svg(line(ring.map(P),"#83efe0",5)+bond(ring[0],end,"#ffb854")+label(P(end),"Me"))+"Predict before flipping · methyl stays up and is "+(f?"equatorial":"axial")+".";
   }
   if(i===2){
     const names=["CH₃","Et",f?"H":"OH",f?"OH":"H"],coords=[[0,1,-1],[0,-1,-1],[-1,0,1],[1,0,1]];
     const pos=[[270,60],[270,250],[165,155],[375,155]];
     return svg(line([pos[0],pos[1]])+line([pos[2],pos[3]])+pos.map((v,j)=>label(v,names[j])).join(""))+svg(coords.map((v,j)=>{const u=P(v);return (j>1?`<polygon fill="#ffb558" points="270,154 ${u[0]-5},${u[1]-5} ${u[0]+5},${u[1]+5}"/>`:`<path stroke="#69d8fa" stroke-dasharray="4 5" stroke-width="3" d="M270 154L${u.join(" ")}"/>`)+label(u,names[j])}).join(""))+"Fischer · horizontal toward you. OH > Et > Me > H. Invert the trace because H faces forward. "+(f?"S":"R")+" · gold marks Fischer front bonds in the rotated model.";
   }
   return svg(line([[200,150],[340,150]])+line([[200,157],[340,157]])+[[135,80],[135,230],[405,80],[405,230]].map((v,j)=>line([[j<2?200:340,154],v])+label(v,[0,f?2:3].includes(j)?"Me":"H")).join(""))+(f?"Z · methyls on the same side":"E · methyls on opposite sides");
 });
 const spectra=[
 ["C₄H₈O₂ · M⁺ 88 · IR 1740 cm⁻¹ · ¹³C 14, 21, 60, 171 ppm",[[1.25,3,"t"],[2.05,3,"s"],[4.12,2,"q"]],"CC(=O)OCC","An ester carbonyl and OCH₂ quartet pair with the terminal triplet. The isolated acetyl methyl gives the singlet."],
 ["C₃H₆O · M⁺ 58 · IR 1715 cm⁻¹ · ¹³C 30, 206 ppm",[[2.15,6,"s"]],"CC(=O)C","One carbonyl and two equivalent methyls account for the six-proton singlet and two carbon environments."],
 ["C₄H₈O · M⁺ 72 · IR 1715 cm⁻¹ · ¹³C 8, 29, 36, 209 ppm",[[1.05,3,"t"],[2.12,3,"s"],[2.45,2,"q"]],"CCC(=O)C","The carbonyl has a methyl singlet on one side and an ethyl quartet and triplet on the other."]
 ];
 Flight.spectra=spectra;
 actions.spectra=async()=>{
   const d=dialog(menu.spectra,"<article>Preparing editor…</article>"),box=$("article",d);
   try{if(!window.OCL){await Lab.load("openchemlib");await Lab.load("molecule-resources")}}catch{box.textContent="Editor unavailable. Check connection and retry.";return}
   function show(i){
     const [formula,peaks,smiles,why]=spectra[i],p={kind:"molecule",products:[{label:"Proposed structure",smiles}]},draft={answer:""};
     box.innerHTML=`<p>Simulated data · ${formula}</p>${svg(peaks.map(([ppm,n,s])=>({s:[1],t:[1,2,1],q:[1,3,3,1]})[s].map((height,j)=>line([[490-100*ppm+4*j,260],[490-100*ppm+4*j,260-60*height]])).join("")+label([482-100*ppm,284],ppm+"")).join(""))}<p>¹H (ppm) · ${peaks.map(([ppm,n,s])=>ppm+" ("+s+", "+n+"H)").join(", ")}</p><label><input type="checkbox"> One degree of unsaturation accounted for</label><label><input type="checkbox"> Proton count and environments match</label><button>Draw & check</button><output></output><button>Next case</button>`;
     const [draw,next]=all("button",box);
     draw.onclick=()=>MoleculeStudio.open(p,draft,0,(_,value)=>{draft.answer=value;const mark=MoleculeStudio.grade(p,value);$("output",box).innerHTML=MoleculeStudio.savedAnswer(value)+e(mark.status==="correct"?why:mark.message)});
     next.onclick=()=>i===2?d.close():show(i+1);
   }show(0);
 };
})(Flight);

(({actions,menu,dialog,$,all})=>{
 menu.fbd="Free-body studio";
 actions.fbd=()=>{
  const d=dialog(menu.fbd,`<article><label>Ramp <select><option value="30">30° incline</option><option value="0">Level floor</option></select></label>
   <p>A crate slides right along a rough ramp. A taut rope pulls parallel to the ramp toward the right. Draw all external forces on the crate. Lengths are schematic.</p>
   <label>Force <select><option>Weight</option><option>Normal</option><option>Kinetic friction</option><option>Tension</option><option>Net force</option></select></label>
   <p>Drag from the center or tap an endpoint. You can also enter degrees counterclockwise from horizontal right.</p>
   <svg viewBox="-150 -125 300 250" style="display:block;width:100%;max-width:360px;margin:auto;touch-action:none;cursor:crosshair" aria-label="Force directions"></svg>
   <form><label>Degrees <input type="number" step="any" required min="0" max="360" value="0"></label><button>Add or replace</button></form>
   <button>Remove selected</button> <button>Check diagram</button>
   <p aria-live="polite"></p><output aria-live="polite"></output></article>`);
  const box=$("article",d),[ramp,force]=all("select",box),chart=$("svg",box),angle=$("input",box),msg=$("output",box),vectors=new Map();
  const names=Array.from(force.options,o=>o.text),symbols=["W","N","f","T","Σ"];
  function paint(){
   msg.textContent="";
   chart.innerHTML=`<g stroke="currentColor" stroke-dasharray="3 5" opacity=".45"><path d="M-130 0H130M0 -115V115"/></g>
   <g transform="rotate(-${ramp.value})" stroke="currentColor"><path d="M-130 14H130"/><rect x="-15" y="-13" width="30" height="26" fill="currentColor" opacity=".25"/></g>`+
   [...vectors].map(([k,a])=>`<g transform="rotate(${-a})" fill="currentColor"><path d="M0 -1.5H73V-6L88 0 73 6V1.5H0Z"/><text x="102" y="5" text-anchor="middle" transform="rotate(${a} 102 0)">${symbols[k]}</text></g>`).join("");
   $("p[aria-live]",box).textContent=[...vectors].map(([k,a])=>names[k]+" "+a+"°").join(" · ");
  }
  ramp.onchange=()=>{vectors.clear();paint()};
  $("form",box).onsubmit=ev=>{ev.preventDefault();vectors.set(force.selectedIndex,+angle.value%360);paint()};
  function point(ev){
   const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(chart.getScreenCTM().inverse());
   if(Math.hypot(p.x,p.y)<10)return;
   angle.value=(360+Math.round(Math.atan2(-p.y,p.x)*180/Math.PI))%360;
   $("form",box).requestSubmit();
  }
  chart.onpointerdown=ev=>chart.setPointerCapture(ev.pointerId);
  chart.onpointermove=ev=>{if(chart.hasPointerCapture(ev.pointerId))point(ev)};
  chart.onpointerup=point;
  const [,remove,check]=all("button",box);
  remove.onclick=()=>{vectors.delete(force.selectedIndex);paint()};
  check.onclick=()=>{
   const a=+ramp.value,issues=[];
   if(vectors.has(4))issues.push("Net force is the sum, not another interaction.");
   [270,90+a,180+a,a].forEach((v,i)=>{
    if(!vectors.has(i))issues.push("Missing "+names[i]+".");
    else if(Math.abs((vectors.get(i)-v+540)%360-180)>6)issues.push("Check "+names[i]+" — "+["vertically down","perpendicular away from the ramp","against sliding","along the rope"][i]+".");
   });
   msg.textContent=issues.join(" ")||"Correct within 6°. Along the ramp, T − f − mg sin("+a+"°) = ma. Perpendicular to it, N = mg cos("+a+"°).";
  };
  paint();
 };
})(Flight);

