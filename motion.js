// Presentation only. Arcade owns the FX preference, click sounds and reward tones.
window.StudioMotion = (() => {
  const root = document.documentElement;
  const app = document.getElementById("app");
  const find = selector => app.querySelector(selector);
  const all = selector => [...app.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mode = () => root.dataset.fx === "off" ? "off" : reduced.matches ? "minimal" : root.dataset.fx;
  let previousPage, departure, previous, lastFeedback, origin, launch, timer, frame, gate;
  let counters = [], dailyGoal, stopCourseSound;
  const layers = [];
  function layer(parent, name) {
    const el = document.createElement("span");
    el.className = name;
    el.setAttribute("aria-hidden", "true");
    parent.append(el);
    layers.push(el);
    return el;
  }
  function cancel() {
    stopCourseSound?.();
    stopCourseSound = null;
    clearTimeout(timer);
    cancelAnimationFrame(frame);

    delete app.dataset.motion;
    app.style.removeProperty("--archive-delay");
    for (const el of layers.splice(0)) el.remove();
    for (const [el, value] of counters) el.textContent = value;
    counters = [];
  }
  function scenery(page) {
    if (page === "home") return find(".hero .skyline") || find(".brand-planet");
    if (page === "orbitarium") return find("#orbit-canvas") || find(".brand-planet");
  }
  function before() {
    departure = mode() === "full" ? scenery(previousPage) : null;
    window.SectorFlight?.cancel();
    resetVisit();
    gate?.remove();
    gate = null;
    origin = find(".nav-item.active")?.getBoundingClientRect();
    cancel();
  }
  function firstVisit() {
    try {
      return !sessionStorage.getItem("rpi-studio-booted");
    } catch { return false; }
  }
  function copyPlanet(canvas, parent) {
    if (!canvas) return;
    const copy = canvas.cloneNode(false);
    copy.getContext("2d").drawImage(canvas, 0, 0);
    parent.append(copy);
  }
  function stagger(selector, step, cap, base = 0) {
    all(selector).forEach((el,i) => el.style.setProperty("--arrival", base + Math.min(cap, i*step) + "ms"));
  }
  function boot() {
    // A modal keeps the entry gesture from activating a dashboard control underneath.
    gate = document.createElement("dialog");
    gate.className = "os-boot";
    gate.setAttribute("aria-label", "Enter Practice Studio");
    gate.innerHTML = '<button type="button" class="os-enter"><span class="lock-target"></span>' +
      '<span class="os-status">ORBITARIUM OS · LINK ESTABLISHED</span>' +
      '<span class="os-track" aria-hidden="true"></span><span class="os-prompt">Click or press any key to enter</span></button>';
    copyPlanet(find(".brand-planet"),gate.querySelector(".lock-target"));
    gate.addEventListener("click", enter);
    document.body.append(gate);
    gate.showModal();
  }
  function enter(event) {
    if (!gate) return;
    event.preventDefault();
    event.stopPropagation();
    gate.close();
    gate.remove();
    gate = null;
    try { sessionStorage.setItem("rpi-studio-booted","1"); } catch { /* Session storage unavailable */ }
    find("#main-heading")?.focus({preventScroll:true});
    if (mode() === "off") return;
    app.dataset.motion = mode() === "full" ? "boot" : "fade";
    timer = setTimeout(cancel, 310);
  }
  function sector(from,to,source) {
    const direction = to-from;
    if (!direction || mode() === "off" || document.hidden) return;
    const results = find("#orbit-results");
    if (!results) return;
    if (mode() === "full" && window.SectorFlight) {
      window.SectorFlight.start(results,from,to,source);
      return;
    }
    for (const el of results.querySelectorAll(".orbit-space,.planet-grid,.skill-satellite-grid,.orbit-sector span")) {
      el.classList.add("quiet-arrival");
    }
  }
  // Each silhouette approaches at a different angle and speed. Only the
  // illustration turns substantially, keeping titles and notes legible.
  const flights = {
    planet:   {ms:295, tilt:0,   art:"scale(1.36)"},
    moon:     {ms:245, tilt:-3,  art:"rotate(-18deg) scale(.76)"},
    station:  {ms:260, tilt:2,   art:"translateY(12%) rotate(12deg) scale(.8)"},
    center:   {ms:290, tilt:0,   art:"rotate(-24deg) scale(1.45)"},
    comet:    {ms:220, tilt:-5,  art:"translate(-55%,-30%) scale(.52)"},
    star:     {ms:235, tilt:0,   art:"rotate(45deg) scale(.3)"},
    asteroid: {ms:265, tilt:4,   art:"rotate(65deg) scale(.7)"},
    pulsar:   {ms:240, tilt:-2,  art:"rotate(-90deg) scale(.55)"}
  };
  let visit;
  function resetVisit() {
    if (!visit) return;
    const {dialog,events,animations} = visit;
    visit = null;
    events.abort();
    for (const a of animations) a.cancel();
    delete dialog.dataset.flight;
    delete dialog.dataset.returning;
  }
  function fly(v, exiting) {
    const {dialog,kind,locate} = v;
    const fx = mode();
    if (fx === "off" || document.hidden || !dialog.animate) return;
    const full = fx === "full";
    if (full && window.PlanetFlight && (kind==="planet" || window.ObjectFlight)) {
      if (exiting && v.trip?.active) {
        v.trip.reverse();
        return v.trip;
      }
      const trip = window.PlanetFlight.start(v,exiting);
      if (trip) {
        v.trip=trip;
        v.animations=[trip];
        trip.finished.then(()=>{
          if(v.trip===trip){v.trip=null;v.animations=[]}
        });
        return trip;
      }
    }
    const {ms,tilt,art} = flights[kind];
    // Sample an interrupted approach before restoring the untransformed box.
    const current = getComputedStyle(dialog);
    const rest = {opacity:current.opacity};
    if (full) rest.transform = current.transform;
    const picture = dialog.querySelector(".surface,.signal-badge");
    const pose = picture && getComputedStyle(picture).transform;
    for (const anim of v.animations) anim.cancel();
    const timing = {
      duration:full ? (exiting ? ms-40 : ms) : 120,
      easing:full ? (exiting ? "cubic-bezier(.52,0,.8,.48)" : "cubic-bezier(.22,1,.36,1)") : "linear",
      fill:exiting ? "forwards" : "none"
    };
    const away = {opacity:0};
    if (full) {
      const box = dialog.getBoundingClientRect();
      const point = locate();
      const visible = point && point.x>=0 && point.x<=innerWidth && point.y>=0 && point.y<=innerHeight;
      const x = visible ? point.x-box.left-box.width/2 : 0;
      const y = visible ? point.y-box.top-box.height/2 : 0;
      const scale = visible ? Math.max(.035,Math.min(.42,point.width/box.width)) : .34;
      away.transform = "translate("+x+"px,"+y+"px) rotate("+tilt+"deg) scale("+scale+")";
    }
    const travel = dialog.animate(exiting ? [rest,away] : [away,rest],timing);
    if(full&&v.world){
      const quiet=window.Arcade?.flightSound?.(kind,exiting?-1:1,timing.duration/1000,{world:v.world});
      if(quiet)travel.finished.then(quiet,quiet);
    }
    v.animations = [travel];
    if (full && picture) {
      v.animations.push(picture.animate({transform:exiting ? [pose,art] : [art,pose]},timing));
    }
    return travel;
  }
  function finishVisit(v) {
    if (v !== visit) return;
    resetVisit();
    if (v.dialog.open) v.dialog.close();
  }
  function land(kind,locate,world) {
    const dialog = find("#orbit-dialog");
    if (!dialog?.open) return;
    resetVisit();
    const v = visit = {dialog,kind,locate,world,events:new AbortController(),animations:[]};
    dialog.dataset.flight = kind;
    function leave(event) {
      event.preventDefault();
      if (dialog.dataset.returning) { finishVisit(v); return; }
      dialog.dataset.returning = "true";
      const travel = fly(v,true);
      if (travel) travel.finished.then(()=>finishVisit(v),()=>finishVisit(v));
      else finishVisit(v);
    }
    const options = {signal:v.events.signal};
    if (world) {
      function skip(event) {
        if (!v.trip?.active || event.key === "Escape") return;
        if(event.type==="click" && event.target.closest?.(".dialog-top button,.scene-fx"))return;
        event.preventDefault();
        event.stopPropagation();
        if (dialog.dataset.returning) finishVisit(v);
        else v.trip.cancel();
      }
      for (const type of ["click","keydown","wheel"]) {
        dialog.addEventListener(type,skip,{...options,capture:true,passive:false});
      }
      window.addEventListener("resize",()=>v.trip?.cancel(),options);
    }
    dialog.addEventListener("cancel",leave,options);
    dialog.querySelector(".dialog-top button").onclick = leave;
    dialog.addEventListener("close",()=>{if (!dialog.open && v===visit) resetVisit()},options);
    window.addEventListener("studio:theme",()=>{
      if (dialog.dataset.returning) finishVisit(v);
      else for (const anim of v.animations) anim.cancel();
    },options);
    fly(v,false);
  }
  function countUp() {
    counters = all(".stat-grid > div > b").filter(el => /^\d+$/.test(el.textContent))
      .map(el => [el, el.textContent]);
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0,(now-start)/260));
      for (const [el, value] of counters) el.textContent = Math.round(Number(value)*(1-(1-t)**3));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  function warp() {
    const rays = layer(document.body, "sector-warp");
    for (let i=0;i<36;i++) {
      const ray = document.createElement("i");
      ray.style.transform = "rotate(" + (i*10 + i%3*2) + "deg) translateX(" + (8+i%7*4) + "vmax)";
      rays.append(ray);
    }
  }
  const flightTime = 2100;
  function courseZoom({name,code,rect}) {
    const scene = layer(document.body,"planet-launch");
    scene.style.setProperty("--launch-color",app.style.getPropertyValue("--course"));
    scene.style.setProperty("--flight",flightTime+"ms");
    app.style.setProperty("--archive-delay",flightTime-310+"ms");
    const width = Math.min(innerWidth,innerHeight)*.86;
    scene.style.setProperty("--globe-width",width+"px");
    scene.style.setProperty("--start-x",rect.left+rect.width/2-innerWidth/2+"px");
    scene.style.setProperty("--start-y",rect.top+rect.height/2-innerHeight*.43+"px");
    scene.style.setProperty("--start-scale",rect.width/width);
    window.Arcade.courseScene(scene,name);
    stopCourseSound = window.Arcade.flightSound?.("course",1,flightTime/1000,{world:{name}});
    const label=layer(scene,"arrival-label");
    const badge=document.createElement("b");
    badge.textContent=code;
    label.append(badge,document.createTextNode(name));
  }
  function mount(page, key, feedback) {
    const source = departure, from = previousPage;
    departure = null;
    previousPage = page;
    const first = previous === undefined;
    const changed = previous !== key;
    previous = key;
    const validate = feedback && feedback !== lastFeedback;
    lastFeedback = feedback;
    const intro = first && page === "home" && firstVisit();
    const fx = mode();
    if (find(".hero .skyline")) {
      const sky = document.createElement("span");
      sky.className = "sky-glints";
      sky.setAttribute("aria-hidden","true");
      find(".hero").append(sky);
    }
    const goal = find(".streak-pill progress")?.value;
    if (!document.hidden && fx !== "off" && goal > dailyGoal) find(".streak-pill")?.classList.add("changed");
    dailyGoal = goal;
    if (intro) {
      stagger(".stat-grid > div",35,105);
      stagger(".course-card",35,140);
      boot();
      return;
    }
    if (document.hidden || fx === "off") return;
    if (page === "practice") {
      if (validate) find(".feedback")?.classList.add("answer-tick");
      return;
    }
    if (!changed) return;
    if (fx === "minimal") {
      app.dataset.motion = "fade";
      timer = setTimeout(cancel, 140);
      return;
    }
    if (window.SectorFlight?.travel && (
      (from === "home" && page === "orbitarium") ||
      (from === "orbitarium" && page === "home")
    )) {
      window.SectorFlight.travel(source, scenery(page), page === "orbitarium");
      return;
    }
    const active = find(".nav-item.active");
    if (origin && active) {
      const to = active.getBoundingClientRect();
      active.style.setProperty("--nav-x",origin.left-to.left+"px");
      active.style.setProperty("--nav-y",origin.top-to.top+"px");
    }
    let effect = page;
    if (page === "home") {
      stagger(".stat-grid > div",35,105);
      stagger(".course-card",35,140);
    } else if (page === "learn" && launch) {
      effect = "launch";
      courseZoom(launch);
    } else if (page === "library") stagger(".problem-row,.topic-card",25,100);
    else if (page === "progress" || page === "coverage") countUp();
    else if (page === "assignments" || page === "skills") stagger(".assignment-card,.skill-item,.skill-satellite-grid > *",30,120);
    else if (page === "orbitarium") {
      if (!first) window.Arcade?.flightSound?.("entry",1,.30);
      warp();
    }
    app.dataset.motion = effect;
    timer = setTimeout(cancel, effect === "launch" ? flightTime : ["reference","bookmarks"].includes(page) ? 1210 : 340);
  }
  function selection() {
    if (mode() !== "off") find('[data-answer-option][aria-pressed=true]')?.classList.add("answer-tick");
  }
  document.addEventListener("keydown",enter,true);
  document.addEventListener("click",event => {
    const card = event.target.closest?.(".course-card");
    const canvas = card?.querySelector(".sector-planet");
    if (canvas?.offsetWidth && mode() === "full") {
      launch = {name:card.querySelector("h3").textContent,code:card.querySelector("p").textContent,rect:canvas.getBoundingClientRect()};
      setTimeout(() => {launch = null},0);
    }
  },true);
  // Navigation has already committed. Reveal the interactive archive on input.
  function skipFlight(event) {
    // Consume a skip on the map before it can open an obscured object.
    const inTransit = document.querySelector(".route-jump");
    const onMap = event.target.closest?.(".orbit-space")?.querySelector(".hyperjump");
    if (event.type === "pointerdown" && (onMap || (inTransit && event.target.closest?.("#content")))) {
      const map = event.target;
      const swallow = e => {
        if (e.target === map && e.detail) e.stopImmediatePropagation();
      };
      document.addEventListener("click",swallow,{once:true,capture:true});
      setTimeout(()=>document.removeEventListener("click",swallow,true),600);
    }
    window.SectorFlight?.cancel();
    if (app.dataset.motion === "launch") cancel();
  }
  for (const type of ["pointerdown","keydown","wheel"]) {
    document.addEventListener(type,skipFlight,{capture:true,passive:true});
  }
  function stopMotion() { window.SectorFlight?.cancel(); cancel(); }
  window.addEventListener("studio:theme",stopMotion);
  window.addEventListener("pagehide",stopMotion);
  function visibility() {
    root.toggleAttribute("data-paused",document.hidden);
    if (document.hidden) {
      stopMotion();
      if (visit?.dialog.dataset.returning) finishVisit(visit);
    }
  }
  document.addEventListener("visibilitychange",visibility);
  visibility();
  return {before,mount,selection,sector,land,resetVisit};
})();
