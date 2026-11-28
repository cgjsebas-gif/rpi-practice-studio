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
  const phases = [
    "Weeks 1\u20132 \u00b7 Foundations",
    "Weeks 3\u20134 \u00b7 Scientific computing",
    "Weeks 5\u20136 \u00b7 Engineering applications",
    "Weeks 7\u20138 \u00b7 Machine learning",
    "Weeks 9\u201310 \u00b7 Quantum computing",
    "Weeks 11\u201312 \u00b7 Applied quantum and portfolio",
    "Optional extensions \u00b7 outside your 12-week schedule",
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
        notes: String(a.notes || "").slice(0, 4000),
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
      name: name + " " + String(i + 1).padStart(2, "0"),
      bio: `Built through your work on “${item.title}”, this research satellite ${research}. Its crew of ${["clockwork owls", "silicon salamanders", "starlight botanists"][i % 3]} turns each discovery into a new chapter of the ${item.title} archive. Fictional research; a real learning milestone.`,
    };
  }
  function icon(i) {
    return `<svg viewBox="0 0 80 60" width="100" height="75" aria-hidden="true" shape-rendering="crispEdges"><g fill="${["#6ba8e0", "#b9a0f5", "#62c6a9", "#e0b363"][i % 4]}" stroke="currentColor" stroke-width="2"><path d="M5 20h20v24H5zM55 20h20v24H55z"/><path d="M30 16h20v32H30z"/><path d="M25 28h5m20 0h5M40 16V6m-8 0h16"/><path d="M10 20v24m10-24v24m40-24v24m10-24v24M5 32h20m30 0h20"/></g></svg>`;
  }
  function satellites() {
    try {
      const s = read(),
        done = items.filter((x) => s.entries[x.id]?.done);
      return `<section class="skill-satellites"><h2>Research satellites · ${done.length}</h2><p>Completed skills launch research stations. <button onclick="go('skills')">Open Skills & Certifications</button></p><div class="skill-satellite-grid">${
        done
          .map((x) => {
            const i = items.indexOf(x),
              b = satellite(x, i);
            return `<details class="panel"><summary>${icon(i)}${esc(b.name)}</summary><h3>${esc(x.title)}</h3><p>${esc(b.bio)}</p><p>Completed ${esc(new Date(s.entries[x.id].completed).toLocaleDateString())}</p></details>`;
          })
          .join("") ||
        "<p>Your first completed checklist item will launch a satellite here.</p>"
      }</div></section>`;
    } catch {
      return "<p>Skills data needs recovery; export a backup before editing.</p>";
    }
  }
  function view() {
    try {
      const s = read(),
        done = items.filter((x) => s.entries[x.id]?.done).length;
      return `<section><p role="status">${esc(message)}</p><h1 id="main-heading" tabindex="-1">Skills & Certifications</h1><p>Your 12-week roadmap, separate from coursework practice. Priorities and time estimates are your supplied plan; extension items have no estimated hours. Completion is self-reported, not verification of a credential.</p><div class="panel"><h2>${done}/${items.length} milestones complete</h2><progress max="${items.length}" value="${done}" aria-label="Skills completed"></progress><p>Each completion launches one research satellite and qualifies today for your streak. Unchecking removes the satellite. Rechecking does not award another streak day or XP for the same item.</p><button onclick="go('orbitarium')">Visit research satellites</button></div><details class="panel"><summary>Your priority ranking</summary><ul><li>Python and scientific computing — 10/10</li><li>Aspen Plus and process simulation — 10/10</li><li>Excel and engineering data analysis — 9/10</li><li>AIChE SAChE process safety — 9/10</li><li>MATLAB, Simulink and process control — 9/10</li><li>Applied AI and machine learning — 9/10</li><li>Linear algebra and statistics — 9/10</li><li>GitHub and technical projects — 8/10</li><li>Quantum computing and Qiskit — 8/10</li><li>NVIDIA deep learning — 7/10</li><li>SOLIDWORKS — 5/10</li></ul></details>${phases
        .map(
          (phase, p) =>
            `<section><h2>${esc(phase)}</h2>${items
              .filter((x) => x.phase === p)
              .map((x) => {
                const a = s.entries[x.id] || {};
                return `<article class="panel skill-item"><label class="check"><input type="checkbox" ${a.done ? "checked" : ""} onchange="SkillStudio.toggle('${x.id}',this.checked)"><strong>${esc(x.title)}</strong></label><p>${x.hours ? x.hours + " estimated hours · " : ""}Priority ${x.priority}/10 ${a.done ? "· Completed " + esc(new Date(a.completed).toLocaleDateString()) : ""}</p>${a.done && !a.rewarded ? `<button onclick="SkillStudio.toggle('${x.id}',true)">Retry streak credit</button>` : ""}<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Open learning resource ↗</a>${(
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
      return items.filter((x) => s.entries[x.id]?.done);
    } catch {
      return [];
    }
  }
  function drawSatellites(ctx, t, fleet = completed()) {
    return fleet.map((item, i, all) => {
      const angle = (i * Math.PI * 2) / all.length + t * 0.4,
        x = 500 + Math.cos(angle) * 455,
        y = 310 + Math.sin(angle) * 270;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = ["#6ba8e0", "#b9a0f5", "#62c6a9", "#e0b363"][i % 4];
      ctx.fillRect(-19, -6, 12, 12);
      ctx.fillRect(7, -6, 12, 12);
      ctx.fillStyle = "#e3e9ef";
      ctx.fillRect(-5, -9, 10, 18);
      ctx.fillRect(-8, -1, 16, 2);
      ctx.font = "11px monospace";
      ctx.fillText("S" + (items.indexOf(item) + 1), -9, 24);
      ctx.restore();
      return { x, y, id: item.id };
    });
  }
  function openSatellite(id) {
    const item = items.find((x) => x.id === id);
    if (!item) return;
    const b = satellite(item, items.indexOf(item)),
      d = document.createElement("dialog"),
      previous = document.activeElement;
    d.className = "molecule-dialog";
    d.innerHTML = `<h2>${esc(b.name)}</h2>${icon(items.indexOf(item))}<h3>${esc(item.title)}</h3><p>${esc(b.bio)}</p><button>Close satellite</button>`;
    document.body.append(d);
    d.querySelector("button").onclick = () => d.close();
    d.onclose = () => {
      d.remove();
      previous?.focus();
    };
    d.showModal();
  }
  return {
    view,
    satellites,
    toggle,
    save,
    validate,
    items,
    completed,
    drawSatellites,
    openSatellite,
  };
})();
