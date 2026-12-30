// Short drills are deliberately unscored. Only the linked lab records mastery.
window.MissionTrainers=(()=>{
 const esc=StudioStem.escape;
 const models={
 measurement:["Density in SI after conversion","m/(LWH)","m/(LW)","kg/m³","Divide kilograms by volume in cubic meters. All three lengths must be converted."],
 vectors:["Net horizontal displacement, first leg A, westward length B","A cos θ − B","A sin θ + B","m","West contributes a negative x component and the angle starts at +x."],
 kinematics:["Signed displacement","v₀t + at²/2","v₀t + at²","m","Integrate v₀ + at from zero to t. The linear change contributes a triangle."],
 forces:["Vertical component of the applied pull","F sin θ","F cos θ","N","From the horizontal, the opposite component is vertical. Below the axis it is negative."],
 circular:["Inward net force magnitude","mv²/r","mv²r","N","The velocity turns at v/r radians per second. Multiply v by this rate and then by mass."],
 energy:["Initial spring energy","kx²/2","kx²","J","The force grows from zero to k times the compression, so use the triangle area."],
 momentum:["Final velocity, signed initial velocities u and w","(mu + Mw)/(m + M)","(mu − Mw)/(m + M)","m/s","The two carts form an isolated system during impact. Add momenta with w already negative."],
 rotation:["Solid disk inertia about its symmetry axis","MR²/2","MR²","kg·m²","Interior rings contribute less than the rim. Integrate r² against 2Mr dr/R²."],
 torque:["Signed torque about the pivot","−rF cos θ","rF sin θ","N·m","The lever points up. The z component is xFᵧ − yFₓ, with x zero."],
 "angular-momentum":["Signed z component of angular momentum","rmv sin θ","rmv cos θ","kg·m²/s","The position points along +x. Only the y momentum contributes to the cross product."],
 gravitation:["Orbital speed, μ = GM","√(μ/R)","√(2μ/R)","m/s","Set v²/R equal to μ/R². The larger value would give escape speed."],
 oscillations:["Signed acceleration","−kx/m","kx/m","m/s²","Spring force opposes displacement. Divide the signed force by mass."],
 waves:["Frequency of mode n","nv/(2L)","nv/L","Hz","Both ends are nodes. Fit n half-wavelengths into L, then divide speed by wavelength."],
 fluids:["Pressure drop from inlet to outlet","ρ(v₂² − v₁²)/2","ρ(v₁² − v₂²)/2","Pa","At constant elevation, the increase in kinetic energy per volume equals the decrease in pressure."],
 "Incline rescue":["Tension, uphill positive","mg(sin θ + μ cos θ)","mg(sin θ − μ cos θ)","N","Both friction and gravity pull downhill. Constant speed requires the rope to cancel both."],
 "Beam balance":["Cable tension, length L, beam weight W, load P at d","W/2 + Pd/L","W + Pd/L","N","Take moments about the hinge. The distributed weight acts at the midpoint, so TL = WL/2 + Pd."]
 };
 const series=[
 ["Σ n/2ⁿ","Ratio","Term test proves convergence","aₙ₊₁/aₙ = (n+1)/(2n)","1/2","2","Absolutely convergent","Divergent","The ratio is eventually bounded below one."],
 ["Σ (−1)ⁿ⁺¹/n","Alternating series","Geometric","Magnitudes decrease. Find their limit.","0","1","Conditionally convergent","Absolutely convergent","The signed series converges, but absolute values give the harmonic series."],
 ["Σ n/(n+1)","Term test","Alternating series","Find the term limit.","1","0","Divergent","Convergent","Terms must tend to zero for partial sums to converge."],
 ["Σ 1/n²","Ratio, then p-series","Geometric","Find the ratio limit using n²/(n+1)².","1","0","Ratio inconclusive, converges","Ratio proves divergence","A ratio limit of one decides nothing. The exponent 2 exceeds 1."],
 ["Σ ((2n+1)/(3n))ⁿ","Root","Geometric","Find the limit after taking the nth root.","2/3","3/2","Absolutely convergent","Divergent","The base depends on n. Its limit is below one."]
 ];
 const pairs=[
 ["Reduce ethyl acetate to ethanol","LiAlH₄ then water","NaBH₄ in ethanol","Acyl substitution then addition","One hydride only","The first tetrahedral intermediate expels ethoxide. A second hydride reduces the aldehyde before workup."],
 ["Add methyl to the β carbon of cyclohex-2-en-1-one, retaining the ketone","Me₂CuLi then water","MeMgBr then water","1,4 addition","1,2 addition","The softer cuprate favors conjugate attack. Workup restores the carbonyl from the enolate."],
 ["Stop oxidation of 1-butanol at butanal","Dry PCC","Aqueous Jones reagent in excess","Suppress hydrate formation","Promote hydrate formation","Water allows aldehyde hydration, enabling further oxidation to the carboxylic acid."],
 ["Favor the less substituted enolate of 2-methylcyclohexanone","LDA, −78 °C, rapid trapping","Reversible equilibration with ethoxide in ethanol","Kinetic control","Thermodynamic control","Bulky base removes the more accessible α proton before equilibration."],
 ["Convert 1-bromopropane to butanenitrile","NaCN in DMSO","KOtBu, heat","SN2","E2","Cyanide attacks primary carbon through carbon, displacing bromide and adding one carbon."]
 ];
 const formula=[
 ["Constant acceleration along x. Δx = v₀t + □ at²","1/2","0.5","Integrate velocity. The area under at is half a rectangle."],
 ["Ideal spring, origin at equilibrium. Fₓ = □ kx","-1","−","The restoring force points opposite the signed displacement."],
 ["Disk about its central perpendicular axis. I = □ MR² for uniform areal density","1/2","0.5","Average r² with the area weight 2r/R² from zero to R."],
 ["For x > 0, d ln(x)/dx = x raised to which power?","-1","−1","The reciprocal is x to the power −1."],
 ["Maclaurin coefficient of x³ in sin x (exact fraction)","-1/6","−1/6","The third derivative at zero is −1. Divide by 3 factorial."],
 ["Geometric sum from n = 0 is 1/(1−r). Enter its convergence condition using |r|.","|r|<1","abs(r)<1","The remainder tends to zero exactly when the magnitude of the ratio is less than one."]
 ];
 const titles={series:"Convergence decisions",pairs:"Reagent contrasts",formula:"Rebuild a formula"};
 function choices(box,label,right,other,why,advance){
   const card=document.createElement("section");
   card.className="mission-step";
   card.innerHTML="<strong>"+esc(label)+"</strong><div></div><p aria-live='polite'></p>";
   box.append(card);
   const answers=[right,...other],out=card.querySelector("p");
   for(let n=answers.length-1;n>0;n--){
     const j=Math.floor(Math.random()*(n+1));
     [answers[n],answers[j]]=[answers[j],answers[n]];
   }
   for(const value of answers){
     const b=document.createElement("button");b.type="button";b.textContent=value;
     b.onclick=()=>{
       if(value!==right){out.textContent="Recheck this choice. "+why;return}
       card.querySelectorAll("button").forEach(el=>el.disabled=true);
       b.classList.add("mission-win");out.textContent="Correct. "+why;
       advance();
     };
     card.querySelector("div").append(b);
   }
 }
 function physics(body,row){
   const [q,key,trap,unit,why]=models[row.title]||models[row.hub];
   const box=document.createElement("details");
   box.innerHTML="<summary>Build the symbolic model first</summary>";
   body.querySelector("#model-form").before(box);
   choices(box,"General expression · "+q,key,[trap],why,()=>choices(box,"Choose the SI unit for this expression",unit,["m","N","J","m/s"].filter(x=>x!==unit).slice(0,2),"Check dimensions before substituting.",()=>body.querySelector("#model-form input").focus()));
 }
 function open(kind,modal){
   const rows={series,pairs,formula}[kind],d=modal(titles[kind],"<article class='deck-task'></article>"),box=d.querySelector("article");
   function show(i){
     const [q,a,b,c,e,f,g,h,j]=rows[i];
     box.innerHTML="<small>Unscored · "+(i+1)+" / "+rows.length+"</small><h3 tabindex='-1'>"+esc(q)+(kind==="series"?" · n = 1 to ∞":"")+"</h3>";
     box.querySelector("h3").focus();
     const next=()=>{
       const button=document.createElement("button");
       button.textContent=i===rows.length-1?"Finish":"Next →";
       button.onclick=()=>i===rows.length-1?d.remove():show(i+1);
       box.append(button);
     };
     if(kind==="formula"){
       box.insertAdjacentHTML("beforeend","<form><label>Missing term or condition<input required autocomplete='off'></label><button>Check</button></form><p aria-live='polite'></p>");
       const input=box.querySelector("input");
       box.querySelector("form").onsubmit=event=>{
         event.preventDefault();
         const norm=x=>x.replace(/\s/g,"").replaceAll("−","-").replace(/^\./,"0.");
         const rational=v=>{
           const m=norm(v).match(/^([+-]?\d{1,6}(?:\.\d{1,6})?)(?:\/([+-]?\d{1,6}))?$/);
           return m?Number(m[1])/Number(m[2]||1):NaN;
         };
         const ok=[a,b].some(v=>norm(v)===norm(input.value))||rational(a)===rational(input.value);
         box.querySelector("p").textContent=(ok?"Correct. ":"Try again. ")+c;
         if(ok){event.target.querySelector("button").disabled=true;input.disabled=true;next()}
       };
     }else if(kind==="series"){
       choices(box,"Choose a valid strategy",a,[b],"Check the term structure.",()=>choices(box,c,e,[f],"Compare leading powers.",()=>choices(box,"Conclusion",g,[h],j,next)));
     }else choices(box,"Select conditions",a,[b],"Check the functional group and target.",()=>choices(box,"Why?",c,[e],f,next));
   }
   show(0);
 }
 function blind(body,row,launch){
   const split=s=>s.split(" → ");
   const inventory=[...new Set(LabDecks.synthesis.flatMap(x=>x.options.flatMap(split)))].sort();
   const panel=document.createElement("section");
   panel.innerHTML='<button type="button">Build from inventory</button><div hidden><small>Choose the exact reference sequence, one operation at a time. Other viable routes are outside this check.</small><label>Search reagents<input list="stock"></label><datalist id="stock">'+inventory.map(s=>'<option value="'+esc(s)+'"></option>').join("")+'</datalist><button>Add step</button><button>Undo step</button><button>Check route</button><ol></ol></div>';
   body.prepend(panel);
   const choices=document.createElement("details");
   choices.innerHTML="<summary>Show route options</summary>";
   panel.after(choices);
   choices.append(...body.querySelectorAll("[data-choice]"));
   const [toggle,add,undo,check]=panel.querySelectorAll("button"),input=panel.querySelector("input"),area=panel.querySelector("div"),out=body.querySelector("[role=status]"),steps=[];
   const clear=()=>{out.textContent="";launch.hidden=true};
   toggle.onclick=()=>{
     clear();area.hidden=!area.hidden;
     choices.hidden=!area.hidden;choices.open=area.hidden;
     body.querySelectorAll("[data-choice]").forEach(b=>b.hidden=!area.hidden);
     toggle.textContent=area.hidden?"Build from inventory":"Show choices";
     if(!area.hidden)input.focus();
   };
   const render=()=>{clear();panel.querySelector("ol").innerHTML=steps.map(s=>"<li>"+esc(s)+"</li>").join("");input.focus()};
   add.onclick=()=>{if(input.value.trim()){steps.push(input.value.trim());input.value="";render()}};
   undo.onclick=()=>{steps.pop();render()};
   input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();add.click()}};
   const norm=s=>s.normalize("NFKC").replace(/PCC, dry/i,"dry PCC").replace(/HBr, ionic/i,"HBr without peroxides").replace(/\s/g,"");
   check.onclick=()=>{
     const key=split(row.options[row.key]),miss=key.findIndex((s,i)=>norm(s)!==norm(steps[i]||""));
     launch.hidden=miss>=0||steps.length!==key.length;
     out.textContent=launch.hidden?"Check operation "+(miss<0?key.length+1:miss+1)+" against the inventory.":"Route verified. "+row.why;
   };
 }
 return {open,physics,blind,models,series,pairs,formula,titles};
})();
