/* Pure data model: stable IDs, explicit completion, deterministic worlds. */
(function (root) {
  "use strict";
  const themes = {
    cyber: {
      name: "Cyber-grid",
      colors: ["#153448", "#29d6ce", "#c3fff2"],
      biome: "fractal cities and neon canyons",
      weather: "binary auroras",
      creature: "tiny abacus foxes",
    },
    ice: {
      name: "Ice",
      colors: ["#25456c", "#77cced", "#eefaff"],
      biome: "crystal glaciers and frozen observatories",
      weather: "diamond snow",
      creature: "magnetic snow-owls",
    },
    forest: {
      name: "Forest",
      colors: ["#193d36", "#54a86b", "#d3eda3"],
      biome: "ink-leaf forests and storybook wetlands",
      weather: "luminous pollen rain",
      creature: "bookmark dragons",
    },
    volcanic: {
      name: "Volcanic",
      colors: ["#51294a", "#f56a50", "#ffda81"],
      biome: "obsidian libraries and ember mountains",
      weather: "copper meteor showers",
      creature: "clockwork salamanders",
    },
    crystal: {
      name: "Crystal",
      colors: ["#432e69", "#ae83f2", "#f3c9ff"],
      biome: "chiral crystal gardens and violet seas",
      weather: "prismatic mist",
      creature: "six-winged molecular moths",
    },
  };
  Object.assign(themes, {
    ocean: {
      name: "Ocean",
      colors: ["#12345c", "#258bb4", "#a4f0e5"],
      biome: "tidal stairways and coral archives",
      weather: "warm silver rain",
      creature: "lantern manta rays",
    },
    desert: {
      name: "Desert",
      colors: ["#6b3850", "#d89958", "#ffe6ad"],
      biome: "glass dunes and buried libraries",
      weather: "golden sand spirals",
      creature: "six-legged dune foxes",
    },
    cloud: {
      name: "Cloud",
      colors: ["#514c8b", "#a5a4dd", "#fff0ee"],
      biome: "floating orchards and cloud bridges",
      weather: "lavender lightning",
      creature: "balloon jellyfish",
    },
    fungal: {
      name: "Mushroom",
      colors: ["#40324e", "#d577ac", "#ffe1a5"],
      biome: "giant mushroom groves and spore caverns",
      weather: "glowing spore showers",
      creature: "velvet beetle herds",
    },
    storm: {
      name: "Storm",
      colors: ["#293655", "#75899d", "#e0f99c"],
      biome: "thunder mesas and magnetic towers",
      weather: "green electrical storms",
      creature: "copper-winged ravens",
    },
    rose: {
      name: "Rose quartz",
      colors: ["#652f59", "#dc91ae", "#ffe4ed"],
      biome: "rose quartz valleys and mirror lakes",
      weather: "petal-shaped snow",
      creature: "crystal antler deer",
    },
    ringed: {
      name: "Ringed amber",
      colors: ["#5a3e30", "#d2a260", "#fff4be"],
      biome: "amber oceans beneath a ring of ancient moons",
      weather: "honey-colored auroras",
      creature: "orbit-skipping fireflies",
    },
  });
  // Named biomes use the creator's original palette, orientation and paired survey.
  const discoveries = {
    mycelia:["Mycelia-7","Giant Fungal Spore World","Magenta mushroom towers over glowing lime swamps",
      "Blanketed in skyscraper-sized magenta and violet mushroom caps, Mycelia-7 has no traditional soil—only an unbroken planetary web of glowing mycelium roots spanning its shallow neon-green swamps. Its shimmering emerald ring is actually a dense belt of dormant spores lifted into orbit by seasonal fungal geysers.",
      "In the misty undergrowth beneath the glowing gills dwell the Cap-Hoppers, amphibian-like scavengers that communicate by flashing bioluminescent patterns along their backs. Whenever a passing comet disturbs the planet's spore ring, the entire surface lights up in synchronized waves of lime and ultraviolet fog."],
    aurelia:["Aurelia-Hex","Golden Honeycomb World","A luminous resin river through vaulted amber honeycombs",
      "Shaped by millennia of crystalline wax secretion and geometric tectonic cooling, Aurelia-Hex is a tessellated world of hexagonal amber craters and slow-moving rivers of warm, luminous resin. Towering hive-spires rise from its canyon floors, humming with a low resonant vibration that can be heard miles away.",
      "The planet is tended by the Gild-Weavers, silent golden insectoids that build intricate solar-collecting chambers inside the hexagonal cliffs. Because the resin hardens into ultra-clear amber when cooled, spacefarers prize Aurelia-Hex as both a fuel-nectar depot and an archive where ancient star-maps are preserved in solid gold."],
    kuro:["Kuro-Aki","Crimson Autumnal Highland World","Scarlet leaves drifting over a mountain pond and stone lanterns",
      "Locked in an endless golden-hour autumn, Kuro-Aki is a serene highland world of scarlet-canopied forests, jagged slate-blue peaks, and mirror-still reflection ponds. Heavy white cloud bands drift lazily across its hemispheres, keeping the mountain valleys wrapped in cool, tranquil mist.",
      "Along the terraced stone ledges live the Ember-Kitsune, nimble fox-like creatures with glowing tails that gather around ancient lantern shrines left behind by forgotten star-monks."],
    vitro:["Vitro-Acid","Sulfuric Acid & Geyser World","Sulfur plumes rising from basalt vents in a chartreuse sea",
      "A harsh chemical cauldron wrapped in a hazy chartreuse gas ring, Vitro-Acid is carved by boiling rivers of neon-green sulfuric acid that cascade off eroded dark-basalt cliffs. Steaming yellow sulfur chimneys line its jagged shorelines, painting the upper atmosphere in an eerie, permanent toxic twilight.",
      "Only the Alka-Crabs—armored crustaceans with glass-like silica shells—can survive the corrosive tides, grazing on heat-loving microbes that bloom around the bubbling vents."],
    ferrum:["Ferrum-Flux","Magnetic Ferrofluid World","A floating chrome monolith over spiked iron and crimson arcs",
      "With an exposed liquid-iron core generating a hyper-intense magnetosphere, Ferrum-Flux is a stark world of spiked silver-gray continents and oceans of shimmering black ferrofluid. Crackling crimson magnetic arcs leap continuously between its poles, suspending giant hexagonal slabs of polished chrome in midair.",
      "Darting between the levitating monoliths are the Mag-Mites, tiny metallic swarm-creatures that ride the magnetic field lines like roller coasters and assemble themselves into geometric sculptures during geomagnetic storms."],
    rosa:["Rosa-Salis","Rose Salt-Flat & Geyser World","Turquoise geysers reflected on rose salt flats",
      "Once home to a warm, mineral-rich sea, Rosa-Salis evaporated over eons into endless reflective plains of coral-pink and ivory salt crust, ringed by a delicate belt of sparkling white dust. Across its flat horizon rise towering chalk-white mineral pillars and bright turquoise hot springs that erupt in rhythmic steam plumes.",
      "Beneath the translucent salt pans burrow the Brine-Wraiths, delicate pastel crustaceans that surface only at dusk to drink from the warm mineral pools. Its airy rose-and-turquoise color scheme gives your Orbitarium a bright, refreshing contrast to darker deep-space worlds."],
    zephyr:["Zephyr-Altis","Floating Sky-Island World","Waterfalls cascading from grassy islands with ancient arches",
      "Zephyr-Altis is a vast cerulean sky-world whose dense, buoyant cloud layer supports hundreds of drifting emerald-and-limestone islands in permanent low-altitude orbit. Endless waterfalls spill off the mossy cliff edges, evaporating into mist long before they ever reach the unseen core below.",
      "Weathered white-stone arches and ancient wind-shrines dot the floating archipelagos, now home to flocks of Gale-Drifters—feathered sky-gliders that never touch solid ground for years at a time."],
    vectra:["Vectra-84","Synthwave Cyber-Grid World","A cyan grid highway under a striped arcade sunset",
      "More synthetic construct than natural world, Vectra-84 is a faceted midnight-blue sphere wrapped in a luminous geodesic lattice of hot-pink and laser-cyan vector lines. On its surface, an infinite neon perspective grid stretches between towering cyan-lit data monoliths toward a permanently frozen striped arcade sunset.",
      "No organic life inhabits its digital plains—only Bit-Runners, glowing geometric avatars that race along the grid highways carrying compressed memory packets between towers."]
  };
  for(const [id,[realm,name]] of Object.entries(discoveries))themes[id]={name,realm};
  function hash(s) {
    let n = 2166136261;
    for (const c of s) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
    return n >>> 0;
  }
  function themeFor(s) {
    return /calc|math|algebra/i.test(s)
      ? "cyber"
      : /chem|molecul|orgo/i.test(s)
        ? "crystal"
        : /physics|science|lab/i.test(s)
          ? "ice"
          : /history/i.test(s)
            ? "volcanic"
            : "forest";
  }
  function eligible(e) {
    return /^\[(ASSIGNMENT|DEADLINE)\]/i.test(
      String(e.summary || e.title || ""),
    );
  }
  function completed(e) {
    return (
      e.status !== "cancelled" &&
      (e.completed === true ||
        e.status === "completed" ||
        e.extendedProperties?.private?.orbitariumCompleted === "true" ||
        /^\s*(\[DONE\]|✅)/i.test(e.summary || ""))
    );
  }
  // Date-only deadlines mean the end of that calendar day in the course timezone.
  // Date-only completion cannot prove lateness within the same day.
  function timing(p) {
    const due =
      p.dueAt || p.dueDate || p.due || p.start?.dateTime || p.start?.date;
    const submitted = p.submittedAt || p.completedAt;
    if (
      !due ||
      !submitted ||
      !Number.isFinite(Date.parse(due)) ||
      !Number.isFinite(Date.parse(submitted))
    )
      return { status: "unknown", hours: null };
    const dateOnly = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v);
    const day = (v) =>
      dateOnly(v)
        ? v
        : new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/New_York",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          }).format(new Date(v));
    if (dateOnly(due) || dateOnly(submitted)) {
      const d = day(due),
        c = day(submitted);
      return {
        days: (Date.parse(c)-Date.parse(d))/86400000,
        status: c > d ? "late" : c < d || dateOnly(due) ? "on-time" : "unknown",
        hours: null,
      };
    }
    const delta = Date.parse(submitted) - Date.parse(due);
    return {
      status: delta > 0 ? "late" : "on-time",
      hours: Math.max(0, delta / 3600000),
    };
  }
  // null means the submission is outside the reward window.
  function moonCount(p) {
    const t = timing(p);
    if (t.status !== "late") return 0;
    const days = t.days ?? Math.ceil(t.hours / 24);
    return days <= 3 ? days : null;
  }
  function normalize(e, source = "manual", calendar = "primary") {
    if (
      !e ||
      typeof e !== "object" ||
      !completed(e) ||
      (source === "google" && !eligible(e))
    )
      return null;
    const title = String(e.title || e.summary || "")
      .trim()
      .slice(0, 180);
    if (!title) return null;
    const id = String(e.id || "").slice(0, 500);
    if (!id) return null;
    const topic = String(e.topic || e.course || "Independent study").slice(
      0,
      120,
    );
    const key = String(e.key || JSON.stringify([source, calendar, id]));
    const submitted = e.submittedAt || e.completedAt;
    const date =
      submitted && Number.isFinite(Date.parse(submitted)) ? submitted : null;
    const rawDue =
      e.dueAt || e.dueDate || e.due || e.start?.dateTime || e.start?.date;
    const dueAt = rawDue && Number.isFinite(Date.parse(rawDue)) ? rawDue : null;
    return {
      key,
      id,
      title,
      topic,
      source,
      calendar,
      completed: true,
      completedAt: date,
      dueAt,
      isLateSubmission: timing({ dueAt, completedAt: date }).status === "late",
      ...(Object.hasOwn(themes,e.design)?{design:e.design}:{}),
      theme: Object.hasOwn(themes, e.theme)
        ? e.theme
        : Object.keys(themes)[hash(key) % Object.keys(themes).length],
      notes: String(e.notes || "").slice(0, 2000),
    };
  }
  // Each local sprite sheet pairs an orbital portrait with its ground survey.
  const atlas = {
    ice:["ice","Cryo-Vexis","emerald auroras over glacial caverns","Ribbons of green light snag on the ice ledges of @. Through the clear floor of the glacier you can watch Frost-Stalkers following the ribbons upside down, taking a little magnetic energy from each passing fold.",
      "A ribbon that suddenly goes dark marks a feeding pack. The safest way into the lower caves is to wait for their footprints to shine through the ceiling.",
      "At dawn the smallest cubs sneeze blue sparks. The cave survey began when a pilot mistook a den of six for the lights of a landing strip."],
    volcanic:["lava","Pyro-Kora","basalt arches and molten cataracts","On @, the bridges were once rivers. Lava hardened around the rushing stream, then the river dropped away beneath it. Cinder-Drakes line the hollow arches with their silicon scales and sleep to the roar of the falls.",
      "Fresh seams of red metal appear after every eruption. A drake will trade a pebble of the stuff for a cold stone it can tuck beneath an egg.",
      "A deep note travels across the oldest bridge before a vent opens. The drakes wake in unison and lift their wings just in time to ride the updraft."],
    forest:["forest","Verdant-9","a jungle of spore lanterns and waterfalls","The forest on @ has no sunset. As daylight leaves the treetops, Lumen-Striders wade into the turquoise pools and brush spores onto the wet roots. Cyan mushrooms light up in their wake, one terrace at a time.",
      "A trail that leads straight up a waterfall belongs to a calf. Until their first molt, their feet cling to the falling sheet as easily as to bark.",
      "The oldest lanterns glow only when it rains. Under one enormous tree, researchers have counted a thousand tiny reflections and never found the pool."],
    cloud:["cloud","Aetheris Prime","floating stations under turquoise rings","At the cloud line of @, anchors point up. Each Cloud-Outpost hangs from a balloon in the still air above the cyclones. Through translucent Sky-Mantas you can see the great cyan rings bend and ripple like light in a glass.",
      "The crews once strung cable between the outposts. They took it down when the mantas began using it as a harp in the middle of the night.",
      "Every spring, pilots shut down the buoy lights. Young mantas need an unobstructed view of the rings to find their way to the high currents."],
    cyber:["brass","Chronos-IV","brass clock towers and circuit catwalks","Every staircase on @ advances one tooth at midnight. Tick-Drones hurry ahead of the moving steps, welding gaps in the brass and engraving a fresh chart of the stars on the underside of each tread.",
      "The oldest chart shows a sun missing from the sky. Once a year the city stops for one second, and a single shaft of its light reaches the core.",
      "A traveler descending the central tower walks backward through centuries of night skies. Below the final landing, the gears are still warm from tomorrow."],
    desert:["desert","Solvana","twin moons over amber dunes and amethyst spires","When the second moon rises on @, Prism-Golems strike the amethyst spires with their knuckles. A note too low to hear travels through the mesas and releases the heat that the crystals held all afternoon.",
      "Caravans follow the warmest line of sand. By morning the golems have moved on, leaving perfectly hexagonal shelters where they slept.",
      "One spire rings an octave higher than the rest. Beneath it, tiny glass flowers open for a few minutes each night and close before the sand cools."],
    ocean:["ocean","Abyssal-Zero","storm seas and luminous coral terraces","A violet bolt hits the sea on @ and keeps going. Beneath the coral shelves, a Volt-Leviathan takes the charge along its spine and dives down the throat of a whirlpool. For an instant the entire reef casts a shadow on the clouds.",
      "Deep water microphones pick up a soft click before every strike. The pod is calling the storm, and the smallest voice always answers last.",
      "In calm weather the reef glows with the charge left over from the last squall. Sailors measure the nights until the next storm by the color of the shallows."],
    storm:["rift","Nyx-Hollow","floating obsidian islands and electric rifts","The core of @ is open to the stars. Islands of obsidian drift apart until a green arc snaps them back together, and Rift-Wisps jump the gap just before the purple crystals on either side begin to sing.",
      "The wisps steal shadows from passing ships. A captain who returns on the next rotation can usually find theirs folded under a shard of violet glass.",
      "At the widest crossing a line of small stones hangs perfectly still. Each is held in place by a sleeping wisp, so the crossing vanishes at sunrise."]
  };
  const fieldNotes={
    ice:["The ice here is clear enough to read a map by the light of a buried star.","On @ the northern lights are brightest underfoot.","Old tunnels still carry the sound of last winter’s thaw."],
    lava:["The island grows a finger’s width on every tide of lava.","Somewhere under the ash lies the first nest, still glowing after nine centuries.","At dusk the cliffs of @ look like the ribs of a great furnace."],
    forest:["No one on @ has ever seen the forest floor.","The falling water brings a new color of moss each spring.","A single spore can keep a traveler’s tent lit for a week."],
    brass:["Visitors to @ leave their watches at the gate.","The hour hand on the eastern tower points straight at the oldest star.","Wind these small machines once and they remember a route forever."],
    ocean:["At low tide the coral clicks in the same rhythm as a heartbeat.","A lighthouse on @ is simply a tall branch of living reef.","Even in a sealed cabin the air tastes faintly of metal."],
    cloud:["From below, the outposts look like a constellation drifting against the wind.","At noon the rings cast a dozen blue shadows across every deck.","On @ the word for a harbor also means a quiet patch of sky."],
    desert:["The sand around the spires turns purple for an hour before dawn.","A chipped crystal makes a good compass here, always humming toward the nearest shelter.","The two moons cast separate trails of light down the canyon."],
    rift:["Local maps include the hour beside every distance.","On @ the surest sign of land is the smell of rain in a sky without clouds.","The glow of the core shines through cracks even in the darkest island."]
  };
  const variants={crystal:["storm",27],rose:["desert",-34],fungal:["forest",50],ringed:["cloud",108]};
  // Only earned worlds consume slots. Recoloring a world still uses its base art.
  const familyOf=theme=>Object.hasOwn(variants,theme)?variants[theme][0]:theme;
  const originals=Object.keys(atlas), additions=Object.keys(discoveries);
  const cycleSize=originals.length+additions.length;
  function designDeck(seed){
    function shuffle(keys){
      const result=keys.slice();
      for(let i=result.length-1;i>0;i--){
        const j=hash(seed+":"+keys[0]+":"+i)%(i+1);
        [result[i],result[j]]=[result[j],result[i]];
      }
      return result;
    }
    const old=shuffle(originals);
    return shuffle(additions).flatMap((id,i)=>[id,old[i]]);
  }
  function distribute(planets){
    let changed=false;
    for(let start=0;start<planets.length;start+=cycleSize){
      const group=planets.slice(start,start+cycleSize),used=new Set(),empty=[];
      const previous=start?familyOf(planets[start-1].theme):null;
      for(const p of group){
        const id=familyOf(p.design);
        if(!Object.hasOwn(themes,p.design)||used.has(id))empty.push(p);
        else {used.add(id);p.theme=p.design}
      }
      if(!empty.length)continue;
      const deck=designDeck(group[0].key).filter(id=>!used.has(id));
      if(empty[0]===group[0]&&deck[0]===previous&&deck.length>1)deck.push(deck.shift());
      empty.forEach((p,i)=>{p.theme=p.design=deck[i]});
      changed=true;
    }
    return changed;
  }
  function chooseDesign(planets,p,theme){
    const i=planets.indexOf(p);
    if(i<0||!Object.hasOwn(themes,theme))return;
    const start=i-i%cycleSize;
    const other=planets.slice(start,start+cycleSize).find(q=>q!==p&&familyOf(q.theme)===familyOf(theme));
    if(other)other.design=other.theme=p.theme;
    p.design=p.theme=theme;
    return other;
  }
  const syllables=[
    "Ae Ar Bel Cael Cor Dra El Faen Gal Hal Iri Jun Kai Lys Mor Nae Or Pyr Qua Ryl Sol Tar Ura Ves Wyr Xan Yva Zeph",
    "la ma ve ri na ne si lo th ra li va ro da ni ka sa lu ye fe ta mi",
    "ris a on eth os yn ea is ar ium en or ia us el ix ir es an ai um as"
  ].map(s=>s.split(" "));
  function world(p) {
    const seed=hash(p.key);
    const [family,shift]=Object.hasOwn(variants,p.theme)?variants[p.theme]:[Object.hasOwn(atlas,p.theme)?p.theme:"ice",0];
    const [art,realm,alt,story,a,b]=atlas[family];
    const pick=(values,salt)=>values[hash(salt+p.key)%values.length];
    const [lead,middle,end]=syllables.map((row,i)=>pick(row,"part"+i));
    const base=lead+middle.replace(/[aeiou]$/,"")+end;
    const place=pick(["Reach","Vale","Crown","Hollow","Sound","Drift","Veil","Haven","Rise","Deep","Fold","Prime","Crossing","Gate","Watch","Spire"],"place");
    const prefix=pick(["Far","Upper","Lesser","High","New","Outer","North","Lost"],"prefix");
    const name=pick([base,base+" "+place,base+"-"+place,prefix+" "+base,pick(["Cryo","Pyro","Sylva","Aero","Helio","Umber","Nyx","Astro"],"root")+"-"+base],"form");
    if(Object.hasOwn(discoveries,p.theme)){
      const [realm,,alt,...lore]=discoveries[p.theme];
      return {seed,name,realm,alt,bio:lore.join("\n\n"),src:"world-"+p.theme+".png",flip:false,hue:0};
    }
    const observation=pick(fieldNotes[art],"observation");
    const bio=story.replace("@",name)+"\n\n"+pick([a,b],"story")+" "+observation.replace("@",name);
    return {seed,name,bio,realm,alt,src:"world-"+art+".png",hue:shift+(seed%25)-12,flip:!!(seed&64)};
  }
  function sprite(p) {
    const w=world(p);
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 46 654 654" shape-rendering="crispEdges" style="filter:hue-rotate(${w.hue}deg)"><image href="${w.src}" width="1344" height="756" transform="${w.flip?"translate(654 0) scale(-1 1)":""}"/></svg>`;
  }
  const sectorLimits=Object.freeze({satellites:8,lectures:12});
  function lectureSlot(rows,preferred=0,except=null){
    const used=new Map();
    for(const l of rows)if(l!==except)used.set(l.sector,(used.get(l.sector)||0)+1);
    while((used.get(preferred)||0)>=sectorLimits.lectures)preferred++;
    return preferred;
  }
  function lectureRecords(rows,planets){
    if(!Array.isArray(rows))return [];
    const dated=planets.map((p,i)=>({time:Date.parse(p.completedAt||p.dueAt),sector:Math.floor(i/24)})).filter(x=>Number.isFinite(x.time));
    const unique=new Map();
    for(const l of rows){
      if(!l||typeof l.reflection!=="string"||l.reflection.trim().length<100)continue;
      const date=String(l.date||"").slice(0,10),title=String(l.title||"Lecture").slice(0,180);
      const id=String(l.id||hash(date+title+l.reflection)).slice(0,180);
      let sector=l.sector;
      if(!Number.isInteger(sector)||sector<0||sector>833){
        const time=Date.parse(date);
        let distance=Infinity;
        sector=0;
        for(const d of dated)if(Math.abs(time-d.time)<distance){distance=Math.abs(time-d.time);sector=d.sector}
      }
      unique.set(id,{id,date,title,sector,reflection:l.reflection.slice(0,4000)});
    }
    const result=[...unique.values()],counts=new Map(),overflow=[];
    for(const l of result){
      const n=counts.get(l.sector)||0;
      if(n<sectorLimits.lectures)counts.set(l.sector,n+1);
      else overflow.push(l);
    }
    for(const l of overflow){
      while(counts.get(l.sector)>=sectorLimits.lectures)l.sector++;
      counts.set(l.sector,(counts.get(l.sector)||0)+1);
    }
    return result;
  }
  function merge(current, incoming) {
    const map = new Map(current.map((p) => [p.key, p]));
    for (const p of incoming) {
      if (p) map.set(p.key, { ...map.get(p.key), ...p });
    }
    return [...map.values()];
  }
  const centerTypes=["blackhole","binary","quasar","pulsar","sun","nebula","red","rift"];
  function centerOrders(raw,legacy){
    const orders={};
    for(const [key,row] of Object.entries(raw||{})){
      if(!/^(0|[1-9]\d{0,5})$/.test(key)||!Array.isArray(row))continue;
      if(row.length===centerTypes.length&&centerTypes.every(type=>row.includes(type)))orders[key]=row.slice();
    }
    // A former global selection now anchors the first sector only.
    if(!orders[0]&&centerTypes.includes(legacy))swapCenter(orders,0,legacy);
    return orders;
  }
  function centerAt(orders,page){
    const n=centerTypes.length;
    return (orders[Math.floor(page/n)]||centerTypes)[page%n];
  }
  function swapCenter(orders,page,type){
    const n=centerTypes.length,group=Math.floor(page/n),i=page%n;
    if(type==="auto"){delete orders[group];return}
    if(!centerTypes.includes(type))return;
    const order=(orders[group]||centerTypes).slice(),j=order.indexOf(type);
    [order[i],order[j]]=[order[j],order[i]];
    orders[group]=order;
  }
  function preferences(v={}){
    v=v||{};
    const now=new Date();
    const text=q=>typeof q==="string"?q.slice(0,300):"";
    return {
      assignmentMode:v.assignmentMode==="calendar"?"calendar":"list",
      assignmentQuery:text(v.assignmentQuery),
      assignmentFilter:["complete","incomplete"].includes(v.assignmentFilter)?v.assignmentFilter:"all",
      month:Number.isInteger(v.month)&&v.month>=0&&v.month<=11?v.month:now.getMonth(),
      year:Number.isInteger(v.year)&&v.year>1900&&v.year<9999?v.year:now.getFullYear(),
      mode:v.mode==="grid"?"grid":"solar",query:text(v.query),
      timingFilter:["on-time","late","unknown"].includes(v.timingFilter)?v.timingFilter:"all",
      page:Number.isInteger(v.page)&&v.page>=0?v.page:0,
      paused:typeof v.paused==="boolean"?v.paused:undefined
    };
  }
  root.OrbitCore = {
    centerTypes,centerOrders,centerAt,swapCenter,
    preferences, lectureRecords, sectorLimits, lectureSlot,
    themes,distribute,chooseDesign,cycleSize,
    themeFor,
    hash,
    eligible,
    completed,
    normalize,
    timing, moonCount,
    world,
    merge,
    sprite,
  };
})(typeof window === "undefined" ? globalThis : window);

