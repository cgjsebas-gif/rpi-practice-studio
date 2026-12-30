// Offline MathML for a bounded subset of authored TeX. Unknown syntax stays readable.
window.StudioStem=(()=>{
  const escape=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
  const symbols={omega:"ω",alpha:"α",beta:"β",Delta:"Δ",mu:"μ",lambda:"λ",tau:"τ",phi:"ϕ",varphi:"φ",sigma:"σ",
    circ:"°",Rightarrow:"⇒",perp:"⊥",approx:"≈",propto:"∝",neq:"≠",ell:"ℓ",dots:"…",ldots:"…",mp:"∓",parallel:"∥",imath:"ı",div:"÷",
    int:"∫",sum:"∑",infty:"∞",pi:"π",theta:"θ",to:"→",le:"≤",ge:"≥",cdot:"·",pm:"±",times:"×",ne:"≠",lvert:"|",rvert:"|",lVert:"‖",rVert:"‖",partial:"∂"};
  function formula(src){
    try{
      src=src.replace(/(?<![a-zA-Z\\])(arctan|arcsin|arccos|sin|cos|tan|cot|csc|sec|ln|log|exp)(?![a-zA-Z])/g,"\\$1");
      if(src.length>800)throw Error();
      // In TeX the shorthand \tfrac12 has two single-digit arguments.
      const ts=src.replace(/\\(?:left|right|big)\b/g,"")
        .replace(/\\[td]?frac\s*(\d)\s*(\d)/g,"\\frac{$1}{$2}")
        .match(/\\text\{[^{}]*\}|\\ |\\[A-Za-z]+|\\,|\d+(?:\.\d+)?|[^\s]/gu)||[];
      let i=0;
      function atom(){
        const t=ts[i++];
        if(!t||t==="}"||t==="^"||t==="_")throw Error();
        if(t==="{"){
          const content=sequence();
          if(ts[i++]!=="}")throw Error();
          return "<mrow>"+content+"</mrow>";
        }
        if(t==="\\vec")return "<mover accent='true'>"+atom()+"<mo>→</mo></mover>";
        if(/^\\text\{/.test(t))return "<mtext>"+escape(t.slice(6,-1))+"</mtext>";
        if(t==="\\mathrm")return '<mstyle mathvariant="normal">'+atom()+'</mstyle>';
        if(t==="\\hat"||t==="\\bar")return "<mover accent='true'>"+atom()+"<mo>"+(t==="\\hat"?"^":"¯")+"</mo></mover>";
        if(t==="\\underbrace")return "<munder>"+atom()+"<mo>⏟</mo></munder>";
        if(t==="\\ "||t==="\\quad"||t==="\\qquad")return '<mspace width="'+(t==="\\ "?".3":t==="\\quad"?"1":"2")+'em"/>';
        if(/^\\[td]?frac$/.test(t))return "<mfrac>"+atom()+atom()+"</mfrac>";
        if(t==="\\sqrt")return "<msqrt>"+atom()+"</msqrt>";
        if(t==="\\,")return '<mspace width=".2em"/>';
        if(t.startsWith("\\")){
          const k=t.slice(1);
          if(Object.hasOwn(symbols,k))return "<mo>"+symbols[k]+"</mo>";
          if(/^(ln|arcsin|arccos|sin|cos|tan|sec|csc|cot|arctan|lim|log|exp)$/.test(k))return '<mrow><mspace width=".15em"/><mi mathvariant="normal">'+k+'</mi></mrow>';
          throw Error();
        }
        const tag=/^\d/.test(t)?"mn":/^[a-zA-Z]$/.test(t)?"mi":"mo";
        if(t==="("||t===")")return '<mo stretchy="false">'+t+'</mo>';
        return "<"+tag+">"+escape(t==="-"?"−":t)+"</"+tag+">";
      }
      function sequence(){
        let out="";
        while(i<ts.length&&ts[i]!=="}"){
          const base=ts[i],a=atom();
          let sub="",sup="";
          while(ts[i]==="^"||ts[i]==="_"){
            if(ts[i++]==="^"){if(sup)throw Error();sup=atom()}
            else {if(sub)throw Error();sub=atom()}
          }
          const under=base==="\\sum"||base==="\\lim"||base==="\\underbrace";
          const tag=sub&&sup?(under?"munderover":"msubsup"):sub?(under?"munder":"msub"):sup?"msup":"";
          out+=tag?"<"+tag+">"+a+sub+sup+"</"+tag+">":a;
        }
        return out;
      }
      const html=sequence();
      if(!html||i!==ts.length)throw Error();
      return '<math class="stem" displaystyle="true">'+html+'</math>';
    }catch{return escape(src)}
  }
  function render(s){
    return String(s??"").split(/(\$\$[^$]+\$\$|\$[^$\n]+\$)/g).map((part,i)=>{
      if(i%2===0)return escape(part);
      const border=part.startsWith("$$")?2:1;
      return formula(part.slice(border,-border));
    }).join("");
  }
  return {render,escape};
})();
