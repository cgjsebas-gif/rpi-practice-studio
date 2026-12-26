// Course modules run after the legacy banks and before scope indexes the bank.
window.StudioCourses=(()=>{
  const catalog=new Map();
  function register({slug,name,code,icon,tool,units}){
    if(!/^[a-z][a-z0-9-]+$/.test(slug)||catalog.has(name)||hubs.some(h=>h.course===name)||
       [...catalog.values()].some(c=>c.slug===slug)||!units.length)throw Error("Duplicate or empty course: "+name);
    const ids=new Set([...hubs,...bank].map(x=>x.id));
    const topics=[],questions=[];
    function reserve(id){
      if(!/^[a-z][a-z0-9-]+$/.test(id)||ids.has(id))throw Error("Invalid or duplicate ID: "+id);
      ids.add(id);
      return id;
    }
    for(const [i,u] of units.entries()){
      const id=reserve(slug+"-"+u.key),unit=code+" · "+String(i+1).padStart(2,"0");
      const examples=[];
      for(const q of u.items){
        const qid=reserve(id+"-"+q.key);
        const options=q.options.map((text,j)=>({value:"ABCD"[j],label:"ABCD"[j]+". "+text}));
        if(options.length!==4||new Set(q.options).size!==4||!/^[ABCD]$/.test(q.correct)||
          !q.steps?.length||!q.trap||!q.prompt||!q.hint||!q.setup)throw Error("Incomplete question "+qid);
        const explanation=q.steps.map((s,j)=>(j+1)+". "+s).join("\n")+"\nAnswer — "+q.correct+".\nTrap — "+q.trap;
        const sourceTag=code+" · Original practice";
        questions.push({id:qid,subject:name,course:name,unit,scope:id,hub:id,topic:u.title,
          title:q.title,subtopic:u.title,type:u.title,tool,courseCode:code,
          difficulty:q.difficulty||"Integration",minutes:q.minutes||7,kind:"choice",
          objective:u.goal,prompt:q.prompt,options,answer:[q.correct],explanation,solution:explanation,
          source:sourceTag+" based on the supplied topic outline.",sourceGroup:sourceTag,sourceTag,
          units:"",keywords:code+" "+u.term,diagram:q.scheme?"scheme":"",scheme:q.scheme,
          clarify:u.goal,hint:q.hint,setup:q.setup,calculate:q.check,
          rubric:[u.goal,q.check]});
        examples.push(qid);
      }
      if(!examples.length)throw Error("Missing questions for "+id);
      topics.push({id,course:name,unit,title:u.title,source:"original",overview:u.goal,
        detail:u.note,equation:u.formula,variables:u.term,assumptions:u.condition,application:u.use,
        objectives:[u.goal],mistakes:u.items.map(q=>q.trap),terms:[u.term],examples:examples.slice(0,2),
        prereqs:(u.requires||[]).map(k=>slug+"-"+k),next:[],problems:[]});
    }
    for(const h of topics)for(const pre of h.prereqs)topics.find(t=>t.id===pre).next.push(h.id);
    catalog.set(name,{slug,name,code,icon,tool});
    hubs.push(...topics);
    bank.push(...questions);
  }
  return {catalog,register};
})();
