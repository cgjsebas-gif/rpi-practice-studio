/* UI controller: OrbitCore stays independent from Practice Studio. */
window.Orbitarium = (() => {
  const C = OrbitCore,
    key = "rpi-orbitarium-v1",
    e = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  let data = {
      version: 1,
      planets: [],
      assignments: [],
      excludedCalendar: [],
      centerOrders: {},
      config: {
        clientId:
          "438894651104-np5i0ss6dcfo20lstbtqlbbq4t1sk61p.apps.googleusercontent.com",
        calendar: "primary",
      },
    },
    query = "",
    timingFilter = "all",
    page = 0,
    mode = "solar",
    paused = false,
    message = "",
    blocked = false,
    frame = 0,
    candidates = [];
  let lectures = [];
  let removedCalendar = 0;
  try {
    const s = JSON.parse(StudioStorage.getItem(key) || "null");
    if (s) {
      lectures = Array.isArray(s.lectures) ? s.lectures.filter(l => l && typeof l.reflection === "string" && l.reflection.trim().length >= 100) : [];
      if (s.version !== 1 || !Array.isArray(s.planets)) throw Error();
      const excluded = [
        ...s.planets,
        ...(Array.isArray(s.assignments) ? s.assignments : []),
      ].filter((p) => p && p.source === "google" && !C.eligible(p));
      s.excludedCalendar = [
        ...(s.excludedCalendar || []),
        ...excluded.filter(
          (p) => !(s.excludedCalendar || []).some((a) => a.key === p.key),
        ),
      ];
      removedCalendar = new Set(excluded.map((p) => p.key)).size;
      data = {
        version: 1,
        preferences:s.preferences,
        planets: s.planets
          .map((p) => p && C.normalize(p, p.source, p.calendar))
          .filter(Boolean),
        excludedCalendar: Array.isArray(s.excludedCalendar)
          ? s.excludedCalendar
          : [],
        centerOrders: C.centerOrders(s.centerOrders,s.center),
        assignments: Array.isArray(s.assignments)
          ? s.assignments
              .filter(
                (a) =>
                  a &&
                  typeof a.key === "string" &&
                  typeof a.title === "string" &&
                  (a.source !== "google" || C.eligible(a)),
              )
              .map((a) => ({
                ...a,
                topic: String(a.topic || "Independent study"),
                due:
                  typeof a.due === "string" &&
                  Number.isFinite(Date.parse(a.due))
                    ? a.due
                    : "",
                completed: !!a.completed,
              }))
          : [],
        config: {
          clientId: String(
            s.config?.clientId ||
              "438894651104-np5i0ss6dcfo20lstbtqlbbq4t1sk61p.apps.googleusercontent.com",
          ),
          calendar: String(s.config?.calendar || "primary"),
        },
      };
    }
  } catch {
    blocked = true;
    message =
      "Saved galaxy could not be read. Export recovery data before importing a valid backup.";
  }
  let assignmentMode = "list",
    assignmentQuery = "",
    assignmentFilter = "all",
    month = new Date().getMonth(),
    year = new Date().getFullYear();
  const prefs=C.preferences(data.preferences);
  ({assignmentMode,assignmentQuery,assignmentFilter,month,year,mode,query,timingFilter,page}=prefs);
  paused=paused||!!prefs.paused;
  function savePreferences(){
    if(blocked)return;
    data.preferences=C.preferences({assignmentMode,assignmentQuery,assignmentFilter,month,year,mode,query,timingFilter,page,paused});
    StudioStorage.setItem(key,JSON.stringify(data));
  }
  // Count from the complete galaxy, before filtering or splitting into sectors.
  const moonOffsets=new WeakMap();
  const moonFor=(p,j)=>OrbitCompanions.moon(p,j,moonOffsets.get(p));
  function reconcileTiming() {
    // Preserve a completion and its chosen artwork even outside the reward window.
    const records=new Map(data.assignments.map(a=>[a.key,a]));
    const eligible=[];
    let offset=0;
    for(const p of data.planets){
      let a=records.get(p.key);
      if(!a){
        a={...p,due:p.dueAt||"",completed:true};
        data.assignments.push(a);
        records.set(p.key,a);
      }
      if(!a.completed)continue;
      const dueAt=a.datesEdited ? a.due || null : a.due || a.dueAt || p.dueAt;
      const completedAt=a.datesEdited ? a.completedAt : p.completedAt;
      const world=C.normalize({...p,dueAt,completedAt},p.source,p.calendar);
      if(!world)continue;
      a.planet=world;
      a.completedAt=world.completedAt;
      a.dueAt=world.dueAt;
      const count=C.moonCount(world);
      if(count!==null){
        moonOffsets.set(world,offset);
        offset+=count;
        eligible.push(world);
      }
    }
    data.planets=eligible;
    const changed=C.distribute(eligible);
    for(const p of eligible){
      const a=records.get(p.key);
      a.theme=p.theme;
      a.design=p.design;
    }
    for(const a of data.assignments)
      a.isLateSubmission=!!a.completed && C.timing(a.planet||a).status==="late";
    return changed;
  }
  const upgraded=reconcileTiming();
  lectures=C.lectureRecords(lectures,data.planets);
  data.lectures = lectures;
  function timingLabel(p) {
    const t = C.timing(p);
    const n=C.moonCount(p);
    if(n===null)return "Completed · Over 3 days late · No planet";
    return t.status === "late" ? n+" moon"+(n===1?"":"s") + (t.hours == null ? " (exact hours unknown)" : ` (+${t.hours < 0.1 ? "<0.1" : t.hours.toFixed(1)} hrs late)`)
      : t.status === "on-time" ? "On-time completion" : "Submission timing unknown";
  }
  const save = () => {
    data.lectures = lectures;
    reconcileTiming();
    if (blocked)
      throw Error("Recover your saved galaxy before making changes.");
    try {
      StudioStorage.setItem(key, JSON.stringify({...data, lectures}));
      if(window.Lab?.discover)queueMicrotask(Lab.discover);
    } catch {
      throw Error(
        "Storage is full or unavailable. Export your galaxy before leaving.",
      );
    }
  };
  if (removedCalendar||upgraded) {
    try {
      save();
      if(removedCalendar)message = `Archived ${removedCalendar} untagged calendar records. Only [ASSIGNMENT] and [DEADLINE] calendar titles are imported.`;
    } catch (err) {
      message = err.message;
    }
  }
  const cycleNote=`Each group of ${C.cycleSize} planets uses every design once. Choosing a used design swaps artwork within that group.`;
  const options = () =>
    Object.entries(C.themes)
      .map(([k, v]) => `<option value="${k}">${e(v.realm ? v.realm+" · "+v.name : v.name)}</option>`)
      .join("");
  const catalogue = {
    blackhole:["Singularity-0","Supermassive black hole","The dead sector has a sunrise that never ends. Light from the far side of Singularity-0 bends over the abyss and returns as two amber arcs. A ship skimming the bright inner edge can lose a year at home before its coffee cools."],
    binary:["Twin-Solis","Binary stars","Azurea, the blue giant, and Ignis, its crimson companion, trade hot gas across a braided bridge of plasma. When their magnetic fields meet, every west-facing window in the system catches a second twilight in blue and gold."],
    quasar:["Quasar-X9","Relativistic quasar","Two cyan jets cut through the violet accretion disk of Quasar-X9. A pilot lost in the dust can take a bearing from either jet. The light reaching the outer docks today began its journey before those docks had a name."],
    pulsar:["Pulse-77","Millisecond pulsar","This city-sized remnant packs more mass than a sun into a sphere of spinning neutron matter. As its beams sweep past, a radio tick reaches every receiver in the sector. Even the oldest freighters still set their clocks by Pulse-77."],
    sun:["Helios-Forge","Dyson-ring star","An ancient network of gunmetal collectors circles a golden star. Each blue light crossing the trusses marks a packet of energy bound for a research outpost. The collectors have outlived their builders, yet every morning the grid wakes on schedule."],
    nebula:["Prism-Remnant","White dwarf and planetary nebula","The white ember inside Prism-Remnant once filled this sky. Its discarded atmosphere now expands in turquoise, pink and violet shells. Each luminous ripple tells astronomers when another layer of the old giant slipped free."],
    red:["Hyperion-Red","Red supergiant","Gold breaks through the crimson surface in enormous boiling cells. Coronal loops rise above them like bridges, bright enough to cast shadows across the outer moons. Outpost crews keep a continuous watch for the first signs of collapse."],
    rift:["Rift-Zero","Spacetime wormhole","Survey lines bend into a lime and violet spiral near Rift-Zero. No probe has mapped the far aperture. Last night a receiver picked up a perfect copy of tomorrow’s dispatch, signed by a station that was never built."]
  };
  const sequence=C.centerTypes;
  const centers={auto:"Reset this 8-sector cycle",...Object.fromEntries(sequence.map(k=>[k,catalogue[k][0]+" · "+catalogue[k][1]]))};
  function centerType(){
    return C.centerAt(data.centerOrders,page);
  }
  function inspectCenter(source){
    const type=centerType(),[name,kind,story]=catalogue[type];
    modal(name,`<div class="surface stellar"><img alt="${kind}" src="core-${type}.png"></div>
      <div class="survey-line"><strong>${kind}</strong><button type="button" class="scene-fx">FX</button></div>
      <p>${story}</p>`);
    window.OrbitMotion.viewer(document.getElementById("orbit-dialog"),null,type);
    visit("center", source,null,null,{type,name,realm:kind});
  }
  function setCenter(v) {
    if (!Object.hasOwn(centers,v)) return;
    C.swapCenter(data.centerOrders,page,v);
    message=v==="auto"?"Center order restored for this cycle.":"Center updated. Each of these eight sectors has a different center.";
    try {
      save();
      render();
    } catch (err) {
      message = err.message;
    }
  }
  function view() {
    return `<section class="orbitarium"><header class="orbit-head"><span class="orbit-kicker">MISSION CONTROL / YOUR COMPLETION COSMOS</span><h1 id="main-heading" tabindex="-1">ORBITARIUM<span class="blink">_</span></h1><p>Explore your assignments, their moons and your skill satellites.</p><div class="orbit-actions"><button onclick="Orbitarium.addForm()">＋ Forge a planet</button><button onclick="Orbitarium.lectureForm()">＋ Lecture attended</button><button onclick="Orbitarium.syncForm()">↻ Assignments & calendar</button><button onclick="Orbitarium.importForm()">⇧ Import completions</button><button onclick="Orbitarium.exportData()">⇩ Backup galaxy</button></div></header>${window.StudyConsistency?.card() || ""}<div class="orbit-hud"><b>${data.planets.length} WORLDS DISCOVERED</b><span>LOCAL LOG · PRIVATE ON THIS DEVICE</span></div><p id="orbit-status" role="status">${e(message)}</p><div class="orbit-tools"><label>Search galaxy<input id="orbit-search" type="search" value="${e(query)}" oninput="Orbitarium.search(this.value)" placeholder="Assignment, course, planet…"></label><button onclick="Orbitarium.mode()">${mode === "solar" ? "▦ Galaxy grid" : "◎ Solar system"}</button><button onclick="Orbitarium.pause()">${paused ? "▶ Resume orbits" : "Ⅱ Pause orbits"}</button></div><label>Galaxy center<select id="galaxy-center" onchange="Orbitarium.setCenter(this.value)">${Object.entries(
      centers,
    )
      .map(
        ([v, label]) =>
          `<option value="${v}" ${centerType() === v ? "selected" : ""}>${label}</option>`,
      )
      .join(
        "",
      )}</select></label><label>Submission timing<select onchange="Orbitarium.timingFilter(this.value)">${[["all","All worlds"],["on-time","On-time"],["late","Late (Moon)"],["unknown","Timing unknown"]].map(([v,l])=>`<option value="${v}" ${timingFilter===v ? "selected" : ""}>${l}</option>`).join("")}</select></label><p class="moon-legend">Six moon terrains, 30 satellite configurations and eight centers cycle independently across sectors. Changing a center swaps it within its group of eight.</p><p class="moon-legend">One moon per started day late, up to three. After three days, your work stays in Assignments without a planet. Date-only entries use Eastern days. Unknown timing earns no moons.</p><div id="orbit-results"></div><p class="orbit-foot">A permanent record of effort. Fictional worlds, real accomplishments.<br>Calendar sync is read-only. A past due date or “confirmed” event is never proof of completion.</p><dialog id="orbit-dialog" class="orbitarium orbit-dialog" aria-labelledby="orbit-dialog-title"></dialog></section>`;
  }
  function list() {
    const text=query.trim().toLowerCase();
    return data.planets.filter(p=>{
      if(timingFilter!=="all" && C.timing(p).status!==timingFilter)return false;
      if(!text)return true;
      const w=C.world(p);
      return [p.title,p.topic,w.name,w.realm,C.themes[p.theme].name].join(" ").toLowerCase().includes(text);
    });
  }
  function results() {
    cancelAnimationFrame(frame);
    const el = document.getElementById("orbit-results");
    if (!el) return;
    const all = list();
    const fleet=window.SkillStudio?.completed()||[];
    const sectors=sectorCount(fleet);
    page = Math.min(page,sectors-1);
    const picker=document.getElementById("galaxy-center");
    if(picker)picker.value=centerType();
    const cap=C.sectorLimits.satellites;
    const stations=fleet.slice(page*cap,(page+1)*cap);
    const signals=lectures.map((l,i)=>({l,i})).filter(({l})=>l.sector===page);
    const ps = all.slice(page * 24, (page + 1) * 24);
    el.innerHTML = `<div class="orbit-sector"><button onclick="Orbitarium.page(-1)" ${page === 0 ? "disabled" : ""}>← Sector</button><span>SECTOR ${page + 1} / ${sectors} · ${ps.length}/24 planets · ${stations.length}/${cap} satellites · ${signals.length}/${C.sectorLimits.lectures} lectures</span><button onclick="Orbitarium.page(1)" ${page+1>=sectors ? "disabled" : ""}>Sector →</button></div>${mode === "solar" ? '<div class="orbit-space"><canvas id="orbit-canvas" width="1000" height="620" aria-label="Animated solar system. Use the lecture log and planet buttons below to explore."></canvas><div class="space-caption">' + e(catalogue[centerType()][0].toUpperCase()) + "</div></div>" : ""}${!ps.length && (query || timingFilter !== "all") ? '<div class="orbit-empty"><strong>NO WORLDS FOUND</strong><p>Try another assignment, course name or timing filter.</p></div>' : !ps.length && !stations.length && !signals.length ? '<div class="orbit-empty"><strong>UNCHARTED SPACE</strong><p>Finish something, then forge your first planet.<br>No sample achievements are counted as yours.</p><button onclick="Orbitarium.addForm()">＋ Log a completed assignment</button></div>' : ""}<button class="core-link" type="button" onclick="Orbitarium.inspectCenter(this)">✦ Explore ${e(catalogue[centerType()][0])} →</button>${lectureLog(signals)}<div class="planet-grid ${mode === "solar" ? "compact" : ""}">${ps.map((p, i) => `<button style="--sector:${window.Arcade?.color(p.topic)||'inherit'}" class="planet-card ${p.isLateSubmission ? "planet--late" : ""}" title="${e(timingLabel(p))}" onclick="Orbitarium.open(${page * 24 + i},this)">${C.sprite(p)}<span><b>${e(C.world(p).name)}</b><small>${e(p.title)}</small><em>${e(C.themes[p.theme].name)} / ${e(p.topic)}</em><small class="moon-label">${e(timingLabel(p))}</small></span></button>`).join("")}</div>${window.SkillStudio?.satellites(stations)||""}`;
    window.OrbitMotion?.portraits(el);
    window.OrbitCompanions?.cards();
    if (mode === "solar") animate(ps,signals,stations);
  }
  let orbitTime=0;
  function animate(ps,signals,skillFleet) {
    const arcade=document.documentElement?.dataset?.theme==="arcade";
    const reduced=["minimal","off"].includes(document.documentElement?.dataset?.fx);
    const still=paused||reduced;
    const toggle=document.querySelector?.('[onclick="Orbitarium.pause()"]');
    if(toggle){
      toggle.disabled=reduced;
      toggle.textContent=reduced?"Motion limited by FX":paused?"▶ Resume orbits":"Ⅱ Pause orbits";
    }
    const canvas = document.getElementById("orbit-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d"),
      counts=ps.map(C.moonCount), worlds=ps.map(C.world), portraits=[],
      sprites = worlds.map((w) => {
        const image = new Image();
        image.src=w.src;
        return image;
      });

    let t = orbitTime,
      last = -100,
      positions = [], moonPositions=[], satellitePositions = [], signalPositions=[];
    const stars=Array.from({length:170},(_,i)=>{
      const n=C.hash("star"+i);
      return {x:n%1000,y:(n>>>10)%620,size:i%4?2:3,color:i%3?"#8399c6":"#d6ecff",
        phase:n%628/100,rate:.72+(n>>>21)%145/100};
    });
    const type=centerType();
    function redraw(){
      if(still&&canvas.isConnected){
        cancelAnimationFrame(frame);
        last=-100;
        frame=requestAnimationFrame(draw);
      }
    }
    const moons=ps.map((p,i)=>Array.from({length:counts[i]},(_,j)=>moonFor(p,j)));
    const core=window.OrbitMotion.center(type,104,redraw);
    function draw(now) {
      if (!canvas.isConnected) return;
      if (now - last < 33) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const delta=last<0?0:Math.min(90,now-last);
      last=now;
      if(!still&&!document.hidden)orbitTime=t+=delta*.000072;
      ctx.fillStyle = "#060713";
      ctx.fillRect(0, 0, 1000, 620);
      for(const star of stars){
        const wave=Math.sin(star.phase+t/.072*star.rate);
        ctx.globalAlpha=still?.63:.22+.76*((1+wave)/2)**2;
        ctx.fillStyle=star.color;
        ctx.fillRect(star.x,star.y,star.size,2);
      }
      ctx.globalAlpha=1;
      ctx.save();
      if(arcade&&!still){ctx.setLineDash([6,10]);ctx.lineDashOffset=-t*40}
      ctx.strokeStyle = arcade?"#36516e":"#29314c";
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        ctx.ellipse(500, 310, 85 + r * 84, 40 + r * 49, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      moonPositions=[];
      const size=type==="binary"||type==="blackhole"?148:126;
      ctx.imageSmoothingEnabled=false;
      ctx.save();
      ctx.globalCompositeOperation="lighten";
      ctx.drawImage(core(t*11),500-size/2,310-size/2,size,size);
      ctx.restore();
      ps.forEach((p, i) => {
        let ring = Math.floor(i / 6) + 1,
          angle =
            ((i % 6) * Math.PI) / 3 +
            (ring%2)*Math.PI/6 + (worlds[i].seed % 100) / 760 +
            t / (ring * 0.8);
        let x = 500 + Math.cos(angle) * (85 + ring * 84),
          y = 310 + Math.sin(angle) * (40 + ring * 49);
        ctx.imageSmoothingEnabled = false;
        if (sprites[i].complete && sprites[i].naturalWidth) {
          if(!portraits[i]){
            const tile=document.createElement("canvas");
            tile.width=tile.height=58;
            const g=tile.getContext("2d");
            if(worlds[i].flip){g.translate(58,0);g.scale(-1,1)}
            g.filter="hue-rotate("+worlds[i].hue+"deg)";
            g.drawImage(sprites[i],0,46,654,654,0,0,58,58);
            g.filter="none";
            g.globalCompositeOperation="destination-in";
            const fade=g.createRadialGradient(29,29,20,29,29,30);
            fade.addColorStop(0,"black");fade.addColorStop(1,"transparent");
            g.fillStyle=fade;g.fillRect(0,0,58,58);
            portraits[i]=window.OrbitMotion.spin(tile,worlds[i]);
          }
          const r=counts[i]?23:29;
          ctx.drawImage(portraits[i](t/.072), x-r,y-r,r*2,r*2);
        }
        if(counts[i]){
          ctx.save();
          ctx.strokeStyle="#e5ac7266";
          ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(x,y,37,0,Math.PI*2);ctx.stroke();ctx.restore();
          for(let j=0;j<counts[i];j++){
            const phase=t*7+C.hash(p.key)+Math.PI*2*j/counts[i];
            moonPositions.push({...moons[i][j],i,j,x:x+37*Math.cos(phase),y:y+37*Math.sin(phase)});
          }
        }
        positions[i] = { x, y };
      });
      satellitePositions = window.SkillStudio?.drawSatellites(ctx,t,skillFleet) || [];
      for(const m of moonPositions)OrbitCompanions.sprite(ctx,m,m.x,m.y,t*11);
      signalPositions=signals.map(({l,i})=>({...drawSignal(ctx,l,i,t),l,i}));
      // Reserve room for nearby worlds, moons, lecture markers and the core.
      const labels=[];
      ctx.font="600 13px system-ui";
      ctx.textAlign="center";
      positions.forEach(({x,y},i)=>{
        const name=worlds[i].name;
        const half=Math.min(62,ctx.measureText(name).width/2)+4;
        const cx=Math.max(half,Math.min(1000-half,x));
        const offset=counts[i]?55:41;
        for(const cy of [y+offset,y-offset]){
          if(cy<12||cy>608||Math.abs(cx-500)<half+76&&Math.abs(cy-310)<69)continue;
          const overlaps=(p,r)=>Math.abs(cx-p.x)<half+r&&Math.abs(cy-p.y)<r+9;
          if(moonPositions.some(p=>overlaps(p,9))||positions.some((p,j)=>j!==i&&overlaps(p,29))||signalPositions.some(p=>overlaps(p,11))||satellitePositions.some(p=>overlaps(p,15)))continue;
          if(labels.some(p=>Math.abs(p.x-cx)<p.half+half&&Math.abs(p.y-cy)<19))continue;
          labels.push({x:cx,y:cy,half});
          ctx.fillStyle=arcade?window.Arcade.color(ps[i].topic):"#d6ecff";
          ctx.fillText(name,cx,cy+4,124);
          break;
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    }
    sprites.forEach(img=>{img.onload=redraw});
    frame=requestAnimationFrame(draw);
    // Resolve on demand, including after a change of FX recreates the map.
    canvas.locateBody = (kind,id,j) => {
      const i = id - page*24;
      let pos, width;
      if (kind === "planet") {
        pos = positions[i];
        width = counts[i] ? 46 : 58;
      } else if (kind === "moon") {
        pos = moonPositions.find(m => m.i === i && m.j === j);
        width = 16;
      } else if (kind === "station") {
        pos = satellitePositions.find(s => s.id === id);
        width = 36;
      } else if (kind === "center") {
        pos = {x:500,y:310};
        width = 126;
      } else {
        pos = signalPositions.find(s => s.i === id);
        width = 22;
      }
      if (!pos) return null;
      const r = canvas.getBoundingClientRect();
      return {x:r.left+pos.x*r.width/canvas.width, y:r.top+pos.y*r.height/canvas.height,
        width:width*r.width/canvas.width};
    };
    function hit(ev){
      const r=canvas.getBoundingClientRect(),x=(ev.clientX-r.left)*1000/r.width,y=(ev.clientY-r.top)*620/r.height;
      let best, distance=Infinity;
      function candidate(pos,radius,title,action){
        const d=Math.hypot(pos.x-x,pos.y-y);
        if(d<radius&&d<distance){best={title,action};distance=d}
      }
      moonPositions.forEach(pos=>candidate(pos,15,pos.name+" · "+ps[pos.i].title,()=>openMoon(page*24+pos.i,pos.j)));
      signalPositions.forEach(pos=>candidate(pos,22,pos.l.title+" · "+pos.l.date,()=>lecture(pos.i)));
      positions.forEach((pos,i)=>candidate(pos,30,worlds[i].name+" · "+ps[i].title+" — "+timingLabel(ps[i]),()=>open(page*24+i)));
      satellitePositions.forEach(pos=>candidate(pos,25,pos.title,()=>SkillStudio.openSatellite(pos.id)));
      candidate({x:500,y:310},60,catalogue[type][0],inspectCenter);
      return best;
    }
    canvas.onmousemove=ev=>{
      const target=hit(ev);
      canvas.title=target?.title||"";
      canvas.style.cursor=target?"pointer":"default";
    };
    canvas.onclick=ev=>hit(ev)?.action();
  }
  function visit(kind, source, id, j, world) {
    if (kind!=="planet" && window.ObjectFlight) world=ObjectFlight.describe(kind,world);
    window.StudioMotion?.land(kind, () => {
      if (source?.isConnected) {
        const rect = (source.querySelector("canvas,svg,img") || source).getBoundingClientRect();
        return {x:rect.left+rect.width/2,y:rect.top+rect.height/2,width:Math.min(rect.width,rect.height)};
      }
      return document.getElementById("orbit-canvas")?.locateBody?.(kind,id,j);
    },world);
  }
  function modal(title, html) {
    window.StudioMotion?.resetVisit();
    window.OrbitMotion?.clear();
    const d = document.getElementById("orbit-dialog"),
      previous = document.activeElement;
    if (!d.open) d.onclose = () => previous?.isConnected && previous.focus();
    d.innerHTML = `<div class="dialog-top"><h2 id="orbit-dialog-title">${e(title)}</h2><button onclick="document.getElementById('orbit-dialog').close()" aria-label="Close dialog">✕</button></div>${html}`;
    d.scrollTop=0;
    if(!d.open)d.showModal();
  }
  function addForm() {
    modal(
      "FORGE A NEW WORLD",
      `<form id="planet-form"><label>Completed assignment<input name="title" required maxlength="180" placeholder="e.g. Related rates problem set"></label><label>Course or topic<input name="topic" required maxlength="120" placeholder="Calculus I"></label><label>Completion date<input name="completedAt" type="date" required max="${new Date().toLocaleDateString("en-CA")}" value="${new Date().toLocaleDateString("en-CA")}"></label><label>Due date (optional)<input name="due" type="date"></label><label>Planet theme<select name="theme"><option value="auto">Automatic · all worlds</option>${options()}</select></label><small>${cycleNote}</small><label>Captain’s log<textarea name="notes" maxlength="2000" placeholder="What did you learn?"></textarea></label><label class="check"><input type="checkbox" required> I completed this assignment.</label><button type="submit">Save completion</button><p id="orbit-form-status" role="status"></p></form>`,
    );
    document.getElementById("planet-form").onsubmit = (ev) => {
      ev.preventDefault();
      try {
        const raw = Object.fromEntries(new FormData(ev.target));
        const p = C.normalize({
          ...raw,
          id: crypto.randomUUID(),
          completed: true,
        });
        data.planets = C.merge(data.planets, [p]);
        data.assignments.push({ ...p, due: p.dueAt || "", planet: p });
        if(Object.hasOwn(C.themes,raw.theme)){
          reconcileTiming();
          C.chooseDesign(data.planets,data.planets.find(q=>q.key===p.key),raw.theme);
        }
        save();
        window.StudyConsistency?.record("mission",p.key);
        document.getElementById("orbit-dialog").close();
        message = C.moonCount(p)===null ? "Saved in Assignments · Over three days late, no planet earned." : "A new world has joined your galaxy.";
        render();
      } catch (err) {
        document.getElementById("orbit-form-status").textContent = err.message;
      }
    };
  }
  function editDates(i) {
    const a=data.assignments[i]; if(!a)return;
    const local=v=>{if(!v)return ""; if(v.length===10)return v+"T23:59";const d=new Date(v);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
    modal("EDIT ASSIGNMENT DATES",`<form id="date-form"><p>Times use your device timezone. These edits stay in this app and survive calendar refreshes. A submission date records your reported submission.</p><label>Due date and time<input name="due" type="datetime-local" value="${e(local(a.due || a.dueAt))}"></label><label>Submission date and time<input name="submitted" type="datetime-local" value="${e(local(a.planet?.completedAt || a.completedAt))}"></label><button>Save dates</button><p id="date-error" role="status"></p></form>`);
    document.getElementById("date-form").onsubmit=ev=>{ev.preventDefault();try{
      const f=new FormData(ev.target), due=f.get("due"), submitted=f.get("submitted");
      const dueAt=due?new Date(due).toISOString():null, completedAt=submitted?new Date(submitted).toISOString():null;
      a.due=dueAt || "";a.dueAt=dueAt;a.completedAt=completedAt;a.datesEdited=true;
      if(a.planet)a.planet={...a.planet,dueAt,completedAt};
      if(a.completed){
        const p=C.normalize({...a,...a.planet,completed:true,submittedAt:null,due:dueAt,dueAt,completedAt},a.source,a.calendar);
        if(p)data.planets=C.merge(data.planets,[p]);
      }
      save();document.getElementById("orbit-dialog").close();render();
    }catch(err){document.getElementById("date-error").textContent=err.message;}};
  }
  const markers=["Comet","Star","Asteroid","Pulsar"];
  // i is the original log position, before sector filtering or newest-first display.
  const markerIndex=i=>i%markers.length;
  function sectorCount(fleet=window.SkillStudio?.completed()||[]){
    return lectures.reduce((n,l)=>Math.max(n,l.sector+1),Math.max(1,Math.ceil(fleet.length/C.sectorLimits.satellites),Math.ceil(data.planets.length/24)));
  }
  function sectorSelect(selected,auto=false){
    return `<label>Home sector<select name="sector">${auto?`<option selected value="auto">Automatic · Sector ${C.lectureSlot(lectures)+1}</option>`:""}${Array.from({length:sectorCount()},(_,i)=>`<option value="${i}" ${selected===i?"selected":""}>Sector ${i+1}</option>`).join("")}</select></label>`;
  }
  function lectureLog(rows){
    if(!rows.length)return "";
    return `<details class="lecture-log"><summary>Lecture signals · ${rows.length} in sector ${page+1}</summary><p>Lecture rewards repeat in this order — comet, star, asteroid, pulsar.</p><div>${rows.slice().reverse().map(({l,i})=>`<button onclick="Orbitarium.lecture(${i},this)"><b>${markers[markerIndex(i)]} · ${e(l.date)}</b>${e(l.title)}</button>`).join("")}</div></details>`;
  }
  function lecture(i,source){
    const l=lectures[i];
    if(!l)return;
    modal(l.title,`<canvas class="signal-badge" width="60" height="36" aria-hidden="true"></canvas><p class="signal-type">${markers[markerIndex(i)]} · Sector ${l.sector+1} · ${e(l.date)}</p>
      <h3>What I learned</h3><p class="reflection">${e(l.reflection)}</p>
      <form id="move-lecture">${sectorSelect(l.sector)}<button>Save sector</button><p role="status"></p></form>`);
    const badge = document.querySelector("#orbit-dialog .signal-badge");
    drawSignal(badge.getContext("2d"),l,i,0,{x:36,y:19});
    visit(markers[markerIndex(i)].toLowerCase(), source, i,null,{name:l.title,seed:C.hash(l.id),realm:"Lecture "+markers[markerIndex(i)]});
    document.getElementById("move-lecture").onsubmit=ev=>{
      ev.preventDefault();
      const old=l.sector;
      l.sector=C.lectureSlot(lectures,Number(ev.target.elements.sector.value),l);
      try{save()}catch(err){l.sector=old;ev.target.querySelector("p").textContent=err.message;return}
      showSector(l.sector);
    };
  }
  function showSector(n){
    page=n; query=""; timingFilter="all";
    savePreferences();
    document.getElementById("orbit-dialog").close();
    render();
  }
  function lectureForm(){
    modal("Lecture attended",`<form id="lecture-form">
      <label>Course / lecture title<input name="title" required maxlength="180" pattern=".*[^ ].*"></label>
      <label>Date attended<input name="date" type="date" required></label>
      ${sectorSelect(-1,true)}
      <label>What was taught and what you learned (100 characters minimum)<textarea name="reflection" required minlength="100" maxlength="4000"></textarea></label>
      <label class="check"><input type="checkbox" required>I actually attended this lecture.</label>
      <button>Add to my sky</button><p id="lecture-error" role="status"></p></form>
      <details><summary>All lecture records · ${lectures.length}</summary>${lectures.map((l,i)=>`<button onclick="Orbitarium.lecture(${i},this)">Sector ${l.sector+1} · ${e(l.date)} · ${e(l.title)}</button>`).reverse().join("")}</details>`);
    document.getElementById("lecture-form").onsubmit=ev=>{
      ev.preventDefault();
      const f=Object.fromEntries(new FormData(ev.target)),error=document.getElementById("lecture-error");
      if(!f.title.trim()||f.reflection.trim().length<100){error.textContent="Include a title and at least 100 characters of reflection, excluding surrounding spaces.";return}
      const sector=C.lectureSlot(lectures,f.sector==="auto"?0:Number(f.sector));
      lectures.push({...f,sector,reflection:f.reflection.trim(),id:crypto.randomUUID()});
      try{save()}catch(err){lectures.pop();error.textContent=err.message;return}
      showSector(sector);
    };
  }
  function drawSignal(ctx,l,i,t,at){
    const seed=C.hash(l.id),kind=markerIndex(i);
    const x=at?.x ?? 25+((seed%950+t*(14+seed%25))%950),y=at?.y ?? 25+(((seed>>>10)%570+t*(5+seed%9))%570);
    ctx.save();ctx.translate(Math.round(x),Math.round(y));
    const c=["#5ddaff","#ffcf5a","#dc9669","#e29aff"][kind];
    const rect=(a,b,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(a,b,w,h)};
    ctx.shadowColor="#101832";ctx.shadowBlur=4;
    if(kind===2){
      rect(-9,-5,17,12,"#84516a");rect(-6,-9,12,18,"#a87162");rect(-8,-6,12,7,c);rect(-5,-8,7,4,"#ffd196");rect(1,-3,4,4,"#704459");rect(-5,3,4,3,"#542e49");
    }else{
      if(kind===0)for(let j=1;j<6;j++)rect(-6*j,-3*j-3,7,8-j,"#42cdff"+(240-36*j).toString(16));
      if(kind===3){ctx.rotate(Math.PI/4);rect(-16,-1,32,2,c)}
      const r=kind===1?13:8;
      rect(-2,-r,4,2*r,c);rect(-r,-2,2*r,4,c);rect(-5,-5,10,10,c);rect(-3,-3,6,6,"#fffdea");
    }
    ctx.restore();
    return {x,y};
  }
  function moonLinks(p,i){
    if(!p.isLateSubmission)return "";
    return `<div class="moon-links">${Array.from({length:C.moonCount(p)},(_,j)=>
      `<button type="button" onclick="Orbitarium.openMoon(${i},${j})">☾ ${j+1} · ${e(moonFor(p,j).name)}</button>`).join("")}</div>`;
  }
  function survey(body,label,bio,details){
    modal(body.name,`<div class="surface stellar"></div><div class="survey-line"><span>${e(label)}</span><button type="button" class="scene-fx">FX</button></div><section class="world-story"><p>${e(bio)}</p></section>${details}`);
    OrbitMotion.viewer(document.getElementById("orbit-dialog"),null,null,body);
  }
  function openMoon(i,j){
    const p=list()[i];
    if(!p||!Number.isInteger(j)||j<0||j>=C.moonCount(p))return;
    const m=moonFor(p,j),parent=C.world(p).name;
    survey(m,m.terrain+" moon · "+(j+1)+" of "+C.moonCount(p)+" around "+parent,m.bio,
      `<h3>${e(p.title)}</h3><p>${e(p.topic)} · Day ${j+1} late<br>Due: ${e(dueLabel(p.dueAt))}<br>Submitted: ${e(dueLabel(p.completedAt))}</p><button onclick="Orbitarium.open(${i})">← Return to ${e(parent)}</button>`);
    visit("moon",null,i,j,{...m,realm:m.terrain+" moon"});
  }
  function showStation(item,index,b,completed,source){
    survey({kind:"station",index,name:b.name},"Research satellite · Skill unlocked",b.bio,
      `<h3>${e(item.title)}</h3><p>Completed ${e(new Date(completed).toLocaleDateString())}</p><button onclick="go('skills')">Skills & Certifications →</button>`);
    visit("station",source,item.id,null,{index,name:b.name,realm:"Research satellite"});
  }
  function open(i, source) {
    const p = list()[i];
    if (!p) return;
    const w = C.world(p);
    modal(
      w.name,
      `<div class="planet-profile ${p.isLateSubmission ? "planet--late" : ""}"><div class="surface"><img src="${w.src}" alt="${e(w.alt)}" style="filter:hue-rotate(${w.hue}deg);transform:scaleX(${w.flip?-1:1})"></div><div class="survey-line"><span>${e(w.realm)} · ${e(C.themes[p.theme].name)} / Surface survey</span><button type="button" class="scene-fx">FX</button></div></div>${moonLinks(p,i)}${window.Lab?.settlement(p)||''}<section class="world-story">${w.bio.split("\n\n").map(text=>`<p>${e(text)}</p>`).join("")}</section><h3>${e(p.title)}</h3><p>${e(p.topic)}</p><p>Completed: ${e(p.completedAt?.slice(0, 10) || "Date not recorded")}<br>Due: ${e(dueLabel(p.dueAt))}<br>Source: ${e(p.source)}</p><p class="moon-label">${e(timingLabel(p))}</p><button onclick="Orbitarium.editDates(${data.assignments.findIndex(a => a.key === p.key)})">Edit due / submission dates</button><p>${e(p.notes)}</p><label>Change world theme<select id="planet-theme">${options()}</select></label><small>${cycleNote}</small><button id="save-theme">Save theme</button>`,
    );
    window.OrbitMotion?.viewer(document.getElementById("orbit-dialog"),w);
    visit("planet",source,i,null,w);
    document.getElementById("planet-theme").value = p.theme;
    document.getElementById("save-theme").onclick = () => {
      try {
        const other=C.chooseDesign(data.planets,p,document.getElementById("planet-theme").value);
        message=other?"Swapped designs with "+C.world(other).name+". Assignments and moons stayed in place.":"World design saved.";
        const a = data.assignments.find((a) => a.key === p.key);
        if (a) a.planet = { ...p };
        save();
        document.getElementById("orbit-dialog").close();
        render();
      } catch (err) {
        message = err.message;
        document.getElementById("orbit-dialog").close();
        render();
      }
    };
  }
  function importForm() {
    modal(
      "IMPORT COMPLETION LOG",
      `<p>Import a galaxy backup or a JSON completion log from your study calendar or academic-deadline chat. Existing IDs merge without duplicate planets. Only explicit completions are accepted.</p><label>JSON file<input id="orbit-file" type="file" accept=".json,application/json"></label><p id="orbit-import-status" role="status"></p>`,
    );
    document.getElementById("orbit-file").onchange = async (ev) => {
      try {
        const f = ev.target.files[0];
        if (!f || f.size > 10000000)
          throw Error("Choose a JSON file under 10 MB.");
        const raw = JSON.parse(await f.text()),
          items = Array.isArray(raw) ? raw : raw.planets || raw.assignments;
        if (!Array.isArray(items) || items.length > 20000)
          throw Error(
            "Expected an assignments or planets array (up to 20,000).",
          );
        const incoming = items
          .map((p) =>
            C.normalize(p, p.source || "import", p.calendar || "primary"),
          )
          .filter(Boolean);
        const records=C.lectureRecords(raw.lectures,incoming);
        if (!incoming.length && !raw.assignments?.length && !records.length)
          throw Error(
            "No explicit completed assignments with IDs and titles found.",
          );
        if(raw.version===1&&raw.centerOrders)
          data.centerOrders={...data.centerOrders,...C.centerOrders(raw.centerOrders)};
        data.planets = C.merge(data.planets, incoming);
        if (Array.isArray(raw.assignments)) {
          for (const a of raw.assignments) {
            if (
              a &&
              typeof a.key === "string" &&
              typeof a.title === "string" &&
              (a.source !== "google" || C.eligible(a))
            ) {
              const i = data.assignments.findIndex((x) => x.key === a.key);
              if (i < 0) data.assignments.push(a);
              else data.assignments[i] = a;
            }
          }
        }
        for (const p of incoming)
          if (!data.assignments.some((a) => a.key === p.key))
            data.assignments.push({ ...p, due: p.dueAt || "", planet: p });
        data.planets = data.planets.filter(
          (p) => !data.assignments.some((a) => a.key === p.key && !a.completed),
        );
        lectures=C.lectureRecords([...lectures,...records],data.planets);
        blocked = false;
        save();
        document.getElementById("orbit-dialog").close();
        message = `Merged ${incoming.length} completions and ${records.length} lectures. Repeated IDs stay one planet.`;
        render();
      } catch (err) {
        document.getElementById("orbit-import-status").textContent =
          err.message;
      }
    };
  }
  function exportData() {
    const value = blocked
        ? StudioStorage.getItem(key)
        : JSON.stringify(data, null, 2),
      url = URL.createObjectURL(
        new Blob([value], { type: "application/json" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "orbitarium-backup.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function syncForm() {
    modal(
      "CALENDAR UPLINK",
      `<p>Only calendar titles beginning with <b>[ASSIGNMENT]</b> or <b>[DEADLINE]</b> are imported (case-insensitive). Tags alone do not mean completed: mark the assignment complete to create its planet. No calendar events are edited.</p><details><summary>First-time Google setup</summary><p>A Google OAuth web client is required. Enable Calendar API in your Google Cloud project; add this website’s origin to Authorized JavaScript origins. This is a client ID, never a client secret.</p><label>OAuth client ID<input id="google-client" value="${e(data.config.clientId)}" placeholder="…apps.googleusercontent.com"></label></details><label>Calendar ID<input id="google-calendar" value="${e(data.config.calendar)}"></label><div class="orbit-tools"><label>From<input id="google-from" type="date" value="${new Date(Date.now() - 90 * 86400000).toLocaleDateString("en-CA")}"></label><label>Through<input id="google-to" type="date" value="${new Date(Date.now() + 90 * 86400000).toLocaleDateString("en-CA")}"></label></div><button id="google-connect">Connect & fetch assignments</button><button onclick="OrbitCalendar.disconnect();document.getElementById('uplink-status').textContent='Disconnected. Saved planets remain.'">Disconnect Google</button><p id="uplink-status" role="status">Not connected in this session.</p><label>Search assignments or courses<input type="search" id="assignment-search" oninput="Orbitarium.calendarResults()" placeholder="Chapter, course, assignment…"></label><p>Untagged lectures and reminders are excluded. Only mark work you actually completed. Dates below are calendar dates, not proof of submission. Blackboard updates depend on Google’s subscription refresh.</p><div id="calendar-candidates"></div><p class="small">Chat completion records are imported separately. This website cannot read your chats automatically.</p>`,
    );
    document.getElementById("google-connect").onclick = async () => {
      const status = document.getElementById("uplink-status"),
        button = document.getElementById("google-connect");
      button.disabled = true;
      try {
        data.config = {
          clientId: document.getElementById("google-client").value.trim(),
          calendar:
            document.getElementById("google-calendar").value.trim() ||
            "primary",
        };
        const from = document.getElementById("google-from").value,
          to = document.getElementById("google-to").value;
        if (!from || !to || from > to)
          throw Error("Choose a valid date range.");
        save();
        status.textContent = "Waiting for Google sign-in…";
        await OrbitCalendar.connect(data.config.clientId);
        status.textContent = "Fetching calendar pages…";
        const fetched = await OrbitCalendar.events(
            data.config.calendar,
            from,
            to,
          ),
          events = fetched.filter(C.eligible);
        const excludedIds = new Set(
          fetched.filter((p) => !C.eligible(p)).map((p) => p.id),
        );
        const removed = data.assignments.filter(
          (a) =>
            a.source === "google" &&
            a.calendar === data.config.calendar &&
            excludedIds.has(a.id),
        );
        data.excludedCalendar.push(
          ...removed.filter(
            (a) => !data.excludedCalendar.some((x) => x.key === a.key),
          ),
        );
        const removedKeys = new Set(removed.map((a) => a.key));
        data.assignments = data.assignments.filter(
          (a) => !removedKeys.has(a.key),
        );
        data.planets = data.planets.filter((p) => !removedKeys.has(p.key));
        const done = events
          .map((p) => C.normalize(p, "google", data.config.calendar))
          .filter(Boolean);
        for (const ev of events) {
          if (ev.status === "cancelled") continue;
          const p = C.normalize(
            { ...ev, completed: true },
            "google",
            data.config.calendar,
          );
          if (!p) continue;
          const old = data.assignments.find((a) => a.key === p.key);
          const a = {
            ...p,
            due: old?.datesEdited ? old.due : ev.start?.dateTime || ev.start?.date || "",
            datesEdited: !!old?.datesEdited,
            completedAt: old?.datesEdited ? old.completedAt : old?.planet?.completedAt || p.completedAt,
            completed: old ? old.completed : C.completed(ev),
            planet: {...p,...old?.planet,completedAt:old?.datesEdited ? old.completedAt : old?.planet?.completedAt || p.completedAt},
          };
          if (old) Object.assign(old, a);
          else data.assignments.push(a);
          if (a.completed) data.planets = C.merge(data.planets, [a.planet]);
        }
        save();
        candidates = events
          .filter((p) => p.status !== "cancelled")
          .sort((a, b) =>
            String(a.start?.dateTime || a.start?.date || "").localeCompare(
              String(b.start?.dateTime || b.start?.date || ""),
            ),
          );
        status.textContent = `${done.length} marked completions synced. ${candidates.length} tagged entries loaded; ${fetched.length - events.length} untagged entries skipped. Review dates and confirm completed assignments.`;
        calendarResults();
        results();
        assignmentResults();
      } catch (err) {
        status.textContent = err.message;
      } finally {
        button.disabled = false;
      }
    };
  }
  function calendarResults() {
    const el = document.getElementById("calendar-candidates");
    if (!el) return;
    const q = (
      document.getElementById("assignment-search")?.value || ""
    ).toLowerCase();
    const rows = candidates
      .map((p, i) => ({ p, i }))
      .filter(({ p }) =>
        [p.summary, p.description].join(" ").toLowerCase().includes(q),
      );
    el.innerHTML =
      rows
        .slice(0, 200)
        .map(({ p, i }) => {
          const record = C.normalize(
              { ...p, completed: true },
              "google",
              data.config.calendar,
            ),
            saved = record && data.assignments.some((x) => x.completed && x.key === record.key),
            date = p.start?.dateTime || p.start?.date;
          let label = "Date not provided";
          if (date) {
            label = /^\d{4}-\d{2}-\d{2}$/.test(date)
              ? date + " (all day)"
              : new Date(date).toLocaleString("en-US", {
                  timeZone: "America/New_York",
                  dateStyle: "medium",
                  timeStyle: "short",
                }) + " Eastern";
          }
          return `<div class="calendar-row"><span><strong>${e(p.summary || "Untitled event")}</strong><br><small>${e(label)}</small><details><summary>Event details</summary><p style="white-space:pre-wrap;overflow-wrap:anywhere">${e(p.description || "No additional details.")}</p></details></span><button onclick="Orbitarium.confirmEvent(${i},this)" ${saved ? "disabled" : ""}>${saved ? "Completion saved" : "Mark complete now"}</button></div>`;
        })
        .join("") +
      (rows.length > 200
        ? "<p>Showing first 200 matches. Search or narrow the date range to find more.</p>"
        : !rows.length
          ? "<p>No matching calendar entries. Try another search or date range.</p>"
          : "");
  }
  function confirmEvent(i, button) {
    try {
      const p = C.normalize(
        { ...candidates[i], completed: true, completedAt: candidates[i].completedAt || new Date().toISOString() },
        "google",
        data.config.calendar,
      );
      let a = data.assignments.find((a) => a.key === p.key);
      if (a) {
        a.completed = true;
        p.completedAt=a.planet?.completedAt || a.completedAt || p.completedAt;
        a.completedAt=p.completedAt;
        a.planet = p;
      } else
        data.assignments.push({
          ...p,
          due: candidates[i].start?.dateTime || candidates[i].start?.date || "",
          planet: p,
        });
      data.planets = C.merge(data.planets, [p]);
      save();
      window.StudyConsistency?.record("mission",p.key);
      button.disabled = true;
      button.textContent = "Completion saved";
      results();
      assignmentResults();
    } catch (err) {
      document.getElementById("uplink-status").textContent = err.message;
    }
  }

  function assignmentsView() {
    return `<section class="orbitarium assignments"><header><span class="orbit-kicker">MISSION LOG</span><h1>ASSIGNMENTS</h1><p>Plan your work. Finish within three days of the deadline to earn a world. Mark it incomplete to return its planet to the drawing board.</p><div class="orbit-actions"><button onclick="Orbitarium.assignmentForm()">＋ Add assignment</button><button onclick="Orbitarium.syncForm()">↻ Sync calendar</button><button onclick="Orbitarium.exportData()">Backup assignments & galaxy</button></div></header><div class="orbit-tools"><label>Search assignments<input type="search" value="${e(assignmentQuery)}" oninput="Orbitarium.filterAssignments(this.value)"></label><label>Status<select onchange="Orbitarium.statusFilter(this.value)">${["all", "incomplete", "complete"].map((x) => `<option ${assignmentFilter === x ? "selected" : ""}>${x}</option>`).join("")}</select></label><button onclick="Orbitarium.assignmentMode('list')" aria-pressed="${assignmentMode === "list"}">List view</button><button onclick="Orbitarium.assignmentMode('calendar')" aria-pressed="${assignmentMode === "calendar"}">Calendar view</button></div><p id="assignment-status" role="status"></p><div id="assignment-results"></div><p class="small">Saved in this browser. Completion changes affect your Orbitarium, not Blackboard submissions or Google events. Calendar imports require a leading [ASSIGNMENT] or [DEADLINE] tag. Google controls subscription refresh delays.</p><dialog id="orbit-dialog" class="orbitarium orbit-dialog" aria-labelledby="orbit-dialog-title"></dialog></section>`;
  }
  function assignmentRows() {
    return data.assignments
      .filter(
        (a) =>
          (a.title + " " + a.topic)
            .toLowerCase()
            .includes(assignmentQuery.toLowerCase()) &&
          (assignmentFilter === "all" ||
            a.completed === (assignmentFilter === "complete")),
      )
      .sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
  }
  function dueLabel(d) {
    if (!d) return "No due date";
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d + " · all day";
    return (
      new Date(d).toLocaleString("en-US", {
        timeZone: "America/New_York",
        dateStyle: "medium",
        timeStyle: "short",
      }) + " Eastern"
    );
  }
  function dayKey(d) {
    if (!d) return "";
    if (d.length === 10) return d;
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(d));
  }
  function assignmentCard(a) {
    const i = data.assignments.indexOf(a);
    return `<article class="assignment-card ${a.completed ? "is-complete" : ""}"><h3>${e(a.title)}</h3><p>${e(a.topic)}<br><time>${e(dueLabel(a.due))}</time></p>${a.completed ? `<p class="moon-label">${e(timingLabel(a.planet||a))}</p>` : ""}${a.source === "review" && a.questionIds?.length ? `<button onclick="Orbitarium.startMission(${i})">Practice this quest →</button>` : ""}<button onclick="Orbitarium.editDates(${i})">Edit dates</button><button onclick="Orbitarium.toggleAssignment(${i})">${a.completed ? "✓ Complete · Mark incomplete" : "○ Incomplete · Mark complete"}</button></article>`;
  }
  function assignmentResults() {
    const el = document.getElementById("assignment-results");
    if (!el) return;
    const rows = assignmentRows();
    if (assignmentMode === "list") {
      el.innerHTML =
        rows.map(assignmentCard).join("") ||
        "<p>No assignments yet. Add one or sync your calendar.</p>";
      return;
    }
    const first = new Date(year, month, 1),
      days = new Date(year, month + 1, 0).getDate();
    el.innerHTML = `<div class="orbit-sector"><button onclick="Orbitarium.month(-1)" aria-label="Previous month">←</button><h2>${first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2><button onclick="Orbitarium.month(1)" aria-label="Next month">→</button></div><div class="assignment-calendar">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<strong>${d}</strong>`).join("")}${Array.from({ length: first.getDay() }, () => '<div class="calendar-blank"></div>').join("")}${Array.from(
      { length: days },
      (_, i) => {
        const day =
          year +
          "-" +
          String(month + 1).padStart(2, "0") +
          "-" +
          String(i + 1).padStart(2, "0");
        return `<section class="assignment-day"><h3>${i + 1}</h3>${rows
          .filter((a) => dayKey(a.due) === day)
          .map(assignmentCard)
          .join("")}</section>`;
      },
    ).join("")}</div>${
      rows.some((a) => !a.due)
        ? "<h2>No due date</h2>" +
          rows
            .filter((a) => !a.due)
            .map(assignmentCard)
            .join("")
        : ""
    }`;
  }
  function toggleAssignment(i) {
    const a = data.assignments[i];
    if (!a) return;
    const prev = JSON.parse(JSON.stringify({...data, lectures}));
    try {
      a.completed = !a.completed;
      if (a.completed) {
        a.planet = C.normalize(
          {
            ...a,
            completed: true,
            completedAt: a.planet?.completedAt || new Date().toISOString(),
            theme: a.planet?.theme,
            design: a.planet?.design,
          },
          a.source,
          a.calendar,
        );
        a.completedAt=a.planet.completedAt;
        data.planets = C.merge(data.planets, [a.planet]);
      } else {
        a.planet = data.planets.find((p) => p.key === a.key) || a.planet;
        data.planets = data.planets.filter((p) => p.key !== a.key);
      }
      save();
      if(a.completed) window.StudyConsistency?.record("mission",a.key);
      assignmentResults();
      results();
    } catch (err) {
      data = prev;
      document.getElementById("assignment-status").textContent = err.message;
    }
  }
  function assignmentForm() {
    modal(
      "ADD ASSIGNMENT",
      `<form id="assignment-form"><label>Assignment title<input name="title" required maxlength="180"></label><label>Course or topic<input name="topic" required maxlength="120"></label><label>Due date<input name="due" type="date"></label><label class="check"><input name="completed" type="checkbox"> Already completed</label><button type="submit">Save assignment</button><p id="assignment-form-error" role="status"></p></form>`,
    );
    document.getElementById("assignment-form").onsubmit = (ev) => {
      ev.preventDefault();
      const previous = JSON.parse(JSON.stringify({...data, lectures}));
      try {
        const raw = Object.fromEntries(new FormData(ev.target)),
          p = C.normalize({
            ...raw,
            id: crypto.randomUUID(),
            completed: true,
            completedAt: raw.completed ? new Date().toISOString() : null,
          });
        data.assignments.push({
          ...p,
          due: raw.due,
          completed: !!raw.completed,
          planet: p,
        });
        if (raw.completed) data.planets = C.merge(data.planets, [p]);
        save();
        if(raw.completed) window.StudyConsistency?.record("mission",p.key);
        document.getElementById("orbit-dialog").close();
        assignmentResults();
      } catch (err) {
        data = previous;
        document.getElementById("assignment-form-error").textContent =
          err.message;
      }
    };
  }

  function syncMissions(items) {
    if (blocked) return;
    const incoming=OrbitCalendar.reviewEvents(items);
    const keys=new Set(incoming.map(item=>C.normalize({...item,completed:true},"review","daily-review")?.key));
    const before=data.assignments.length;
    data.assignments=data.assignments.filter(a=>a.source!=="review" || a.completed || keys.has(a.key));
    let changed = before!==data.assignments.length;
    for (const item of incoming) {
      const p = C.normalize(
        { ...item, completed: true },
        "review",
        "daily-review",
      );
      if (!p || data.assignments.some((a) => a.key === p.key)) continue;
      data.assignments.push({
        ...p,
        completed: false,
        due: item.due,
        questionIds: item.questionIds,
        planet: p,
      });
      changed = true;
    }
    if (changed) save();
  }
  function completeMissions(session) {
    if (blocked || !session.completed) return;
    const newlyCompleted=[];
    let changed = false;
    const correct = new Set(
      session.ids.filter((id, i) => session.responses[i]?.status === "correct" && session.responses[i]?.confidence !== "Guessed"),
    );
    for (const a of data.assignments) {
      if (
        a.source !== "review" ||
        a.completed ||
        !a.questionIds?.length ||
        !a.questionIds.every((id) => correct.has(id))
      )
        continue;
      a.completed = true;
      newlyCompleted.push(a.key);
      a.planet = C.normalize(
        { ...a, completed: true, completedAt: new Date().toISOString() },
        "review",
        "daily-review",
      );
      data.planets = C.merge(data.planets, [a.planet]);
      changed = true;
    }
    if (changed) {save();newlyCompleted.forEach(key=>window.StudyConsistency?.record("mission",key));}
  }
  function startMission(index) {
    const a = data.assignments[index];
    if (a?.questionIds?.length) start(a.questionIds, "Daily review quest");
  }

  function ingest(items, source = "study-calendar") {
    const incoming = items.map((p) => C.normalize(p, source)).filter(Boolean);
    data.planets = C.merge(data.planets, incoming);
    save();
    if (document.getElementById("orbit-results")) render();
    return incoming.length;
  }
  window.addEventListener("studio:theme", () => {
    if (document.getElementById("orbit-results")) results();
  });
  window.addEventListener("study:completed", (ev) => {
    try {
      ingest([ev.detail]);
    } catch (err) {
      message = err.message;
    }
  });
  return {
    inventory:()=>({...data,lectures,signals:lectures.map((l,i)=>markers[markerIndex(i)]),centerNames:Array.from({length:sectorCount()},(_,i)=>catalogue[C.centerAt(data.centerOrders,i)][0]),moons:data.planets.flatMap(p=>Array.from({length:C.moonCount(p)},(_,j)=>moonFor(p,j))),centers:Array.from({length:sectorCount()},(_,i)=>C.centerAt(data.centerOrders,i))}),
    syncMissions,
    completeMissions,
    startMission,
    setCenter, inspectCenter,
    editDates, lectureForm, lecture,
    timingFilter: (v) => { timingFilter = ["all","on-time","late","unknown"].includes(v) ? v : "all"; page = 0; savePreferences(); results(); },
    assignmentsView,
    assignmentMount: assignmentResults,
    assignmentForm,
    toggleAssignment,
    filterAssignments: (q) => {
      assignmentQuery = q;
      savePreferences();
      assignmentResults();
    },
    statusFilter: (v) => {
      assignmentFilter = v;
      savePreferences();
      assignmentResults();
    },
    assignmentMode: (v) => {
      assignmentMode = v;
      savePreferences();
      render();
    },
    month: (d) => {
      const n = new Date(year, month + d, 1);
      year = n.getFullYear();
      month = n.getMonth();
      savePreferences();
      assignmentResults();
    },
    calendarResults,
    view,
    mount: results,
    addForm,
    open, openMoon, showStation,
    importForm,
    exportData,
    syncForm,
    assignmentResults,
    confirmEvent,
    ingest,
    search: (q) => {
      query = q;
      page = 0;
      savePreferences();
      results();
    },
    page: (d) => {
      const prior = page;
      const source = document.getElementById("orbit-canvas");
      page = Math.max(0, page + d);
      savePreferences();
      results();
      window.StudioMotion?.sector(prior,page,source);
    },
    mode: () => {
      mode = mode === "solar" ? "grid" : "solar";
      savePreferences();
      render();
    },
    pause: () => {
      paused = !paused;
      savePreferences();
      render();
    },
  };
})();
