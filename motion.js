// Presentation only. Arcade owns the FX preference, click sounds and reward tones.
window.StudioMotion = (() => {
  const root = document.documentElement;
  const app = document.getElementById("app");
  const find = selector => app.querySelector(selector);
  const all = selector => [...app.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mode = () => root.dataset.fx === "off" ? "off" : reduced.matches ? "minimal" : root.dataset.fx;
  let previous, lastFeedback, origin, launch, timer, frame, booting = false;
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
    booting = false;
    delete app.dataset.motion;
    for (const el of layers.splice(0)) el.remove();
    for (const [el, value] of counters) el.textContent = value;
    counters = [];
  }
  function before() {
    origin = find(".nav-item.active")?.getBoundingClientRect();
    cancel();
  }
  function firstVisit() {
    try {
      if (sessionStorage.getItem("rpi-studio-booted")) return false;
      sessionStorage.setItem("rpi-studio-booted", "1");
      return true;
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
    booting = true;
    const shell = layer(document.body, "os-boot");
    shell.innerHTML = '<span class="lock-target"></span><span>ORBITARIUM OS · LINK ESTABLISHED</span>';
    copyPlanet(find(".brand-planet"), shell.firstElementChild);
    stagger(".stat-grid > div, .course-card", 35, 280, 650);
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
  function coursePulse({canvas, rect}) {
    const ghost = layer(document.body,"planet-launch");
    Object.assign(ghost.style, {top:rect.top+"px",left:rect.left+"px",width:rect.width+"px",height:rect.height+"px"});
    ghost.style.setProperty("--launch-color",app.style.getPropertyValue("--course"));
    copyPlanet(canvas,ghost);
  }
  function mount(page, key, feedback) {
    const first = previous === undefined;
    const changed = previous !== key;
    previous = key;
    const validate = feedback && feedback !== lastFeedback;
    lastFeedback = feedback;
    const intro = first && firstVisit() && page === "home";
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
    if (intro) {
      effect = "boot";
      boot();
    } else if (page === "home") {
      stagger(".stat-grid > div",35,105);
      stagger(".course-card",35,140);
    } else if (page === "learn" && launch) {
      effect = "launch";
      coursePulse(launch);
    } else if (page === "library") stagger(".problem-row,.topic-card",25,100);
    else if (page === "progress" || page === "coverage") countUp();
    else if (page === "assignments" || page === "skills") stagger(".assignment-card,.skill-item,.skill-satellite-grid > *",30,120);
    else if (page === "orbitarium") warp();
    app.dataset.motion = effect;
    timer = setTimeout(cancel, intro ? 1090 : ["reference","bookmarks"].includes(page) ? 1210 : 340);
  }
  function selection() {
    if (mode() !== "off") find('[data-answer-option][aria-pressed=true]')?.classList.add("answer-tick");
  }
  function skip() { if (booting) cancel(); }
  for (const event of ["keydown","pointerdown","click"]) document.addEventListener(event,skip,true);
  document.addEventListener("click",event => {
    const canvas = event.target.closest?.(".course-card")?.querySelector(".sector-planet");
    if (canvas && mode() === "full") {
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
  return {before,mount,selection};
})();
