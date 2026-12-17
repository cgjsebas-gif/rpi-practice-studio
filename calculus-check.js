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
  function parse(input){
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
    const s=cleaned
      .replace(/[−–]/g,"-").replace(/[×·⋅]/g,"*").replace(/÷/g,"/").replace(/\*\*/g,"^")
      .replace(/ˣ/g,"^(x)").replace(/π/g,"pi").replace(/√/g,"sqrt").replace(/[\[{]/g,"(").replace(/[\]}]/g,")")
      .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,t=>"^("+[...t].map(k=>"-0123456789"["⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(k)]).join("")+")")
      .replace(/\bk\b/g,"c")
      .replace(/arc(sin|cos|tan)/g,"a$1").replace(/\|([^|]+)\|/g,"abs($1)")
      .replace(/\s+/g,"");
    const tokens=s.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|sqrt|asin|acos|atan|sin|cos|tan|cot|sec|csc|exp|log|ln|abs|pi|[xce()+*/^-]/g)||[];
    if(!s || tokens.join("")!==s || tokens.length>220)fail("Use x, numbers, pi, e, +, −, *, /, ^ and supported functions. Group denominators with parentheses.");
    let i=0;
    const peek=()=>tokens[i], take=()=>tokens[i++];
    function atom(){
      const t=take();
      if(t==="("){
        const a=expression(0);
        if(take()!==")")fail("Check the matching parentheses.");
        return a;
      }
      if(t==="-"||t==="+"){
        const a=expression(3);
        return t==="-"?binary("*",constant(-1),a):a;
      }
      if(t==="x")return x=>[x,1];
      if(t==="c")return (x,c)=>[c,0];
      if(t==="pi"||t==="e")return constant(t==="pi"?Math.PI:Math.E);
      if(Number.isFinite(Number(t)))return constant(Number(t));
      if(Object.hasOwn(functions,t)){
        let power;
        if(peek()==="^"){take();power=atom()}
        const grouped=peek()==="(";
        let arg=grouped?atom():expression(3);
        if(!grouped && peek()==="x")arg=binary("*",arg,expression(3));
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
      while(peek() && peek()!==")"){
        const op=peek(),rank={"+":1,"-":1,"*":2,"/":2,"^":3}[op];
        const prec=rank||2;
        if(prec<min)break;
        if(rank)take();
        else if(/^[.0-9]/.test(op)&&/^[.0-9]/.test(tokens[i-1]))fail("Separate the numbers with an operator.");
        left=binary(rank?op:"*",left,expression(prec+(op==="^"?0:1)));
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
  const rules=new Map();
  for(const p of bank){
    if(p.subject!=="Calculus I")continue;
    const id=p.id.replace(/^cf-/,""),key=targets[id];
    if(!key && !(p.kind==="number" && ["derivatives","integration","integral-apps","ftc"].includes(p.hub)))continue;
    const indefinite=/^[ABC]-1[5-8]$/.test(id);
    const target=key?parse(key):null;
    const rule={indefinite,target,positive:id==="v4-15",line:/^[ABC]-7$/.test(id)};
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
  function check(p,raw){
    const rule=rules.get(p.id);
    if(!rule)return null;
    let input=String(raw??"").trim();
    if(p.options && /^[a-d]$/i.test(input))return null;
    if(!input)return invalid("Enter your answer first.");
    if(rule.line){
      const line=input.match(/^y\s*([+-])\s*(\d+(?:\.\d+)?)\s*=\s*(.+)$/i);
      input=line?"("+line[3]+")"+(line[1]==="-"?"+":"-")+line[2]:input.replace(/^y\s*=/i,"");
    }
    else if(rule.indefinite)input=input.replace(/^f\s*\(x\)\s*=/i,"");
    else input=input.replace(/^(?:[fy]\s*['′](?:\s*\([^()]*\))?|dy\s*\/\s*dx)\s*=/i,"");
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
    for(const x of probes){
      if(rule.positive && x<=0)continue;
      const expected=rule.target.at(x,0)[0];
      if(!Number.isFinite(expected)||Math.abs(expected)>1e12)continue;
      const [y,slope]=expr.at(x,0);
      if(!Number.isFinite(y))return wrong("Your expression is undefined at a required input. Check logarithms, roots and denominators.");
      if(!rule.indefinite){
        if(!close(y,expected))return wrong("The expressions differ. Check your signs, factors and grouping.");
      }else{
        if(!close(slope,expected))return wrong("Differentiating your answer does not reproduce the integrand. Check the coefficients and inner derivatives.");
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
    return '<details class="small"><summary>Automatic math check · input guide</summary><p>Use ^ for powers, * or juxtaposition for multiplication, and parentheses around function inputs and denominators. Examples include 2x, sin(x)^2, e^(2x), sqrt(x), ln|x| and pi/3. Use arcsin, arccos or arctan for inverse trig. Both log and ln mean natural log. '+(rule.indefinite?'Include + C. ':'')+(p.options?'You can enter an expression or select a letter. ':'')+'The checker tests values on the real domain. It does not prove identities or grade your written steps.</p></details>';
  }
  return {check,help,enabled:p=>rules.has(p.id)};
})();
