"use strict";
const StudyEngine = (() => {
  const units = {
    "": { d: "dimensionless", f: 1 },
    1: { d: "dimensionless", f: 1 },
    "%": { d: "dimensionless", f: 0.01 },
    m: { d: "length", f: 1 },
    cm: { d: "length", f: 0.01 },
    mm: { d: "length", f: 0.001 },
    km: { d: "length", f: 1000 },
    s: { d: "time", f: 1 },
    min: { d: "time", f: 60 },
    h: { d: "time", f: 3600 },
    kg: { d: "mass", f: 1 },
    g: { d: "mass", f: 0.001 },
    mol: { d: "amount", f: 1 },
    kmol: { d: "amount", f: 1000 },
    "m/s": { d: "speed", f: 1 },
    "cm/s": { d: "speed", f: 0.01 },
    "km/h": { d: "speed", f: 1 / 3.6 },
    "m/min": { d: "speed", f: 1 / 60 },
    "m/s^2": { d: "acceleration", f: 1 },
    "cm/s^2": { d: "acceleration", f: 0.01 },
    N: { d: "force", f: 1 },
    "N/m": { d: "spring-stiffness", f: 1 },
    kN: { d: "force", f: 1000 },
    J: { d: "energy", f: 1 },
    kJ: { d: "energy", f: 1000 },
    "N*m": { d: "torque", f: 1 },
    "kN*m": { d: "torque", f: 1000 },
    "N*s": { d: "impulse", f: 1 },
    "kg*m/s": { d: "impulse", f: 1 },
    "kg*m^2": { d: "inertia", f: 1 },
    "g*cm^2": { d: "inertia", f: 1e-7 },
    Hz: { d: "frequency", f: 1 },
    "kg*m^2/s": { d: "angular-momentum", f: 1 },
    rad: { d: "angle", f: 1 },
    deg: { d: "angle", f: Math.PI / 180 },
    "rad/s": { d: "omega", f: 1 },
    rpm: { d: "omega", f: (2 * Math.PI) / 60 },
    "rad/s^2": { d: "alpha", f: 1 },
    "m^3/s": { d: "volume-flow", f: 1 },
    "cm^3/s": { d: "volume-flow", f: 1e-6 },
    "L/s": { d: "volume-flow", f: 0.001 },
    "kg/s": { d: "mass-flow", f: 1 },
    "kg/min": { d: "mass-flow", f: 1 / 60 },
    "g/s": { d: "mass-flow", f: 0.001 },
    Pa: { d: "pressure", f: 1 },
    kPa: { d: "pressure", f: 1000 },
    bar: { d: "pressure", f: 1e5 },
    atm: { d: "pressure", f: 101325 },
    K: { d: "temperature", f: 1, o: 0 },
    "°C": { d: "temperature", f: 1, o: 273.15 },
    "°F": { d: "temperature", f: 5 / 9, o: 255.3722222222222 },
    "J/mol": { d: "molar-energy", f: 1 },
    "kJ/mol": { d: "molar-energy", f: 1000 },
    "mol/L/s": { d: "concentration-rate", f: 1 },
    "mol/m^3/s": { d: "concentration-rate", f: 0.001 },
  };
  const unitKey = (s) =>
    String(s || "")
      .trim()
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/[·⋅]/g, "*")
      .replace(/\s/g, "")
      .replace(/^C$/, "°C")
      .replace(/^F$/, "°F")
      .replace(/^degrees?$/i, "deg")
      .replace(/^m\/s2$/, "m/s^2")
      .replace(/^rad\/s2$/, "rad/s^2");
  function numeric(raw) {
    let s = String(raw).trim().replace(/[−–]/g, "-");
    if (s.length > 150) return NaN;
    const atom = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?";
    if (new RegExp("^" + atom + "$", "i").test(s)) return Number(s);
    let parts = s.split("/");
    if (
      parts.length === 2 &&
      parts.every((x) => new RegExp("^" + atom + "$", "i").test(x.trim()))
    ) {
      let a = Number(parts[0]),
        b = Number(parts[1]);
      return b !== 0 ? a / b : NaN;
    }
    return NaN;
  }
  function convert(value, from, to) {
    from = unitKey(from);
    to = unitKey(to);
    let a = units[from],
      b = units[to];
    if (!a || !b)
      return {
        error: "Unsupported unit. Choose a unit from the supported list.",
      };
    if (a.d !== b.d)
      return {
        error:
          "These units measure different quantities. Check the required dimension.",
      };
    let base = value * a.f + (a.o || 0);
    if (a.d === "temperature" && base < -1e-9)
      return { error: "An absolute temperature cannot be below 0 K." };
    return { value: (base - (b.o || 0)) / b.f };
  }
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .trim()
      .replace(/[−–]/g, "-")
      .replace(/²/g, "2")
      .replace(/³/g, "3")
      .replace(/\^/g, "")
      .replace(/[.,;:]$/, "")
      .replace(/\s+/g, " ");
  function grade(p, raw, unit) {
    if(p.tool==="math" && typeof CalculusCheck!=="undefined" && CalculusCheck.enabled(p)){
      const result=CalculusCheck.check(p,raw);
      if(result)return result;
    }
    if(p.courseCode && p.kind==="choice"){
      const choice=String(raw??"").trim().toUpperCase();
      if(!p.options.some(o=>o.value===choice))return {status:"invalid",message:"Choose one of the four options."};
      return p.answer.includes(choice)?{status:"correct",message:"Correct. Check your reasoning before moving on."}:
        {status:"incorrect",message:"Revisit the conditions in the question or request a hint."};
    }
    if(p.sourceId || (p.paper && p.kind==="choice")){
      const letter=String(raw??"").trim().toUpperCase();
      if(!p.options.includes(letter)) return {status:"invalid",message:"Select one of the listed choices."};
      return p.answer.includes(letter)?{status:"correct",message:"Your choice matches the exam key."}:{status:"incorrect",message:"Try again or request a hint. The answer is still hidden."};
    }
    if (p.kind === "pathway")return ReactionSteps.grade(p,raw);
    if (p.kind === "mechanism")
      return typeof MechanismStudio !== "undefined"
        ? MechanismStudio.grade(p, raw)
        : {
            status: "invalid",
            message: "Arrow tools unavailable. Reload to retry.",
          };
    if (p.kind === "molecule")
      return typeof MoleculeStudio !== "undefined"
        ? MoleculeStudio.grade(p, raw)
        : {
            status: "invalid",
            message: "Molecule tools unavailable. Reload to retry.",
          };
    if (!String(raw).trim())
      return { status: "invalid", message: "Enter your own response first." };
    if (typeof CalculusCheck !== "undefined" && CalculusCheck.enabled(p)) {
      const result = CalculusCheck.check(p,raw);
      if(result?.status) return result;
      if(result) raw = result.numeric;
    }
    if (p.kind === "rubric")
      return {
        status: "self",
        message:
          "Response recorded. Use the criteria below to assess your reasoning. The model answer stays hidden until you request it.",
      };
    if (p.kind === "number") {
      let x = numeric(raw);
      if (!Number.isFinite(x))
        return {
          status: "invalid",
          message:
            "Enter a finite number, scientific notation (for example 2.5e-3), or a fraction. Put units in the unit field.",
        };
      let c = convert(x, unit, p.units);
      if (c.error) return { status: "invalid", message: c.error };
      let diff = Math.abs(c.value - p.value),
        tol = Math.max(
          p.absTol ?? 1e-8,
          (p.relTol ?? 0.005) * Math.abs(p.value),
        );
      if (diff <= tol + Number.EPSILON * Math.max(1, Math.abs(p.value)))
        return {
          status: "correct",
          message:
            "Correct within the stated tolerance. Check that your reasoning supports the result.",
        };
      let message =
        "Not yet. Check the setup, arithmetic and requested quantity. The final answer remains hidden.";
      if (p.value !== 0 && Math.abs(c.value + p.value) <= tol)
        message =
          "The magnitude matches, but the sign differs. Recheck the positive direction or sign convention.";
      else if (diff < tol * 5)
        message =
          "Numerically close, but outside the stated tolerance. Keep more digits in intermediate steps.";
      return { status: "incorrect", message };
    }
    return p.answer.some((a) => norm(a) === norm(raw))
      ? {
          status: "correct",
          message: "Your response matches an accepted answer.",
        }
      : {
          status: "incorrect",
          message:
            "This response did not match the accepted concept labels. Check the distinction or use the rubric to self-assess an equivalent phrase.",
        };
  }
  function defaults() {
    return {
      version: 2,
      attempts: [],
      saved: [],
      crucial: [],
      drafts: {},
      converter: {value:"1",from:"m",to:"cm"},
      referenceQuery:"",
      builder:{topics:[],mode:"Guided practice",difficulty:"All",count:10,minutes:0},
      notes: {},
      checks: {},
      topicBookmarks: [],
      visited: [],
      hints: [],
      theme: "arcade", fx:"full", audio:false,
      route: { page: "home" },
      filters: {
        course: "All",
        hub: "All",
        difficulty: "All",
        type: "All",
        query: "",
        quick: "All",
        source: "All",
      },
      current: "q0",
      session: null,
    };
  }
  function sanitize(raw, problemIds, hubIds) {
    if (raw?.version !== undefined && ![1, 2].includes(raw.version))
      throw Error("Unsupported progress version");
    if (
      !raw ||
      typeof raw !== "object" ||
      !Array.isArray(raw.attempts) ||
      !Array.isArray(raw.saved) ||
      !Array.isArray(raw.crucial)
    )
      throw Error("Invalid progress structure");
    const ids = new Set(problemIds),
      hs = new Set(hubIds),
      s = defaults(),
      str = (v, max = Infinity) => (typeof v === "string" ? v.slice(0, max) : "");
    if(globalThis.Lab?.clean)s.lab=globalThis.Lab.clean(raw.lab,ids,hs);
    const builder=raw.builder;
    if(builder && typeof builder==="object"){
      if(Array.isArray(builder.topics))s.builder.topics=builder.topics.filter(id=>hs.has(id));
      if(builder.mode==="Practice exam")s.builder.mode=builder.mode;
      if(["All","Core","Foundation","Integration","Foundational","Exam-Level","Challenge"].includes(builder.difficulty))s.builder.difficulty=builder.difficulty;
      if(Number.isInteger(builder.minutes)&&builder.minutes>=0&&builder.minutes<=240)s.builder.minutes=builder.minutes;
      if(Number.isInteger(builder.count)&&builder.count>=1&&builder.count<=100)s.builder.count=builder.count;
    }
    s.referenceQuery=str(raw.referenceQuery,300);
    if(raw.converter && Object.hasOwn(units,raw.converter.from) && Object.hasOwn(units,raw.converter.to))
      s.converter={value:str(raw.converter.value,150),from:raw.converter.from,to:raw.converter.to};
    s.attempts = raw.attempts
      .filter(
        (a) =>
          a &&
          ids.has(a.id) &&
          typeof a.answer === "string" &&
          typeof a.correct === "boolean",
      )
      .map((a, i) => ({
        ...a,
        attemptId: str(a.attemptId, 300) || `legacy:${a.id}:${a.at}:${i}`,
        confidence: ["Guessed", "Unsure", "Confident"].includes(a.confidence)
          ? a.confidence
          : "",
        status: ["correct", "incorrect", "self"].includes(a.status)
          ? a.status
          : a.correct
            ? "correct"
            : "incorrect",
        answer: str(a.answer),
        work: str(a.work),
        at: Number.isFinite(Date.parse(a.at))
          ? a.at
          : new Date(0).toISOString(),
      }));
    for (const k of ["saved", "crucial"])
      s[k] = [...new Set(raw[k].filter((x) => ids.has(x)))];
    s.topicBookmarks = Array.isArray(raw.topicBookmarks)
      ? raw.topicBookmarks.filter((x) => hs.has(x))
      : [];
    s.visited = Array.isArray(raw.visited)
      ? raw.visited.filter((x) => hs.has(x)).slice(0, 12)
      : [];
    for (const [id, d] of Object.entries(raw.drafts || {}))
      if (ids.has(id) && d && typeof d === "object")
        s.drafts[id] = {
          answer: str(d.answer),
          work: str(d.work),
          units: str(d.units, 30),
          scratchpad: str(d.scratchpad),
          organization: Array.isArray(d.organization)?d.organization.slice(0,4).map(Boolean):[],
          moleculeScratch: str(d.moleculeScratch),
          mechanismScratch: str(d.mechanismScratch),
        };
    for (const [id, n] of Object.entries(raw.notes || {}))
      if (hs.has(id)) s.notes[id] = str(n);
    for (const [id, c] of Object.entries(raw.checks || {}))
      if (hs.has(id) && Array.isArray(c))
        s.checks[id] = c.slice(0, 20).map(Boolean);
    s.hints = Array.isArray(raw.hints)
      ? raw.hints
          .filter(
            (x) =>
              x &&
              ids.has(x.id) &&
              ["clarify", "hint", "setup", "calculate", "solution"].includes(
                x.level,
              ),
          )
          .slice(-10000)
      : [];
    s.fx=["minimal","off"].includes(raw.fx)?raw.fx:"full";
    s.audio=raw.audio===true;
    s.theme = ["system", "light", "dark","arcade"].includes(raw.theme)
      ? raw.theme
      : "system";
    s.current = ids.has(raw.current) ? raw.current : "q0";
    if (raw.filters && typeof raw.filters === "object")
      for (const k of Object.keys(s.filters))
        if (typeof raw.filters[k] === "string")
          s.filters[k] = str(raw.filters[k], 300);
    if (
      raw.route &&
      [
        "home",
        "learn",
        "hub",
        "practice",
        "library",
        "builder",
        "mistakes",
        "bookmarks",
        "reference",
        "progress",
        "coverage",
        "search",
        "summary",
        "orbitarium",
        "assignments",
        "skills",
        "settings",
      ].includes(raw.route.page)
    )
      s.route = {
        page: raw.route.page,
        id: hs.has(raw.route.id) ? raw.route.id : undefined,
        mode: str(raw.route.mode, 30),
      };
    let z = raw.session;
    if (
      z &&
      typeof z === "object" &&
      Array.isArray(z.ids) &&
      z.ids.length &&
      z.ids.length <= Math.max(100, ids.size) &&
      z.ids.every((id) => ids.has(id))
    ) {
      s.session = {
        ...z,
        ids: z.ids.slice(),
        index: Math.min(
          Math.max(Number.isInteger(z.index) ? z.index : 0, 0),
          z.ids.length - 1,
        ),
        responses: {},
        started: Number.isFinite(z.started) ? z.started : Date.now(),
        deadline: Number.isFinite(z.deadline) ? z.deadline : null,
        completed: !!z.completed,
        mode: str(z.mode, 30),
      };
      delete s.session.times;
      if(z.times&&typeof z.times==="object"){
        s.session.times={};
        for(const id of z.ids){
          const t=z.times[id];
          if(!Number.isFinite(t?.ms)||t.ms<0)continue;
          s.session.times[id]={ms:t.ms};
          for(const k of ["hint","miss"])if(Number.isFinite(t[k])&&t[k]>=0&&t[k]<=t.ms)s.session.times[id][k]=t[k];
        }
      }
      if(z.calcDrafts!==undefined){
        s.session.calcDrafts={};
        for(const id of z.ids){
          const d=z.calcDrafts?.[id];
          if(d && typeof d==="object")s.session.calcDrafts[id]={answer:str(d.answer),work:str(d.work),units:str(d.units,30),scratchpad:str(d.scratchpad),organization:Array.isArray(d.organization)?d.organization.slice(0,4).map(Boolean):[],moleculeScratch:str(d.moleculeScratch),mechanismScratch:str(d.mechanismScratch)};
        }
      }
      for (const [i, a] of Object.entries(z.responses || {}))
        if (
          /^\d+$/.test(i) &&
          +i < z.ids.length &&
          a &&
          ["correct", "incorrect", "self", "skipped", "submitted"].includes(
            a.status,
          )
        )
          s.session.responses[i] = {
            status: a.status,
            submittedAt: Number.isFinite(Date.parse(a.submittedAt))
              ? a.submittedAt
              : null,
            answer: str(a.answer),
            work: str(a.work),
            units: str(a.units, 30),
            selfAssessed: !!a.selfAssessed,
            confidence: ["Guessed", "Unsure", "Confident"].includes(
              a.confidence,
            )
              ? a.confidence
              : "",
            hints: Array.isArray(a.hints)
              ? a.hints.filter((x) => typeof x === "string")
              : [],
          };
    }
    if (s.route.page === "summary" && !s.session) s.route = { page: "home" };
    return s;
  }
  function stats(attempts, ids) {
    let relevant = attempts.filter((a) => ids.includes(a.id));
    return {
      attempts: relevant.length,
      correct: relevant.filter((a) => a.correct).length,
      unique: new Set(relevant.map((a) => a.id)).size,
      self: relevant.filter((a) => a.selfAssessed).length,
    };
  }
  function submitExam(session, index, draft, now = Date.now()) {
    if (
      !session ||
      session.completed ||
      index < 0 ||
      index >= session.ids.length ||
      session.deadline <= now ||
      session.responses[index]?.status === "submitted" ||
      !String(draft.answer || "").trim()
    )
      return false;
    session.responses[index] = {
      status: "submitted",
      submittedAt: new Date(now).toISOString(),
      answer: String(draft.answer),
      work: String(draft.work || ""),
      units: String(draft.units || "").slice(0, 30),
      hints: [],
    };
    return true;
  }
  function finishExam(session, questions, now = Date.now()) {
    if (!session || session.completed) return [];
    session.completed = true;
    session.finished = now;
    const attempts = [];
    session.ids.forEach((id, index) => {
      const response = session.responses[index],
        p = questions.find((p) => p.id === id);
      if (!p || response?.status !== "submitted") return;
      const result = grade(p, response.answer, response.units);
      response.status =
        result.status === "invalid" ? "incorrect" : result.status;
      attempts.push({
        id,
        attemptId: `session:${session.started}:${id}`,
        confidence: response.confidence || "",
        answer: response.answer,
        work: response.work,
        units: response.units,
        status: response.status,
        correct: response.status === "correct",
        at: new Date(now).toISOString(),
        sessionStarted: session.started,timed:true,activeMs:session.times?.[id]?.ms,
      });
    });
    return attempts;
  }
  function latest(attempts, ids) {
    const allowed = new Set(ids),
      map = new Map();
    for (const a of attempts)
      if (allowed.has(a.id) && ["correct", "incorrect"].includes(a.status))
        map.set(a.id, a);
    return [...map.values()];
  }
  function mastery(attempts, ids) {
    const rows = latest(attempts, ids);
    return {
      correct: rows.filter((a) => a.correct && !a.assisted && !a.failedAttempt && !["Unsure","Guessed"].includes(a.confidence) && !a.selfAssessed).length,
      total: ids.length,
      assessed: rows.length,
      self: rows.filter((a) => a.selfAssessed).length,
    };
  }
  function redemption(attempts) {
    const rows = new Map(),
      seen = new Set();
    attempts.forEach((a, i) => {
      if (!["correct", "incorrect"].includes(a.status)) return;
      const key = a.attemptId || `legacy:${a.id}:${a.at}:${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      const r = rows.get(a.id) || { pending: false, wins: 0 };
      if (!a.correct || a.failedAttempt || a.confidence === "Guessed") {
        r.pending = true;
        r.wins = 0;
        r.missedAt=Date.parse(a.at);
      } else if (r.pending && !a.assisted && !a.selfAssessed && a.confidence!=="Unsure") {
        r.wins++;
        if (r.wins >= 2 && Date.parse(a.at)-r.missedAt>=86400000) r.pending = false;
      }
      rows.set(a.id, r);
    });
    return [...rows].filter(([, r]) => r.pending).map(([id]) => id);
  }
  function needsReview(attempts, ids) {
    return latest(attempts, ids)
      .filter((a) => !a.correct)
      .map((a) => a.id);
  }
  function reviewDue(attempts, ids, now = Date.now()) {
    const pending = new Set(redemption(attempts));
    const runs=new Map();
    for(const a of attempts){
      if(!["correct","incorrect"].includes(a.status))continue;
      const prev=runs.get(a.id), at=Date.parse(a.at);
      const clean=a.correct&&!a.assisted&&!a.failedAttempt&&!a.selfAssessed&&!["Guessed","Unsure"].includes(a.confidence);
      if(!clean)runs.delete(a.id);
      else if(!prev||at-prev.at>=86400000)runs.set(a.id,{at,count:(prev?.count||0)+1});
    }
    return latest(attempts, ids)
      .filter(
        (a) =>
          pending.has(a.id) ||
          !a.correct ||
          (Number.isFinite(Date.parse(a.at)) &&
            now - Date.parse(a.at) >= (a.selfAssessed||a.assisted||a.failedAttempt||["Guessed","Unsure"].includes(a.confidence)?1:[3,7,14,30][Math.min(3,(runs.get(a.id)?.count||1)-1)]) * 86400000),
      )
      .map((a) => a.id);
  }
  return {
    units,
    unitKey,
    numeric,
    convert,
    grade,
    defaults,
    sanitize,
    stats,
    submitExam,
    finishExam,
    mastery,
    needsReview,
    redemption,
    reviewDue,
  };
})();
if (typeof module !== "undefined") module.exports = StudyEngine;
