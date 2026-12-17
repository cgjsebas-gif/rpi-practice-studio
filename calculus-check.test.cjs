const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const c={};c.window=c;vm.createContext(c);
for(const file of ["questions","mechanism-questions","content","calculus-finals","calculus-check","engine"])
  vm.runInContext(fs.readFileSync(__dirname+"/"+file+".js","utf8"),c);
const [items,engine]=vm.runInContext("[bank,StudyEngine]",c);
const qs=Object.fromEntries(items.map(p=>[p.id.replace(/^cf-/,""),p]));
const variants={
  q0:"f′(x)=648x^7+648x^5+216x³+24x",
  "A-7":"y=x-1","B-7":"2*x+1","C-7":"(3x+5)/4",
  "A-8":"x(x^2-2)cos x + (3x²-2)sin x",
  "A-10":"dy/dx=5(1+sin(x^2))^4*cos(x²)*2x",
  "A-11":"ln(3)*3^(x*(x-1))*(2x-1)",
  "A-13":"3sin(3x)/cos(3x)^2 - 2/sin²(2x)",
  "A-15":"C + x(2x²+3) - 4ln|x| + 17",
  "A-16":"2e^(2x)-tan(x)+3sin(x)+C",
  "A-17":"arctan(x/2)/2+C",
  "A-18":"(5+x^4)*sqrt(x^4+5)/6+C",
  "A-21":"atan(1)","A-22":"cos((x^2)^3)*2x",
  "B-9":"-sin(x)/(1+x^2) - (2x*cos(x))/(1+x^2)^2",
  "B-10":"e^(2x)*(e^(2x)+1)^(-1/2)",
  "B-11":"2^(sin(x)) + x*cos(x)*ln(2)*2^(sin(x))",
  "B-12":"4*x^3/ln(5)/(1+x^4)",
  "B-14":"-3x²/√(1-x^6)",
  "B-15":"2x*sqrt(x)+2/x+c","B-16":"2^x/ln(2)+4cos(x)+1/cos(x)+C",
  "B-17":"-acos(x/3)+C","B-18":"log(2+sin x)+C",
  "B-22":"-cos(x)√(1+sin^4(x))","B-23":"2(sin(4x²)-x*sin(x^4))",
  "C-8":"ln(x)/(2sqrt(x))+1/sqrt(x)",
  "C-10":"-3cos(2x-1)*sin(4x-2)",
  "C-12":"1/(x*(ln(3)+ln(x)))",
  "C-13":"-2x*cos(x^2)/sin(x^2)^2-5cos(5x)",
  "C-14":"2x²/(1+x^4)+arctan(x²)",
  "C-15":"x^5+4√x-ln x+C","C-16":"-3/e^x-2cot(x)-sin(3x)/3+C",
  "C-17":"2atan(3x)+C","C-18":"ln^4(x)/4+C","C-21":"π/6",
  "v4-6":"-1/e^3","v4-7":"4+4ln(2)","v4-8":"-8/10",
  "v4-15":"4x ln x","v4-16":"ln(4)/2","v4-18":"2*pi/15",
  "v2-119":"e-1","v3-24":"sqrt(2)"
};
function check(id,value,status){
  const p=qs[id],r=engine.grade(p,value,p.units);
  assert.equal(r.status,status,id+" "+value+" "+r.message);
}
for(const [id,v] of Object.entries(variants))check(id,v,"correct");
for(const [id,p] of Object.entries(qs)){
  if(p.kind==="expression"){
    assert(variants[id],id);
    check(id,"x+1",id.endsWith("-21")?"invalid":"incorrect");
    check(id,variants[id]+(p.hub==="integration"?"+x":"+1"),"incorrect");
  }
  if(p.calcForm&&["derivatives","ftc","integration","integral-apps"].includes(p.hub))
    assert.notEqual(p.kind,"rubric");
}
for(const v of ["atan(x/2)/2","atan(x/2)/2+C*x","atan(x/2)/2+C-C","atan(x/2)/2+C^2","atan(x/2)/2+2"]) check("A-17",v,"incorrect");
check("A-15","2x^3-4ln(x)+3x+C","incorrect");
check("A-22","2x cos(x^6)+C","incorrect");
check("A-22","2x cos(x^6)+sin(pi*x)","incorrect");
check("A-21","pi/3","incorrect");
check("v4-15","C","correct");
check("v4-15","A","incorrect");
for(const v of ["","sin(","alert(1)","window.x","x;1","x+","1//2","x".repeat(700)])check("A-22",v,"invalid");
console.log("PASS",Object.keys(variants).length,"alternative forms, coverage, constants, domains, invalid syntax and wrong answers");
check("C-7","y-2=(3/4)(x-1)","correct");
check("A-17",String.raw`\frac{1}{2}\arctan\left(\frac{x}{2}\right)+C`,"correct");
check("C-12","1/(x ln 3x)","correct");
check("A-22","2x cos(x⁶)","correct");

const previewMath=text=>c.CalculusCheck.preview(text,qs["A-17"]);
for(const [id,value] of Object.entries(variants)){
  const result=c.CalculusCheck.preview(value,qs[id]);
  assert.match(result.html,/<math /,value);
  assert.doesNotMatch(result.note,/Still typing/,value);
}
for(const [value,pattern] of [
  ["sqrt(x^2+1)/2",/<mfrac><msqrt><mrow><msup>/],
  ["1/2x",/<\/mfrac><mo>·<\/mo><mi>x/],
  ["1/(2x)",/<mo>·<\/mo><mi>x.*<\/mfrac>/],
  ["sin^2(x)",/<msup>.*sin/],["ln|x|",/<mo>\|/],
  ["d/dx(sin(x))",/<mfrac>.*sin/],["int[0,pi/2](cos(x)) dx",/<msubsup>.*π.*cos/],
  ["int x^2 dx",/<mo>∫/],["log(x)",/>log</]
])assert.match(previewMath(value).html,pattern,value);
for(const value of ["sqrt","cos(","x/","sin()","x^","d/dx","int","ln","log","1/(x+"]){
  assert.match(previewMath(value).html,/□/,value);
  assert.match(previewMath(value).note,/Still typing/);
}
for(const value of ["1)","<img src=x>","x".repeat(501),""])assert.equal(previewMath(value).html,"");
for(const value of ["int(x) dx","d/dx(x)"])check("A-17",value,"invalid");
console.log("PASS live notation, grouping, preview-only operators and incomplete expressions");
