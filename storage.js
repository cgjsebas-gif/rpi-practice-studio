/* One persistence boundary. Legacy source keys are never deleted. */
window.StudioStorage = (() => {
  const key = "rpi-studio-v3";
  const keys = [
    "rpi-studio-v1",
    "rpi-studio-v2",
    "rpi-studio-theme",
    "rpi-orbitarium-v1",
    "rpi-study-rewards-v1",
    "rpi-skills-v1",
  ];
  let envelope = { version: 3, domains: {} },
    blocked = false,
    message = "",
    originals = {};
  const clone = (value) => JSON.parse(JSON.stringify(value));
  function validate(value) {
    if (
      !value ||
      value.version !== 3 ||
      !value.domains ||
      typeof value.domains !== "object" ||
      Array.isArray(value.domains)
    )
      throw Error("Unsupported backup schema.");
    for (const [name, data] of Object.entries(value.domains)) {
      if (!keys.includes(name) || typeof data !== "string")
        throw Error("Invalid backup domain.");
    }
    return { version: 3, domains: { ...value.domains } };
  }
  function notify() {
    window.dispatchEvent(
      new CustomEvent("studio:storage", { detail: message }),
    );
  }
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      originals[key] = raw;
      try {
        envelope = validate(JSON.parse(raw));
      } catch {
        blocked = true;
        message =
          "Saved data needs recovery. Download a recovery copy before restoring a valid backup.";
      }
    } else {
      for (const name of keys) {
        const raw = localStorage.getItem(name);
        if (raw !== null) envelope.domains[name] = originals[name] = raw;
      }
    }
  } catch {
    message =
      "Storage is unavailable. Changes remain in this tab only; export a backup before leaving.";
  }
  // Rebase unrelated domains and stop on a stale same-domain save.
  let base=clone(envelope), conflict=false;
  function refresh(writing){
    const raw=localStorage.getItem(key);
    if(!raw)return;
    const disk=validate(JSON.parse(raw));
    for(const name of keys){
      if(disk.domains[name]===base.domains[name])continue;
      if(envelope.domains[name]!==base.domains[name] || (name===writing || name==="rpi-orbitarium-v1" || name==="rpi-studio-v2" && (name in base.domains || !writing))){
        conflict=true;
        message="Another tab changed your progress. This tab is paused. Export this copy in Backup & restore, then reload to use the other tab’s changes.";
        notify();
        return;
      }
      if(name in disk.domains)envelope.domains[name]=disk.domains[name];
      else delete envelope.domains[name];
    }
    base=disk;
  }
  window.addEventListener?.("storage",e=>{
    if(e.key===key&&!blocked&&!conflict)try{refresh()}catch{message="Check saved data before reloading.";notify()}
  });
  return {
    getItem(name) {
      return envelope.domains[name] ?? null;
    },
    setItem(name, value) {
      if (blocked) throw Error(message);
      if (!keys.includes(name)) throw Error("Unknown storage domain.");
      const next=String(value);
      if(!message && envelope.domains[name]===next)return true;
      try {
        if(!conflict)refresh(name);
        envelope.domains[name]=next;
        if(conflict)return false;
        localStorage.setItem(key, JSON.stringify(envelope));
        base=clone(envelope);
        message = "";
      } catch {
        envelope.domains[name]=next;
        message =
          "Storage is unavailable or full. Changes remain in this tab only; export a backup before leaving.";
      }
      notify();
      return !message;
    },
    snapshot() {
      return clone(envelope);
    },
    recovery() {
      return clone(originals);
    },
    status() {
      return message;
    },
    isBlocked() {
      return blocked;
    },
    previousDate(){
      try{const t=JSON.parse(localStorage.getItem("rpi-studio-recovery")).at;return t?" Saved "+new Date(t).toLocaleString():""}catch{return ""}
    },
    previous(){
      try{return validate(JSON.parse(localStorage.getItem("rpi-studio-recovery")).previous)}
      catch{return null}
    },
    replace(value) {
      const next = validate(value);
      if(!blocked)refresh();
      if(conflict)throw Error(message);
      // A restore is successful only when both recovery and replacement are durable.
      localStorage.setItem(
        "rpi-studio-recovery",
        JSON.stringify({ previous: envelope, originals, at:Date.now() }),
      );
      localStorage.setItem(key, JSON.stringify(next));
      envelope = next;
      base=clone(next);
      blocked = false;
      message = "";
      notify();
    },
  };
})();
