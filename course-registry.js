// Course modules run after the legacy banks and before scope indexes the bank.
window.StudioCourses=(()=>{
  const catalog=new Map(), supplements=new Map();
  function extend(slug,units){
    const previous=supplements.get(slug)||{};
    for(const key of Object.keys(units))if(Object.hasOwn(previous,key))throw Error("Duplicate supplement "+slug+"-"+key);
    supplements.set(slug,{...previous,...units});
  }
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
    const extra=supplements.get(slug)||{};
    for(const [key,section] of Object.entries(extra)){
      const exists=units.some(u=>u.key===key);
      if(section.newUnit){
        if(exists)throw Error("Duplicate unit "+key);
        units.push({key,items:[]});
      }else if(!exists)throw Error("Unknown unit "+key);
    }
    for(const [i,u] of units.entries()){
      const section=extra[u.key];
      if(section){
        Object.assign(u,section.metadata);
        u.items.push(...section.items);
      }
      const id=reserve(slug+"-"+u.key),unit=code+" · "+String(i+1).padStart(2,"0");
      const examples=[];
      for(const q of u.items){
        const qid=reserve(id+"-"+q.key);
        const options=q.options.map((text,j)=>({value:"ABCD"[j],label:"ABCD"[j]+". "+text}));
        if(options.length!==4||new Set(q.options).size!==4||!/^[ABCD]$/.test(q.correct)||
          !q.steps?.length||!q.trap||!q.prompt||!q.hint||!q.setup)throw Error("Incomplete question "+qid);
        const explanation=q.steps.map((s,j)=>(j+1)+". "+s).join("\n")+"\nAnswer — "+q.correct+".\nTrap — "+q.trap;
        const sourceTag=q.sourceTag||code+" · Original practice";
        questions.push({id:qid,subject:name,course:name,unit,scope:id,hub:id,topic:u.title,
          title:q.title,subtopic:u.title,type:u.title,tool,courseCode:code,
          difficulty:q.difficulty||"Integration",minutes:q.minutes||7,kind:"choice",
          objective:q.objective||u.goal,commonTrap:q.trap,prompt:q.prompt,options,answer:[q.correct],explanation,solution:explanation,
          source:q.source||sourceTag+" based on the supplied topic outline.",sourceGroup:sourceTag,sourceTag,
          units:"",keywords:code+" "+u.term,diagram:q.scheme?"scheme":"",scheme:q.scheme,
          clarify:u.goal,mathKey:q.mathKey,format:q.format,expected:q.expected,guide:q.guide,brackets:q.brackets,hint:q.hint,setup:q.setup,calculate:q.check,
          rubric:[q.objective||u.goal,q.check]});
        examples.push(qid);
      }
      if(!examples.length)throw Error("Missing questions for "+id);
      topics.push({id,course:name,unit,title:u.title,source:"original",overview:u.goal,
        detail:u.note,equation:u.formula,variables:u.term,assumptions:u.condition,application:u.use,
        objectives:[u.goal],mistakes:u.items.map(q=>q.trap),terms:[u.term],examples:examples.slice(0,2),
        prereqs:(u.requires||[]).map(k=>slug+"-"+k),next:[],problems:[]});
    }
    for(const h of topics)for(const pre of h.prereqs)topics.find(t=>t.id===pre).next.push(h.id);
    for(const [key,section] of Object.entries(extra))for(const link of section.related||[]){
      const target=topics.find(t=>t.id===slug+"-"+link);
      if(!target)throw Error("Unknown related unit "+link);
      topics.find(t=>t.id===slug+"-"+key).next.push(target.id);
    }
    catalog.set(name,{slug,name,code,icon,tool});
    hubs.push(...topics);
    bank.push(...questions);
  }
  return {catalog,register,extend};
})();
