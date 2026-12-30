// A small, bounded real-expression grammar. Never execute submitted text.
// Each evaluator returns [value, derivative with respect to x].
window.CalculusCheck = (() => {
  const functions = {
    sin: [Math.sin,Math.cos], cos:[Math.cos,x=>-Math.sin(x)],
    tan:[Math.tan,x=>1/Math.cos(x)**2], cot:[x=>1/Math.tan(x),x=>-1/Math.sin(x)**2],
    sec:[x=>1/Math.cos(x),x=>Math.tan(x)/Math.cos(x)],
    csc:[x=>1/Math.sin(x),x=>-1/(Math.sin(x)*Math.tan(x))],
    asin:[Math.asin,x=>1/Math.sqrt(1-x*x)], acos:[Math.acos,x=>-1/Math.sqrt(1-x*x)],
    atan:[Math.atan,x=>1/(1+x*x)], exp:[Math.exp,Math.exp],
    sqrt:[Math.sqrt,x=>.5/Math.sqrt(x)], abs:[Math.abs,x=>x===0?NaN:Math.sign(x)],
    ln:[Math.log,x=>1/x], log:[Math.log,x=>1/x]
  };
  const constant=v=>()=>[v,0];
  const binary=(op,a,b)=>(x,c)=>{
    const [u,du]=a(x,c),[v,dv]=b(x,c);
    if(!Number.isFinite(u)||!Number.isFinite(v))return [NaN,NaN];
    switch(op){
      case "+":return [u+v,du+dv];
      case "-":return [u-v,du-dv];
      case "*":return [u*v,du*v+u*dv];
      case "/":return [u/v,(du*v-u*dv)/(v*v)];
      case "^":{
        const y=u**v;
        return [y,dv===0?(v===0?0:v*u**(v-1)*du):y*(dv*Math.log(u)+v*du/u)];
      }
    }
  };
  // The display path consumes the exact same tokens and precedence as grading.
  const row=body=>'<mrow>'+body+'</mrow>';
  const group=body=>row('<mo>(</mo>'+body+'<mo>)</mo>');
  const powerOf=(a,b)=>'<msup>'+a+b+'</msup>';
  function displayBinary(op,a,b){
    if(op==="/")return '<mfrac>'+a+b+'</mfrac>';
    if(op==="^")return powerOf(a,b);
    return row(a+'<mo>'+({"*":"·","-":"−","+":"+"})[op]+'</mo>'+b);
  }
  function parse(input,view=null){
    const combine=view?displayBinary:binary;
    const fail=message=>{throw new Error(message)};
    if(input.length>500)fail("Use at most 500 characters in the answer field.");
    let cleaned=input.toLowerCase().trim()
      .replace(/\\(?:left|right|,|!|;)/g,"").replace(/\\(?:cdot|times)/g,"*")
      .replace(/\\(sqrt|pi|ln|log|exp|sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan)/g,"$1")
      .replace(/\\(?:d|t)?frac/g,"frac");
    // Collapse brace pairs from the inside out. Preserve adjacent fraction arguments.
    for(let j=0;j<12 && cleaned.includes("{");j++){
      cleaned=cleaned.replace(/frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g,"(($1)/($2))")
        .replace(/\{([^{}]+)\}/g,(all,inner,k,str)=>/frac\s*$|\}\s*$/.test(str.slice(0,k))?all:"("+inner+")");
    }
    if(view)cleaned=cleaned.replace(/(?:int|∫)\s*\[([^,\]]+),([^\]]+)\]/g,"bounded($1)($2)");
    const s=cleaned
      .replace(/[−–]/g,"-").replace(/[×·⋅]/g,"*").replace(/÷/g,"/").replace(/\*\*/g,"^")
      .replace(/ˣ/g,"^(x)").replace(/π/g,"pi").replace(/√/g,"sqrt").replace(/[\[{]/g,"(").replace(/[\]}]/g,")")
      .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,t=>"^("+[...t].map(k=>"-0123456789"["⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(k)]).join("")+")")
      .replace(/\bk\b/g,"c")
      .replace(/arc(sin|cos|tan)/g,"a$1").replace(/\|([^|]+)\|/g,"abs($1)")
      .replace(/\s+/g,"");
    const source=view?s.replace(/d\/dx/g,"deriv").replace(/∫/g,"int") : s;
    const tokens=source.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|bounded|deriv|int|dx|sqrt|asin|acos|atan|sin|cos|tan|cot|sec|csc|exp|log|ln|abs|pi|[xce()+*/^-]/g)||[];
    if(!s || tokens.join("")!==source || tokens.length>220)fail("Use x, numbers, pi, e, +, −, *, /, ^ and supported functions. Group denominators with parentheses.");
    let i=0;
    const peek=()=>tokens[i], take=()=>tokens[i++];
    function atom(strip=false){
      const t=take();
      if(view && (t===undefined || t===")")){
        i--;
        view.partial=true;
        return "<mo>□</mo>";
      }
      if(t==="deriv"||t==="int"||t==="bounded"){
        if(!view)fail("Enter the evaluated result. Use integral or derivative notation in your work.");
        view.operator=true;
        const symbol=t==="bounded"?"<msubsup><mo>∫</mo>"+atom(true)+atom(true)+"</msubsup>":"<mo>∫</mo>";
        const grouped=peek()==="(";
        const body=grouped?atom(true):expression(t==="deriv"?3:0);
        if(t==="deriv")return row("<mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>"+group(body));
        if(peek()==="dx")take();
        return row(symbol+body+"<mspace width='0.2em'/><mi mathvariant='normal'>d</mi><mi>x</mi>");
      }
      if(t==="("){
        const a=expression(0);
        if(view && !peek())view.partial=true;
        else if(take()!==")")fail("Check the matching parentheses.");
        return view&&!strip?group(a):a;
      }
      if(t==="-"||t==="+"){
        const a=expression(3);
        if(view)return row("<mo>"+(t==="-"?"−":"+")+"</mo>"+a);
        return t==="-"?binary("*",constant(-1),a):a;
      }
      if(view){
        if(["pi","e","x","c"].includes(t))return "<mi>"+(t==="pi"?"π":t==="c"?"C":t)+"</mi>";
        if(Number.isFinite(Number(t)))return "<mn>"+t+"</mn>";
      }
      if(t==="x")return x=>[x,1];
      if(t==="c")return (x,c)=>[c,0];
      if(t==="pi"||t==="e")return constant(t==="pi"?Math.PI:Math.E);
      if(Number.isFinite(Number(t)))return constant(Number(t));
      if(Object.hasOwn(functions,t)){
        let power;
        if(peek()==="^"){take();power=atom(true)}
        const grouped=peek()==="(";
        let arg=grouped?atom(true):expression(3);
        if(!grouped && peek()==="x")arg=combine("*",arg,expression(3));
        if(view){
          let base;
          if(t==="sqrt")base="<msqrt>"+arg+"</msqrt>";
          else if(t==="abs")base=row("<mo>|</mo>"+arg+"<mo>|</mo>");
          else {
            const name=t.replace(/^a(sin|cos|tan)$/,"arc$1");
            const label='<mi mathvariant="normal">'+name+'</mi>';
            return row((power?powerOf(label,power):label)+group(arg));
          }
          return power?powerOf(base,power):base;
        }
        const [fn,df]=functions[t];
        const f=(x,c)=>{
          const [u,d]=arg(x,c);
          if(!Number.isFinite(u))return [NaN,NaN];
          return [fn(u),df(u)*d];
        };
        return power?binary("^",f,power):f;
      }
      fail("A number, variable or function is missing. Check the operators and parentheses.");
    }
    function expression(min){
      let left=atom();
      while(peek() && peek()!==")" && peek()!=="dx"){
        const op=peek(),rank={"+":1,"-":1,"*":2,"/":2,"^":3}[op];
        const prec=rank||2;
        if(prec<min)break;
        if(rank)take();
        else if(/^[.0-9]/.test(op)&&/^[.0-9]/.test(tokens[i-1]))fail("Separate the numbers with an operator.");
        left=combine(rank?op:"*",left,expression(prec+(op==="^"?0:1)));
      }
      return left;
    }
    const at=expression(0);
    if(i!==tokens.length)fail("Check for an extra closing parenthesis.");
    return {at,variable:tokens.includes("x"),arbitrary:tokens.includes("c")};
  }

  // Indefinite keys specify the integrand itself. Other keys specify the target value.
  const targets={
    q0:"24x(3x^2+1)^3",
    "v4-6":"-exp(-3)","v4-7":"4(ln(2)+1)","v4-8":"-4/5",
    "v4-15":"2x ln(x^2)","v4-16":"ln(2)","v4-18":"2pi/15",
    "A-7":"x-1","B-7":"1+2x","C-7":"2+3/4*(x-1)",
    "A-8":"(3x^2-2)sin(x)+(x^3-2x)cos(x)",
    "A-10":"10x(1+sin(x^2))^4 cos(x^2)",
    "A-11":"3^(x^2-x)ln(3)(2x-1)",
    "A-13":"3sec(3x)tan(3x)-2csc(2x)^2",
    "A-15":"6x^2-4/x+3","A-16":"4exp(2x)+3cos(x)-sec(x)^2",
    "A-17":"1/(4+x^2)","A-18":"x^3 sqrt(x^4+5)",
    "A-21":"pi/4","A-22":"2x cos(x^6)",
    "B-9":"(-(1+x^2)sin(x)-2x cos(x))/(1+x^2)^2",
    "B-10":"exp(2x)/sqrt(1+exp(2x))","B-11":"2^sin(x)*(1+x ln(2)cos(x))",
    "B-12":"4x^3/((1+x^4)ln(5))","B-14":"-3x^2/sqrt(1-x^6)",
    "B-15":"3sqrt(x)-2/x^2","B-16":"2^x-4sin(x)+sec(x)tan(x)",
    "B-17":"1/sqrt(9-x^2)","B-18":"cos(x)/(2+sin(x))",
    "B-22":"-sqrt(1+sin(x)^4)cos(x)","B-23":"2sin(4x^2)-2x sin(x^4)",
    "C-8":"(ln(x)+2)/(2sqrt(x))","C-10":"-6cos(2x-1)^2 sin(2x-1)",
    "C-12":"1/(x ln(3x))","C-13":"-2x csc(x^2)cot(x^2)-5cos(5x)",
    "C-14":"atan(x^2)+2x^2/(1+x^4)",
    "C-15":"5x^4+2/sqrt(x)-1/x","C-16":"3exp(-x)+2csc(x)^2-cos(3x)",
    "C-17":"6/(1+9x^2)","C-18":"ln(x)^3/x",
    "C-21":"pi/6"
  };
  // Each field is a numeric expression, an enumerated conclusion or a function of p.
  const responses={
    "improper-set-1":[["p<1","primitive"],"Enter the condition and value in p, separated by a semicolon. Example format: p>2; 3^(p-2)/(p-2)."],
    "improper-set-2":[["divergent","-inf","+inf"],"Enter convergent or divergent, then left and right limits separated by semicolons. Use inf or -inf for infinity."],
    "improper-set-3":[["upper",2,1/Math.sqrt(5)],"For a comparison with 1/x^n on x ≥ 1, enter upper or lower, n, then the integral value."],
    "improper-set-5":[[320/3,4000/3],"Enter force in kN and work in kJ, separated by a comma."],
    "polar-set-1":[[2.5,-8.5],"For y = mx + b, enter m, b."],
    "comparison-set-4":[["divergent",1],"Enter convergent or divergent, then the limit of the terms separated by a comma."],
    "comparison-set-5":[[1,2],"Enter the interval for p with brackets or parentheses, for example (0,3].","()"],
    "alternating-study-2":[["conditional","alternating","limit comparison"],"Enter absolute, conditional or divergent, then the signed and absolute series tests separated by semicolons. Use alternating, comparison, limit comparison, ratio or root."],
    "alternating-study-3":[[.75,"convergent"],"Enter the ratio limit, then convergent or divergent."],
    "alternating-study-4":[[2/Math.E,"convergent"],"Enter the root limit, then convergent or divergent."],
    "alternating-study-5":[[49,"overestimate"],"Enter N, then overestimate or underestimate."],
    "vectors-study-2":[[3,-1,1,5],"For ax + by + cz = d, enter a, b, c, d. Any nonzero common scale works."],
    "vectors-study-3":[["one sheet",24*Math.PI],"Enter one sheet, two sheets, cone or ellipsoid, then the area separated by a comma."],
    "partials-study-1":[["<",9,4],"Let Q = x² + 4y². Enter the domain sign, boundary and level value for Q, for example >, 1, 2."],
    "partials-study-2":[["dne",0,.5],"Enter the limit or DNE, then the limits along y = 0 and y = x², separated by commas."]
  };
  for(const [suffix,[expected,guide,brackets]] of Object.entries(responses)){
    const q=bank.find(p=>p.id==="calculus-2-"+suffix);
    if(q)Object.assign(q,{format:"fields",expected,guide,brackets});
  }
  function fields(p,s,fail){
    if(s.length>500)fail();
    let edges="";
    if(p.brackets){
      if(!/^[[(].+[)\]]$/.test(s))fail();
      edges=s[0]+s.slice(-1);
      s=s.slice(1,-1);
    }
    const parts=s.split(/[,;]/).map(v=>v.trim());
    if(parts.length!==p.expected.length||parts.some(v=>!v))fail();
    const displays=[],numbers=[];
    let ok=!edges||edges===p.brackets;
    p.expected.forEach((target,i)=>{
      let v=parts[i];
      if(typeof target==="number"){
        const e=parse(v),n=e.at(0,0)[0];
        if(e.variable||e.arbitrary||!Number.isFinite(n))fail();
        numbers.push(n);
        displays.push(parse(v,{}).at);
        if(!p.id.endsWith("vectors-study-2"))ok=ok&&close(n,target);
      }else if(target==="primitive"){
        const expr=v.replace(/exp|pi|p/g,t=>t==="p"?"x":t);
        if(v.replace(/exp/g,"").includes("x"))fail();
        const e=parse(expr);
        if(e.arbitrary)fail();
        displays.push(parse(expr,{}).at.replace(/<mi>x<\/mi>/g,"<mi>p</mi>"));
        for(const x of [-2.25,-.73,0,.31,.5,.82,.97])ok=ok&&close(e.at(x,0)[0],4**(1-x)/(1-x));
      }else{
        v=v.replace(/−/g,"-").replace(/∞|infinity/g,"inf").replace(/^(con|di)verges?$/,"$1vergent")
          .replace(/^conditionally convergent$/,"conditional").replace(/ test$/,"").replace(/-/g,(m,j)=>j?" ":m)
          .replace(/ hyperboloid$/,"").replace(/sheeted$/,"sheet").replace(/^does not exist$/,"dne")
          .replace(/^inf$/,"+inf").replace(/\s+/g," ").trim();
        if(target==="p<1")v=v.replace(/ /g,"").replace(/^1>p$/,"p<1");
        if(!/^[a-z0-9+<>=. −≤≥-]{1,40}$/.test(v))fail();
        displays.push("<mtext>"+v.replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</mtext>");
        ok=ok&&(v===target||(target==="limit comparison"&&v==="comparison"));
      }
    });
    if(p.id.endsWith("vectors-study-2"))ok=numbers[2]!==0&&numbers.every((n,i)=>close(n/numbers[2],p.expected[i]));
    let body=displays.join("<mo>,</mo>");
    if(edges)body="<mo>"+edges[0]+"</mo>"+body+"<mo>"+edges[1]+"</mo>";
    return {ok,html:'<math display="block">'+body+'</math>'};
  }
  const rules=new Map();
  for(const p of bank.flatMap(q=>q.checkpoints||[q])){
    if(p.tool==="math" && (p.mathKey||p.format)){
      rules.set(p.id,{indefinite:!!p.indefinite,domain:p.domain?.split(",").map(Number),target:p.mathKey?parse(p.mathKey):null});
      continue;
    }
    if(p.subject!=="Calculus I")continue;
    const id=p.id.replace(/^cf-/,""),key=targets[id];
    if(!key && !(p.kind==="number" && ["derivatives","integration","integral-apps","ftc"].includes(p.hub)))continue;
    const indefinite=/^[ABC]-1[5-8]$/.test(id);
    const target=key?parse(key):null;
    const rule={indefinite,target,domain:id==="C-12"?[1/3,Infinity]:undefined,positive:id==="v4-15",line:/^[ABC]-7$/.test(id)};
    rules.set(p.id,rule);
    if(p.kind==="rubric")p.kind="expression";
    if(id==="q0")p.prompt=p.prompt.replace("Enter a factored expression.","Equivalent expanded and factored forms are accepted.");
  }
  const close=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));
  const invalid=message=>({status:"invalid",message});
  const wrong=message=>({status:"incorrect",message});
  const correct={status:"correct",message:"Your expression matches the mathematical result at the tested values. Check your supporting work separately."};
  // Include common domain boundaries and non-grid points to avoid periodic aliases.
  const probes=[0,1,-1,.5,-.5,2,-2,3,-3,Math.PI/2,-Math.PI/2,Math.PI,-Math.PI];
  for(let i=1;i<=48;i++){
    const v=3.95*((i*Math.SQRT2)%1);
    probes.push(v,-v);
  }
  function answerBody(rule,input){
    if(rule.line){
      const line=input.match(/^y\s*([+-])\s*(\d+(?:\.\d+)?)\s*=\s*(.+)$/i);
      input=line?"("+line[3]+")"+(line[1]==="-"?"+":"-")+line[2]:input.replace(/^y\s*=/i,"");
    }
    else if(rule.indefinite)input=input.replace(/^f\s*\(x\)\s*=/i,"");
    else input=input.replace(/^(?:[fy]\s*['′](?:\s*\([^()]*\))?|dy\s*\/\s*dx)\s*=/i,"");
    return input;
  }
  function structured(p,input){
    const fail=()=>{throw Error(p.guide)};
    const s=input.toLowerCase().trim();
    if(p.format==="fields")return fields(p,s,fail);
    if(p.format==="classification"||p.format==="test"){
      const normalized=s.replace(/\s+/g," ").replace(/^(absolute|conditional)ly convergent$/,"$1").replace(/ convergence$/,"");
      if(p.format==="test"){
        const m=normalized.match(/^(divergent|diverges|convergent|converges)[,; ]+\s*(?:by )?(?:the )?(limit comparison|ratio|root|integral|comparison)(?: test)?$/);
        if(!m)fail();
        return {ok:m[1].startsWith("div")&&["limit comparison","comparison","integral"].includes(m[2]),html:""};
      }
      if(!["absolute","conditional","divergent","diverges"].includes(normalized))fail();
      return {ok:(normalized==="diverges"?"divergent":normalized)===p.expected,html:"<math><mtext>"+normalized+"</mtext></math>"};
    }
    const interval=p.format==="interval";
    const match=interval?s.match(/^(.*?)\s*;\s*([[(])([^,]+),(.+)([\])])$/):null;
    if(interval&&!match)fail();
    const parts=interval?[match[1],match[3],match[4]]:s.split(",");
    if(parts.length!==p.expected.length)fail();
    const displays=[];
    const values=parts.map(part=>{
      const e=parse(part);
      if(e.variable||e.arbitrary||!Number.isFinite(e.at(0,0)[0]))fail();
      displays.push(parse(part,{}).at);
      return e.at(0,0)[0];
    });
    const html=interval?displays[0]+"<mo>;</mo><mo>"+match[2]+"</mo>"+displays.slice(1).join("<mo>,</mo>")+"<mo>"+match[5]+"</mo>":displays.join("<mo>,</mo>");
    return {ok:values.every((v,i)=>close(v,p.expected[i]))&&(!interval||match[2]+match[5]===(p.brackets??"(]")),html:'<math display="block">'+html+'</math>'};
  }
  function check(p,raw){
    if(p.checkpoints)return CalcSteps.grade(p,raw);
    const rule=rules.get(p.id);
    if(!rule)return null;
    let input=String(raw??"").trim();
    if(p.options && /^[a-d]$/i.test(input))return null;
    if(!input)return invalid("Enter your answer first.");
    if(p.format){
      try{return structured(p,input).ok?{status:"correct",message:"Your result matches. Check your supporting reasoning separately."}:wrong("Recheck the requested result and conditions.")}
      catch{return invalid(p.guide+" You can also select A–D.")}
    }
    input=answerBody(rule,input);
    let expr;
    try {expr=parse(input)} catch(error){return invalid(error.message)}
    if(expr.arbitrary&&!rule.indefinite)return wrong("This question asks for a specific result. Check the arbitrary constant.");
    if(!rule.target||!rule.target.variable){
      if(expr.variable)return invalid("Evaluate the expression at the requested input or bounds. Enter a constant result.");
      const n=expr.at(0,0)[0];
      if(!Number.isFinite(n))return invalid("The expression is undefined. Check the domain and denominator.");
      if(!rule.target)return {numeric:n};
      return close(n,rule.target.at(0,0)[0])?correct:wrong("The value differs. Recheck the evaluation and signs.");
    }
    if(rule.indefinite&&!expr.arbitrary)return wrong("An indefinite integral needs an arbitrary constant. Include + C and try again.");
    let count=0;
    function mismatch(){
      let ratio=null,n=0;
      for(const x of probes){
        if(rule.positive&&x<=0||rule.domain&&!(x>rule.domain[0]&&x<rule.domain[1]))continue;
        const goal=rule.target.at(x,0)[0],v=expr.at(x,0)[rule.indefinite?1:0];
        if(!Number.isFinite(goal)||!Number.isFinite(v)||Math.abs(goal)>1e10)continue;
        if(Math.abs(v)<1e-9){if(Math.abs(goal)>1e-7)break;continue}
        ratio??=goal/v;
        if(!close(v*ratio,goal)){n=0;break}
        n++;
      }
      if(n>=8&&ratio&&!close(ratio,1))return wrong(close(ratio,-1)?"The sign is reversed. Check each negative factor.":"A constant factor appears to be missing or extra. Check the inner derivative and coefficients.");
      return wrong(rule.indefinite?"Differentiating your answer does not reproduce the integrand. Check the coefficients and inner derivatives.":"The expressions differ. Check your signs, factors and grouping.");
    }
    for(const x of probes){
      if(rule.positive && x<=0)continue;
      if(rule.domain && !(x>rule.domain[0] && x<rule.domain[1]))continue;
      const expected=rule.target.at(x,0)[0];
      if(!Number.isFinite(expected)||Math.abs(expected)>1e12)continue;
      const [y,slope]=expr.at(x,0);
      if(!Number.isFinite(y))return wrong("Your expression is undefined at a required input. Check logarithms, roots and denominators.");
      if(!rule.indefinite){
        if(!close(y,expected))return mismatch();
      }else{
        if(!close(slope,expected))return mismatch();
        const delta=expr.at(x,1)[0]-y;
        if(!Number.isFinite(delta)||Math.abs(delta)<1e-9)return wrong("C must contribute an arbitrary additive constant.");
        for(const c of [-1.37,2.41]){
          const [v,d]=expr.at(x,c);
          if(!close(d,expected)||!close(v,y+c*delta))return wrong("Check that C is additive and independent of x.");
        }
      }
      count++;
    }
    if(count<8)return invalid("Could not verify enough inputs. Check the domain or rewrite the expression.");
    return rule.indefinite?{status:"correct",message:"Your answer differentiates to the integrand at the tested values and includes an arbitrary constant."}:correct;
  }
  function help(p){
    const rule=rules.get(p.id);
    if(!rule)return "";
    if(p.format)return '<p class="small">'+p.guide+' Or choose A–D.</p>';
    return '<details class="small"><summary>Automatic math check · input guide</summary><p>Type int(x^2) dx, int[0,1](x^2) dx or d/dx(sin(x)) in your work to preview operators. Submit an evaluated answer. Use ^ for powers, * or juxtaposition for multiplication, and parentheses around function inputs and denominators. Examples include 2x, sin(x)^2, e^(2x), sqrt(x), ln|x| and pi/3. Use arcsin, arccos or arctan for inverse trig. Both log and ln mean natural log. '+(rule.indefinite?'Include + C. ':'')+(p.options?'You can enter an expression or select a letter. ':'')+'The checker tests values on the real domain. It does not prove identities or grade your written steps.</p></details>';
  }
  // Only fixed tags, allowlisted tokens and numeric literals reach the MathML.
  function preview(raw,p,work=false){
    const text=raw.trim(), rule=rules.get(p.id);
    if(!text || (!work && p.options && /^[a-d]$/i.test(text)))return {html:"",note:""};
    if(text.length>500)return {html:"",note:"Preview supports up to 500 characters per line."};
    const view={};
    try{
      if(p.format&&!work){
        try{return {html:structured(p,text).html,note:p.guide}}catch{
          const body=text.split(/([,;])/).map(v=>{
            if(/^[,;]$/.test(v))return "<mo>"+v+"</mo>";
            try{return parse(v,{}).at}catch{return "<mtext>"+v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</mtext>"}
          }).join("");
          return {html:'<math display="block">'+body+'</math>',note:p.guide};
        }
      }
      if(work && p.tool==="math" && /^\\(sum|lim|int|frac)/.test(text) && window.StudioStem)
        return {html:StudioStem.render("$"+text+"$"),note:"Written notation only"};
      const input=rule&&!work?answerBody(rule,text):text;
      const parts=work||!rule?input.split("="):[input];
      if(parts.length>8)throw new Error("Split long calculations across lines.");
      const body=parts.map(part=>parse(part,view).at).join("<mo>=</mo>");
      let note="";
      if(view.partial)note="Still typing · missing input or closing parenthesis";
      else if(view.operator && !work && rule)note="Notation only · enter the evaluated result before submitting.";
      else if(/\blog/i.test(text))note="log means natural log here.";
      return {html:'<math display="block">'+body+'</math>',note};
    }catch(error){
      return {html:"",note:error.message};
    }
  }

  const shortcuts=[
    ["a/b","(",")/()","Fraction"],["xⁿ","^(",")","Power"],["√","sqrt(",")","Square root"],
    ...["sin","cos","tan","ln","log"].map(name=>[name,name+"(",")",name]),
    ["π","pi","","Pi"],["∫","int(",") dx","Integral"],["d/dx","d/dx(",")","Derivative"],
    ["|x|","abs(",")","Absolute value"]
  ];
  function mount(p){
    if(p?.subject!=="Calculus I" && p?.tool!=="math")return;
    const answer=document.getElementById("answer"),work=document.getElementById("work");
    if(!answer?.insertAdjacentHTML || !work)return;
    const tools=shortcuts.map(([label,,,name],i)=>
      '<button type="button" title="'+name+'" aria-label="'+name+'" data-insert="'+i+'">'+label+'</button>').join("");
    answer.closest(".answer-grid").insertAdjacentHTML("afterend",
      '<section class="math-live" aria-label="Live math preview"><div class="math-tools" role="group" aria-label="Insert math">'+tools+
      '</div><div class="math-display"><strong>Live preview</strong><div class="math-output" aria-live="polite" aria-atomic="true"></div><small></small></div></section>');
    const panel=answer.closest("fieldset").querySelector(".math-live");
    const output=panel.querySelector(".math-output"),note=panel.querySelector("small");
    const label=panel.querySelector("strong");
    let active=answer;
    function update(field){
      const writing=field===work;
      if(!writing && p.options && p.tool==="math")
        document.querySelectorAll("[data-answer-option]").forEach((el,i)=>el.setAttribute("aria-pressed",String(p.options[i]?.value===field.value.trim().toUpperCase())));
      active=field;
      const value=field.value, pos=field.selectionStart;
      const line=value.slice(0,pos).split("\n").pop()+value.slice(pos).split("\n")[0];
      const result=preview(line,p,writing);
      label.textContent=writing?"Live preview · current work line":"Live preview · answer";
      output.innerHTML=result.html;
      note.textContent=result.note||(!result.html?"Try sqrt(x), sin(x)^2 or 1/(1+x). Select text to wrap it with a tool.":"");
      if(writing&&!result.html&&line.trim())note.textContent="Write freely or enter a math expression on its own line.";
      if(pos===value.length)output.scrollLeft=output.scrollWidth;
    }
    for(const field of [answer,work]){
      field.spellcheck=false;
      field.setAttribute("autocapitalize","off");
      field.setAttribute("autocorrect","off");
      for(const event of ["focus","input","click","keyup","select"])
        field.addEventListener(event,()=>update(field));
    }
    panel.addEventListener("click",event=>{
      const index=event.target.dataset.insert;
      if(index===undefined || active.matches(":disabled"))return;
      const [,prefix,suffix]=shortcuts[index];
      const start=active.selectionStart,end=active.selectionEnd;
      const selected=active.value.slice(start,end);
      const power=prefix==="^(" && selected;
      const before=power?"("+selected+")^(":prefix;
      const content=power||!suffix?"":selected;
      active.setRangeText(before+content+suffix,start,end,"end");
      const caret=start+before.length+content.length+(content?(index==="0"?3:suffix.length):0);
      active.focus({preventScroll:true});
      active.setSelectionRange(caret,caret);
      active.dispatchEvent(new Event("input",{bubbles:true}));
    });
    update(answer);
  }
  function transition(a,b,op){
    try{
      const left=parse(a),right=parse(b);
      if(op==="int"&&!right.arbitrary)return "Include + C.";
      let n=0;
      for(const x of probes){
        const u=left.at(x,0)[op==="d/dx"?1:0],v=right.at(x,0)[op==="int"?1:0];
        if(!Number.isFinite(u)||!Number.isFinite(v))continue;
        if(!close(u,v))return "Mismatch near x = "+Number(x.toPrecision(5));
        if(op==="int"){
          const [y,s]=right.at(x,1);
          if(!close(s,v)||!close(y,right.at(x,0)[0]+1))return "Use an additive + C.";
        }
        n++;
      }
      return n>=8?"Consistent on "+n+" samples":"Insufficient common domain";
    }catch{return "Check the expression syntax."}
  }
  return {transition,check,help,mount,preview,enabled:p=>!!p.checkpoints||rules.has(p.id)};
})();
