// Presentation only. Arcade owns the FX preference, click sounds and reward tones.
window.StudioMotion = (() => {
  const root = document.documentElement;
  const app = document.getElementById("app");
  const find = selector => app.querySelector(selector);
  const all = selector => [...app.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mode = () => root.dataset.fx === "off" ? "off" : reduced.matches ? "minimal" : root.dataset.fx;
  let previous, lastFeedback, origin, launch, timer, frame, gate;
  let counters = [], dailyGoal;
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
    clearTimeout(timer);
    cancelAnimationFrame(frame);

    delete app.dataset.motion;
    for (const el of layers.splice(0)) el.remove();
    for (const [el, value] of counters) el.textContent = value;
    counters = [];
  }
  function before() {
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
  function sector(direction) {
    if (!direction || mode() === "off" || document.hidden) return;
    const results = find("#orbit-results");
    if (!results) return;
    results.style.setProperty("--drift", direction > 0 ? "32px" : "-32px");
    for (const el of results.querySelectorAll(".orbit-space,.planet-grid,.skill-satellite-grid,.orbit-sector span")) {
      el.classList.add(mode() === "full" ? "sector-arrival" : "quiet-arrival");
    }
  }
  function land(source) {
    const surface = find("#orbit-dialog .planet-profile .surface");
    if (!surface || mode() === "off" || document.hidden) return;
    if (mode() === "minimal") {
      surface.classList.add("quiet-arrival");
      return;
    }
    const dialog = surface.closest("dialog");
    const target = dialog.getBoundingClientRect();
    if (source) {
      dialog.style.setProperty("--from-x",source.x-target.left-target.width/2+"px");
      dialog.style.setProperty("--from-y",source.y-target.top-target.height/2+"px");
      dialog.style.setProperty("--from-size",Math.max(.04,source.width/target.width));
    }
    dialog.classList.add("planet-landing");
    dialog.addEventListener("close",() => {
      dialog.classList.remove("planet-landing");
      for (const key of ["--from-x","--from-y","--from-size"]) dialog.style.removeProperty(key);
    },{once:true});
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
  function courseZoom({canvas, rect}) {
    const ghost = layer(document.body,"planet-launch");
    Object.assign(ghost.style, {top:rect.top+"px",left:rect.left+"px",width:rect.width+"px",height:rect.height+"px"});
    ghost.style.setProperty("--launch-color",app.style.getPropertyValue("--course"));
    const destination = find("#content").getBoundingClientRect();
    ghost.style.setProperty("--zoom-x",destination.left+destination.width/2-rect.left-rect.width/2+"px");
    ghost.style.setProperty("--zoom-y",innerHeight*.42-rect.top-rect.height/2+"px");
    ghost.style.setProperty("--zoom-size",Math.min(innerWidth,innerHeight)*1.65/rect.width);
    copyPlanet(canvas,ghost);
  }
  function mount(page, key, feedback) {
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
    else if (page === "orbitarium") warp();
    app.dataset.motion = effect;
    timer = setTimeout(cancel, ["reference","bookmarks"].includes(page) ? 1210 : 340);
  }
  function selection() {
    if (mode() !== "off") find('[data-answer-option][aria-pressed=true]')?.classList.add("answer-tick");
  }
  document.addEventListener("keydown",enter,true);
  document.addEventListener("click",event => {
    const canvas = event.target.closest?.(".course-card")?.querySelector(".sector-planet");
    if (canvas?.offsetWidth && mode() === "full") {
      launch = {canvas,rect:canvas.getBoundingClientRect()};
      setTimeout(() => {launch = null},0);
    }
  },true);
  window.addEventListener("studio:theme",cancel);
  window.addEventListener("pagehide",cancel);
  function visibility() {
    root.toggleAttribute("data-paused",document.hidden);
    if (document.hidden) cancel();
  }
  document.addEventListener("visibilitychange",visibility);
  visibility();
  return {before,mount,selection,sector,land};
})();
