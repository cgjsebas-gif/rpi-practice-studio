window.SkillStudio = (() => {
  const items = [
    {
      id: "skill-1",
      title: "Cisco Python Essentials 1",
      hours: 30,
      priority: 10,
      url: "https://pythoninstitute.org/netacad",
      phase: 0,
    },
    {
      id: "skill-2",
      title: "MATLAB Onramp",
      hours: 2,
      priority: 9,
      url: "https://matlabacademy.mathworks.com/",
      phase: 0,
    },
    {
      id: "skill-3",
      title: "AIChE membership registration",
      hours: 0.5,
      priority: 9,
      url: "https://ccps.aiche.org/education/safety-and-chemical-engineering-education-sache-certificate-program",
      phase: 0,
    },
    {
      id: "skill-4",
      title: "GitHub Student Developer Pack registration",
      hours: 0.5,
      priority: 8,
      url: "https://education.github.com/pack",
      phase: 0,
    },
    {
      id: "skill-5",
      title: "NumPy, Pandas and Matplotlib",
      hours: 12,
      priority: 10,
      url: "https://pythoninstitute.org/netacad",
      phase: 1,
    },
    {
      id: "skill-6",
      title: "Linear algebra fundamentals",
      hours: 10,
      priority: 9,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 1,
    },
    {
      id: "skill-7",
      title: "Excel and Solver",
      hours: 4,
      priority: 9,
      url: "https://learn.microsoft.com/en-us/credentials/certifications/mos-excel-associate-m365-apps/",
      phase: 1,
    },
    {
      id: "skill-8",
      title: "Git and GitHub fundamentals",
      hours: 3,
      priority: 8,
      url: "https://education.github.com/pack",
      phase: 1,
    },
    {
      id: "skill-9",
      title: "Introductory SAChE modules",
      hours: 4,
      priority: 9,
      url: "https://ccps.aiche.org/education/safety-and-chemical-engineering-education-sache-certificate-program",
      phase: 1,
    },
    {
      id: "skill-10",
      title: "Simulink Onramp",
      hours: 3,
      priority: 9,
      url: "https://matlabacademy.mathworks.com/",
      phase: 2,
    },
    {
      id: "skill-11",
      title: "Control Design Onramp",
      hours: 3,
      priority: 9,
      url: "https://matlabacademy.mathworks.com/",
      phase: 2,
    },
    {
      id: "skill-12",
      title: "SciPy and numerical methods",
      hours: 8,
      priority: 10,
      url: "https://pythoninstitute.org/netacad",
      phase: 2,
    },
    {
      id: "skill-13",
      title: "Reaction kinetics project",
      hours: 12,
      priority: 10,
      url: "https://matlabacademy.mathworks.com/",
      phase: 2,
    },
    {
      id: "skill-14",
      title: "Probability and statistics",
      hours: 6,
      priority: 9,
      url: "https://matlabacademy.mathworks.com/",
      phase: 2,
    },
    {
      id: "skill-15",
      title: "Google Machine Learning Crash Course",
      hours: 15,
      priority: 9,
      url: "https://developers.google.com/machine-learning/crash-course",
      phase: 3,
    },
    {
      id: "skill-16",
      title: "Kaggle Intro to Machine Learning",
      hours: 4,
      priority: 9,
      url: "https://www.kaggle.com/learn/intro-to-machine-learning",
      phase: 3,
    },
    {
      id: "skill-17",
      title: "MathWorks Machine Learning Onramp",
      hours: 2,
      priority: 9,
      url: "https://matlabacademy.mathworks.com/",
      phase: 3,
    },
    {
      id: "skill-18",
      title: "Applied ChemE machine learning project",
      hours: 12,
      priority: 9,
      url: "https://skillsbuild.org/",
      phase: 3,
    },
    {
      id: "skill-19",
      title: "IBM Use a Quantum Computer Today",
      hours: 5,
      priority: 8,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 4,
    },
    {
      id: "skill-20",
      title: "IBM Basics of Quantum Information",
      hours: 15,
      priority: 8,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 4,
    },
    {
      id: "skill-21",
      title: "Qiskit programming exercises",
      hours: 8,
      priority: 8,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 4,
    },
    {
      id: "skill-22",
      title: "Complex numbers and tensor products",
      hours: 5,
      priority: 9,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 4,
    },
    {
      id: "skill-23",
      title: "Qiskit Nature molecular simulation",
      hours: 10,
      priority: 8,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 5,
    },
    {
      id: "skill-24",
      title: "Classical vs. quantum benchmark",
      hours: 12,
      priority: 8,
      url: "https://quantum.cloud.ibm.com/learning/en/courses",
      phase: 5,
    },
    {
      id: "skill-25",
      title: "Portfolio documentation",
      hours: 6,
      priority: 8,
      url: "https://education.github.com/pack",
      phase: 5,
    },
    {
      id: "skill-26",
      title: "Resume and LinkedIn updates",
      hours: 2,
      priority: 8,
      url: "https://skillsbuild.org/",
      phase: 5,
    },
    {
      id: "skill-27",
      title: "Aspen Plus and process simulation",
      hours: 0,
      priority: 10,
      url: "https://esupport.aspentech.com/UniversityTrainingHome",
      phase: 6,
    },
    {
      id: "skill-28",
      title: "IBM SkillsBuild course",
      hours: 0,
      priority: 9,
      url: "https://skillsbuild.org/",
      phase: 6,
    },
    {
      id: "skill-29",
      title: "NVIDIA deep learning course",
      hours: 0,
      priority: 7,
      url: "https://www.nvidia.com/en-us/training/self-paced-courses/?section=free-courses",
      phase: 6,
    },
    {
      id: "skill-30",
      title: "SOLIDWORKS academic certification",
      hours: 0,
      priority: 5,
      url: "https://www.solidworks.com/certifications/academic-certification",
      phase: 6,
    },
    {
      id: "skill-31",
      title: "MOS Excel Associate certification",
      hours: 0,
      priority: 9,
      url: "https://learn.microsoft.com/en-us/credentials/certifications/mos-excel-associate-m365-apps/",
      phase: 6,
    },
  ];
  const projects=[
    ["Python kinetics simulator",12,10,5,"Numerical integration · Compare a simulated first-order decay with the analytical curve and publish an error plot."],
    ["MATLAB PID controller tuning",10,9,11,"Feedback control · Compare two tunings on a simulated step response. Report overshoot, settling time and actuator limits."],
    ["Excel Solver process optimization",6,9,31,"Constrained optimization · Submit a cost model, constraints, feasible solution and a sensitivity table for two feed prices."],
    ["Aspen Plus distillation simulation",14,10,27,"Separations · Deliver a flowsheet, property-method rationale, mass balance and reflux sensitivity plot."],
    ["Heat-exchanger performance dashboard",8,9,5,"Energy balances · Plot hot and cold duties from simulated data, explain discrepancies and annotate fouling trends."],
    ["Process safety case study",6,9,3,"Hazard analysis · Review a published incident and diagram the failed barriers, evidence and proposed safeguards."],
    ["Reactor yield prediction",12,9,18,"Model validation · Compare a regression baseline to a nonlinear model on held-out simulation runs and explain residuals."],
    ["GitHub engineering portfolio",5,8,25,"Reproducibility · Document two projects with inputs, environment, run instructions, test results and engineering limitations."]
  ];
  projects.forEach(([title,hours,priority,resource,brief],i)=>items.push({
    id:"skill-"+(32+i),title,hours,priority,brief,url:items[resource-1].url,phase:7
  }));
  const phases = [
    "Weeks 1\u20132 \u00b7 Foundations",
    "Weeks 3\u20134 \u00b7 Scientific computing",
    "Weeks 5\u20136 \u00b7 Engineering applications",
    "Weeks 7\u20138 \u00b7 Machine learning",
    "Weeks 9\u201310 \u00b7 Quantum computing",
    "Weeks 11\u201312 \u00b7 Applied quantum and portfolio",
    "Optional extensions \u00b7 outside your 12-week schedule",
    "Portfolio projects · Applied chemical engineering",
  ];
  const extraLinks = {
    "skill-3": ["https://www.aiche.org/community/students"],
    "skill-5": [
      "https://numpy.org/learn/",
      "https://pandas.pydata.org/docs/getting_started/index.html",
      "https://matplotlib.org/stable/tutorials/index.html",
    ],
    "skill-6": [
      "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    ],
    "skill-7": [
      "https://support.microsoft.com/en-us/excel/define-and-solve-a-problem-by-using-solver",
    ],
    "skill-8": ["https://skills.github.com/"],
    "skill-12": ["https://docs.scipy.org/doc/scipy/tutorial/"],
    "skill-14": [
      "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
    ],
    "skill-23": ["https://qiskit-community.github.io/qiskit-nature/"],
    "skill-25": ["https://docs.github.com/en/pages"],
  };
  for (const item of items)
    if (extraLinks[item.id]) item.url = extraLinks[item.id][0];
  const key = "rpi-skills-v1",
    esc = (s) =>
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
  let message = "";
  function validate(d) {
    if (
      !d ||
      d.version !== 1 ||
      !d.entries ||
      typeof d.entries !== "object" ||
      Array.isArray(d.entries)
    )
      throw Error("Invalid skills backup");
    const entries = {};
    for (const item of items) {
      const a = d.entries[item.id];
      if (!a) continue;
      if (typeof a !== "object" || typeof a.done !== "boolean")
        throw Error("Invalid skill completion");
      if (a.done && (typeof a.completed !== "string" || !Number.isFinite(Date.parse(a.completed))))
        throw Error("Completed skills need a valid completion date");
      entries[item.id] = {
        done: a.done,
        completed:
          typeof a.completed === "string" &&
          Number.isFinite(Date.parse(a.completed))
            ? a.completed
            : "",
        notes: String(a.notes || ""),
        evidence: safeURL(a.evidence),
        rewarded: !!a.rewarded,
      };
    }
    return { version: 1, entries };
  }
  function safeURL(v) {
    try {
      const u = new URL(v);
      return ["https:", "http:"].includes(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  }
  function read() {
    const s = StudioStorage.getItem(key);
    return s ? validate(JSON.parse(s)) : { version: 1, entries: {} };
  }
  function write(s) {
    if (!StudioStorage.setItem(key, JSON.stringify(validate(s))))
      throw Error("Unable to save. Export a backup before leaving.");
  }
  function toggle(id, done) {
    message = "";
    try {
      const s = read(),
        a = s.entries[id] || {
          done: false,
          notes: "",
          evidence: "",
          rewarded: false,
        };
      if (!items.some((x) => x.id === id)) return;
      a.completed = done ? a.completed || new Date().toISOString() : "";
      a.done = done;
      s.entries[id] = a;
      write(s);
      if (done) {
        const rewards = JSON.parse(
          StudioStorage.getItem("rpi-study-rewards-v1") ||
            '{"version":1,"events":[]}',
        );
        const already = StudyConsistency.validate(rewards).events.some(
          (e) => e.id === "mission:skill:" + id,
        );
        if (!already && !StudyConsistency.record("mission", "skill:" + id))
          throw Error(
            "Skill saved, but streak credit could not be saved. Reload Skills and use Retry streak credit.",
          );
        a.rewarded = true;
        write(s);
      }
      go("skills");
    } catch (e) {
      message = e.message;
      go("skills");
    }
  }
  function save(id) {
    try {
      const s = read(),
        a = s.entries[id] || { done: false, completed: "", rewarded: false };
      a.notes = document.getElementById("note-" + id).value;
      const value = document.getElementById("proof-" + id).value.trim();
      if (value && !safeURL(value))
        throw Error("Use a complete http or https link.");
      a.evidence = value;
      s.entries[id] = a;
      write(s);
      document.getElementById("status-" + id).textContent = "Saved locally.";
    } catch (e) {
      document.getElementById("status-" + id).textContent = e.message;
    }
  }
  const lore = [
    [
      "Aurora Array",
      "surveys auroral rivers for traces of self-organizing catalysts",
    ],
    [
      "Kestrel Relay",
      "trains tiny robotic chemists to predict storms inside miniature reactors",
    ],
    [
      "Prism Observatory",
      "maps crystal-cloud spectra and searches for new separation membranes",
    ],
    [
      "Lattice Lab",
      "studies quantum fireflies whose signals encode molecular energy levels",
    ],
    [
      "Helix Station",
      "cultivates zero-gravity forests of heat-exchanging nanofibers",
    ],
    [
      "Sentinel Beacon",
      "detects imaginary reactor anomalies before they disturb the sleeping moons",
    ],
  ];
  function satellite(item, i) {
    const [name, research] = lore[i % lore.length];
    return {
      name: name + " " + ["Dawn","Zenith","Vesper","Solstice","Meridian","Equinox","Horizon"][Math.floor(i/6)],
      bio: `Built through your work on “${item.title}”, this research satellite ${research}. Its crew of ${["clockwork owls", "silicon salamanders", "starlight botanists"][i % 3]} turns each discovery into a new chapter of the ${item.title} archive. Fictional research; a real learning milestone.`,
    };
  }
  function satellites(done=completed()) {
    try {
      read();
      return `<section class="skill-satellites"><h2>Research satellites · ${done.length}</h2><p>Completed skills launch research stations. <button onclick="go('skills')">Open Skills & Certifications</button></p><div class="skill-satellite-grid">${
        done
          .map((x) => {
            const i = x.skillIndex,
              b = satellite(x, i);
            return `<button type="button" class="station-card" onclick="SkillStudio.openSatellite('${x.id}',this)"><canvas data-station="${x.stationDesign}" width="90" height="64" aria-hidden="true"></canvas><strong>${esc(b.name)}</strong><span>${esc(x.title)}</span></button>`;
          })
          .join("") ||
        "<p>No satellites in this sector yet.</p>"
      }</div></section>`;
    } catch {
      return "<p>Skills data needs recovery; export a backup before editing.</p>";
    }
  }
  function view() {
    try {
      const s = read(),
        done = items.filter((x) => s.entries[x.id]?.done).length;
      return `<section><p role="status">${esc(message)}</p><h1 id="main-heading" tabindex="-1">Skills & Certifications</h1><p>Your 12-week roadmap, separate from coursework practice. The original roadmap is followed by optional resources and eight projects with suggested budgets. Completion is self-reported, not verification of a credential.</p><div class="panel"><h2>${done}/${items.length} milestones complete</h2><progress max="${items.length}" value="${done}" aria-label="Skills completed"></progress><p>Each completion launches one research satellite and qualifies today for your streak. Unchecking removes the satellite. Rechecking does not award another streak day or XP for the same item.</p><button onclick="go('orbitarium')">Visit research satellites</button></div><details class="panel"><summary>Your priority ranking</summary><ul><li>Python and scientific computing — 10/10</li><li>Aspen Plus and process simulation — 10/10</li><li>Excel and engineering data analysis — 9/10</li><li>AIChE SAChE process safety — 9/10</li><li>MATLAB, Simulink and process control — 9/10</li><li>Applied AI and machine learning — 9/10</li><li>Linear algebra and statistics — 9/10</li><li>GitHub and technical projects — 8/10</li><li>Quantum computing and Qiskit — 8/10</li><li>NVIDIA deep learning — 7/10</li><li>SOLIDWORKS — 5/10</li></ul></details>${phases
        .map(
          (phase, p) =>
            `<section><h2>${esc(phase)}</h2>${items
              .filter((x) => x.phase === p)
              .map((x) => {
                const a = s.entries[x.id] || {};
                return `<article class="panel skill-item"><label class="check"><input type="checkbox" ${a.done ? "checked" : ""} onchange="SkillStudio.toggle('${x.id}',this.checked)"><strong>${esc(x.title)}</strong></label>${x.brief?"<p>"+esc(x.brief)+"</p>":""}<p>${x.hours ? x.hours + " estimated hours · " : ""}Priority ${x.priority}/10 ${a.done ? "· Completed " + esc(new Date(a.completed).toLocaleDateString()) : ""}</p>${a.done && !a.rewarded ? `<button onclick="SkillStudio.toggle('${x.id}',true)">Retry streak credit</button>` : ""}<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Open learning resource ↗</a>${(
                  extraLinks[x.id] || []
                )
                  .slice(1)
                  .map(
                    (url, i) =>
                      ` · <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Additional resource ${i + 2} ↗</a>`,
                  )
                  .join(
                    "",
                  )}<details><summary>Notes & evidence</summary><p>Links may open a provider catalog or supporting resource. Confirm course availability, access and certificate requirements with the provider. For projects, record your deliverable here.</p><label>Notes / what I learned<textarea id="note-${x.id}" maxlength="4000">${esc(a.notes)}</textarea></label><label>Certificate or portfolio URL<input id="proof-${x.id}" type="url" value="${esc(a.evidence)}"></label><button onclick="SkillStudio.save('${x.id}')">Save notes</button><span id="status-${x.id}" role="status"></span></details></article>`;
              })
              .join("")}</section>`,
        )
        .join("")}</section>`;
    } catch {
      return "<h1>Skills data needs recovery</h1><p>Export your backup before editing. Existing data has been preserved.</p>";
    }
  }
  function completed() {
    try {
      const s = read();
      // Five palettes, three panel heights and two offsets repeat together at 30.
      // Rank before slicing into sectors. Keep the skill ID and research bio stable.
      return items.filter(x=>s.entries[x.id]?.done)
        .sort((a,b)=>Date.parse(s.entries[a.id].completed)-Date.parse(s.entries[b.id].completed))
        .map((item,rank)=>({...item,stationDesign:rank%30,skillIndex:items.indexOf(item)}));
    } catch {
      return [];
    }
  }
  function drawSatellites(ctx, t, fleet = completed()) {
    return fleet.map((item, i, all) => {
      const angle = (i * Math.PI * 2) / all.length + t * 0.4,
        x = 500 + Math.cos(angle) * 455,
        y = 310 + Math.sin(angle) * 270;
      const index=item.stationDesign;
      OrbitCompanions.sprite(ctx,{kind:"station",index},x,y,t*11);
      return {x,y,id:item.id,title:satellite(item,item.skillIndex).name+" · "+item.title};
    });
  }
  function openSatellite(id,source) {
    const item=completed().find(x=>x.id===id), entry=read().entries[id];
    if(!item||!entry?.done)return;
    window.Orbitarium.showStation(item,item.stationDesign,satellite(item,item.skillIndex),entry.completed,source);
  }
  return {
    view,
    satellites,satellite,
    toggle,
    save,
    validate,
    items,
    completed,
    drawSatellites,
    openSatellite,
  };
})();
