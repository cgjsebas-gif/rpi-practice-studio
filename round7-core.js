// Stable per-hub order. New families go at the end to preserve saved work.
window.RoundSeven=(()=>{
 const counts={};
 const {courses,sources}=RoundFive;
 function add(key,title,prompt,hint,steps,commonTrap,task){
   const h=hubs.find(x=>x.id===key),subject=h.course,[courseCode,ref]=courses[subject];
   const [label,url]=sources[["waves","fluids"].includes(key)?key:ref];
   const n=counts[key]=(counts[key]||0)+1,id=key+"-round7-"+String(n).padStart(2,"0");
   const solution=steps.map((s,i)=>i+1+". "+s).join("\n")+"\nTrap check — "+commonTrap;
   const sourceTag=courseCode+" · Original practice · Practice round 7";
   task.checkpoints?.forEach((s,i)=>s.id=id+"-"+i);
   const difficulty=task.difficulty||(task.path||task.checkpoints||task.products?.length>1?"Challenge":"Exam-Level");
   bank.push({id,subject,course:subject,courseCode,unit:h.unit,scope:key,hub:key,topic:h.title,subtopic:title,
     title,prompt,hint,clarify:h.overview,setup:hint,calculate:"Use the intermediate result to check your final answer.",objective:title,steps,solution,explanation:solution,commonTrap,
     rubric:[title,h.overview],sourceTag,sourceGroup:sourceTag,source:"Original exercise. Curriculum reference — "+label+" · "+url,
     keywords:courseCode+" "+h.title+" "+title,units:"",diagram:"",answer:[],difficulty,minutes:difficulty==="Challenge"?9:5,...task});
 }
 return {add};
})();