/* Pure local-calendar consistency reducer. Stored events are the source of truth. */
(function (root) {
  const localDay = (date = new Date()) =>
    [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
  function shiftDay(day, amount) {
    const [y, m, d] = day.split("-").map(Number);
    return localDay(new Date(y, m - 1, d + amount, 12));
  }
  function validDay(day) {
    return (
      typeof day === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(day) &&
      day >= "2000-01-01" &&
      day <= "2199-12-31" &&
      shiftDay(day, 0) === day
    );
  }
  function validate(value) {
    if (
      !value ||
      value.version !== 1 ||
      !Array.isArray(value.events) ||
      value.events.length > 100000
    )
      throw Error("Unsupported study rewards backup.");
    const seen = new Set();
    const events = [];
    for (const e of value.events) {
      if (
        !e ||
        typeof e.id !== "string" ||
        !e.id ||
        e.id.length > 1000 ||
        !validDay(e.day) ||
        !["problem", "mission"].includes(e.type) ||
        (e.type === "problem" && typeof e.questionId !== "string")
      )
        throw Error("Invalid study activity.");
      if (!seen.has(e.id)) {
        seen.add(e.id);
        events.push({
          id: e.id,
          day: e.day,
          type: e.type,
          ...(e.type === "problem" ? { questionId: e.questionId } : {}),
        });
      }
    }
    return { version: 1, events };
  }
  function derive(input, today = localDay()) {
    if (!validDay(today)) throw Error("Invalid local study date.");
    const events = validate({ version: 1, events: input }).events.filter(
        (e) => e.day <= today,
      ),
      history = {};
    const questionSets = new Map();
    for (const e of events) {
      const row = (history[e.day] ??= {
        problemsSolved: 0,
        missionsCompleted: 0,
        xpEarned: 0,
      });
      if (e.type === "mission") {
        row.missionsCompleted++;
        row.xpEarned += 30;
      } else {
        if (!questionSets.has(e.day)) questionSets.set(e.day, new Set());
        const ids = questionSets.get(e.day);
        if (!ids.has(e.questionId)) {
          ids.add(e.questionId);
          row.problemsSolved++;
          row.xpEarned += 10;
        }
      }
    }
    const days = Object.keys(history).sort();
    let streak = 0,
      longest = 0,
      shields = 0,
      genuineRun = 0,
      lastCompletedDate = null,
      previousProtected = false;
    const protectedDates = [],
      badges = [];
    const milestones = { 3: 25, 7: 75, 14: 150, 30: 400 };
    if (days.length)
      for (let day = days[0]; day <= today; day = shiftDay(day, 1)) {
        const row = history[day],
          qualifies =
            row && (row.problemsSolved >= 5 || row.missionsCompleted >= 1);
        if (qualifies) {
          streak++;
          genuineRun++;
          previousProtected = false;
          lastCompletedDate = day;
          longest = Math.max(longest, streak);
          if (genuineRun % 7 === 0) shields = Math.min(2, shields + 1);
          if (milestones[streak] && !badges.includes(streak)) {
            badges.push(streak);
            row.xpEarned += milestones[streak];
          }
        } else if (day < today) {
          genuineRun = 0;
          if (streak && shields && !previousProtected) {
            shields--;
            protectedDates.push(day);
            previousProtected = true;
          } else {
            streak = 0;
            previousProtected = false;
          }
        }
      }
    return {
      currentStreak: streak,
      longestStreak: longest,
      lastCompletedDate,
      activityHistory: history,
      streakShields: shields,
      protectedDates,
      badges,
      xpEarned: Object.values(history).reduce((sum, r) => sum + r.xpEarned, 0),
      activeToday:
        !!history[today] &&
        (history[today].problemsSolved >= 5 ||
          history[today].missionsCompleted >= 1),
    };
  }
  const storageKey = "rpi-study-rewards-v1";
  let cachedRaw,
    cachedDay,
    cachedResult,
    storageError = "";
  function read() {
    const raw = root.StudioStorage?.getItem(storageKey);
    return raw ? validate(JSON.parse(raw)) : { version: 1, events: [] };
  }
  function record(type, id, questionId) {
    try {
      const state = read(),
        key = type + ":" + id;
      if (state.events.some((e) => e.id === key)) return false;
      state.events.push({
        id: key,
        type,
        day: localDay(),
        ...(type === "problem" ? { questionId } : {}),
      });
      const next = validate(state);
      if (!root.StudioStorage?.setItem(storageKey, JSON.stringify(next)))
        throw Error("Rewards could not be saved. Export a recovery backup.");
      cachedRaw = undefined;
      storageError = "";
      root.dispatchEvent?.(new Event("study:rewards"));
      return true;
    } catch (error) {
      storageError =
        "Rewards need recovery. Your existing data has been preserved.";
      return false;
    }
  }
  function snapshot() {
    try {
      const raw = root.StudioStorage?.getItem(storageKey),
        day = localDay();
      if (raw !== cachedRaw || day !== cachedDay || !cachedResult) {
        cachedResult = derive(read().events, day);
        cachedRaw = raw;
        cachedDay = day;
      }
      return cachedResult;
    } catch (error) {
      storageError =
        "Rewards need recovery. Export your backup before restoring.";
      return derive([]);
    }
  }
  function pill() {
    const s = snapshot(),
      n = s.activityHistory[localDay()]?.problemsSolved || 0;
    return `<button class="streak-pill" onclick="go('orbitarium')" title="${s.activeToday ? "Daily goal complete" : "Complete one mission or five distinct questions today"}"><span aria-hidden="true">◉</span> ${s.currentStreak} day${s.currentStreak === 1 ? "" : "s"} <span>${s.activeToday ? "Active today" : `${Math.min(n, 5)}/5 · ${s.currentStreak ? "At risk" : "Start today"}`}</span><progress aria-label="Daily problem goal" max="5" value="${s.activeToday ? 5 : Math.min(n, 5)}"></progress></button>`;
  }
  let heatDays = 30;
  function card() {
    const s = snapshot(),
      today = localDay();
    const milestones = [
      [3, "Ignition"],
      [7, "Orbit stabilized"],
      [14, "Deep space"],
      [30, "Supernova"],
    ];
    const cells = Array.from({ length: heatDays }, (_, i) => {
      const day = shiftDay(today, i - heatDays + 1),
        r = s.activityHistory[day],
        done = r && (r.problemsSolved >= 5 || r.missionsCompleted),
        protectedDay = s.protectedDates.includes(day);
      const label = `${day}: ${r?.problemsSolved || 0} questions, ${r?.missionsCompleted || 0} missions${protectedDay ? ", shield used" : ""}`;
      return `<span tabindex="0" role="img" aria-label="${label}" title="${label}" class="heat-cell ${done ? "qualified" : r ? "partial" : protectedDay ? "protected" : ""}"></span>`;
    }).join("");
    return `<section class="consistency-card"><div><span class="orbit-kicker">DAILY STREAK & MILESTONES</span><h2>${s.currentStreak} day streak · ${s.xpEarned} XP</h2><p>${s.activeToday ? "Active today — goal complete." : `Complete one mission or five distinct questions today${s.currentStreak ? " to keep your streak" : ""}.`}</p><p>Best ${s.longestStreak} days · Shields ${s.streakShields}/2 · Last active ${s.lastCompletedDate || "not yet"}</p><p class="small">10 XP per distinct question/day · 30 XP per completed mission. Seven consecutive active days earn a shield for one missed day. Date edits never backdate rewards.</p>${storageError ? `<p role="status">${storageError}</p>` : ""}</div><div><div class="milestones">${milestones.map(([n, t]) => `<span class="milestone ${s.badges.includes(n) ? "earned" : ""}">${n} days · ${t}${s.badges.includes(n) ? " ✓" : ""}</span>`).join("")}</div><div class="actions"><button onclick="StudyConsistency.setHeatDays(30)" aria-pressed="${heatDays === 30}">30 days</button><button onclick="StudyConsistency.setHeatDays(84)" aria-pressed="${heatDays === 84}">12 weeks</button></div><div class="heatmap" aria-label="Local-date study activity">${cells}</div><p class="small">Filled: goal met · Dim: partial · Outlined: shield · Blank: no activity. Focus a cell for its details.</p></div></section>`;
  }
  function setHeatDays(n) {
    heatDays = n === 84 ? 84 : 30;
    root.render?.();
  }
  root.StudyConsistency = {
    localDay,
    shiftDay,
    validDay,
    validate,
    derive,
    record,
    snapshot,
    pill,
    card,
    setHeatDays,
  };
})(typeof window === "undefined" ? globalThis : window);
