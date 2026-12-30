/* Local, semantic electron-flow drawing. Arrow paths are visual; grading compares
 * directed electron sources/destinations, not artistic curvature. */
window.MechanismStudio = (() => {
  const MAX = 18000,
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
  const idOK = (s) => typeof s === "string" && /^[a-zA-Z][\w-]{0,30}$/.test(s);
  function validGraph(g) {
    if (
      !g ||
      !Array.isArray(g.atoms) ||
      !Array.isArray(g.bonds) ||
      !g.atoms.length ||
      g.atoms.length > 100 ||
      g.bonds.length > 120
    )
      return false;
    const ids = new Set();
    for (const a of g.atoms) {
      if (
        !idOK(a.id) ||
        ids.has(a.id) ||
        typeof a.label !== "string" ||
        a.label.length > 40 ||
        ![a.x, a.y].every((v) => Number.isFinite(v) && v >= 0 && v <= 800)
      )
        return false;
      ids.add(a.id);
    }
    const atoms = new Set(ids);
    for (const b of g.bonds) {
      if (
        !idOK(b.id) ||
        ids.has(b.id) ||
        !atoms.has(b.a) ||
        !atoms.has(b.b) ||
        b.a === b.b ||
        ![1, 2, 3].includes(b.order)
      )
        return false;
      ids.add(b.id);
    }
    return true;
  }
  function decode(raw) {
    try {
      if (typeof raw !== "string" || raw.length > MAX) return null;
      const data = JSON.parse(raw);
      if (
        data.version !== 1 ||
        !Array.isArray(data.steps) ||
        !data.steps.length ||
        data.steps.length > 6
      )
        return null;
      for (const s of data.steps) {
        if (!s || !Array.isArray(s.arrows) || s.arrows.length > 16) return null;
        if (s.graph !== undefined && !validGraph(s.graph)) return null;
        for (const a of s.arrows)
          if (
            !idOK(a.from) ||
            !idOK(a.to) ||
            a.from === a.to ||
            ![1, 2].includes(a.electrons) ||
            ![1, -1].includes(a.bend)
          )
            return null;
      }
      return data;
    } catch {
      return null;
    }
  }
  function encode(data) {
    const raw = JSON.stringify(data);
    if (!decode(raw))
      throw Error(
        "This mechanism is too large or invalid. Use up to 6 steps and 16 arrows per step.",
      );
    return raw;
  }
  const key = (a) => `${a.from}>${a.to}:${a.electrons}`;
  function anchors(g) {
    const points = g.atoms.map((a) => ({
      ...a,
      name: `Atom ${a.id}: ${a.label}`,
    }));
    return [
      ...points,
      ...g.bonds.map((b) => {
        const a = g.atoms.find((a) => a.id === b.a),
          z = g.atoms.find((a) => a.id === b.b);
        return {
          id: b.id,
          x: (a.x + z.x) / 2,
          y: (a.y + z.y) / 2,
          name: `Bond ${b.id}: ${a.label} (${a.id})–${z.label} (${z.id})`,
        };
      }),
    ];
  }
  function grade(p, raw) {
    const data = decode(raw),
      steps = p.mechanismSteps;
    if (!data || data.steps.length !== steps.length)
      return {
        status: "invalid",
        message:
          "Draw and save arrows for every supplied step before checking.",
      };
    const results = [];
    for (let i = 0; i < steps.length; i++) {
      const arrows = data.steps[i].arrows,
        valid = new Set(anchors(steps[i].graph).map((a) => a.id));
      if (
        !arrows.length ||
        arrows.some((a) => !valid.has(a.from) || !valid.has(a.to))
      )
        return {
          status: "invalid",
          message: `Step ${i + 1}: draw and save valid arrows before checking.`,
        };
      const actual = arrows.map(key).sort(),
        expected = steps[i].expected.map(key).sort();
      results.push(JSON.stringify(actual) === JSON.stringify(expected));
    }
    return {
      status: results.every(Boolean) ? "correct" : "incorrect",
      message:
        results
          .map(
            (ok, i) =>
              `Step ${i + 1}: ${ok ? "electron flow matches" : "recheck arrow direction, missing/extra arrows and 1e⁻ versus 2e⁻ heads"}`,
          )
          .join(". ") +
        ". Written reasoning and 3D approach geometry are not automatically graded. Solutions stay hidden until requested.",
    };
  }
  function arrowPath(a, g) {
    const pts = anchors(g),
      f = pts.find((p) => p.id === a.from),
      t = pts.find((p) => p.id === a.to);
    if (!f || !t) return "";
    const dx = t.x - f.x,
      dy = t.y - f.y,
      len = Math.hypot(dx, dy) || 1,
      b = a.bend * Math.min(90, Math.max(40, len * 0.28));
    const cx = (f.x + t.x) / 2 - (dy / len) * b,
      cy = (f.y + t.y) / 2 + (dx / len) * b;
    const off = (p, c, d) => {
      const l = Math.hypot(c.x - p.x, c.y - p.y) || 1;
      return { x: p.x + ((c.x - p.x) / l) * d, y: p.y + ((c.y - p.y) / l) * d };
    };
    const start = off(
        f,
        { x: cx, y: cy },
        g.atoms.some((x) => x.id === f.id) ? 21 : 4,
      ),
      end = off(
        t,
        { x: cx, y: cy },
        g.atoms.some((x) => x.id === t.id) ? 25 : 4,
      );
    return `M ${start.x} ${start.y} Q ${cx} ${cy} ${end.x} ${end.y}`;
  }
  let serial = 0;
  function drawing(g, arrows = [], interactive = false, selected = "") {
    const uid = "flow-" + ++serial;
    if (!validGraph(g)) return "<p>Structure unavailable.</p>";
    return `<svg class="mechanism-canvas" viewBox="0 0 800 360" role="img" aria-label="Molecule with ${arrows.length} electron-flow arrows"><defs><marker id="${uid}-2" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0 L 9 5 L 0 10 Z" fill="var(--arrow-ink)"/></marker><marker id="${uid}-1" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M 1 1 L 10 6" fill="none" stroke="var(--arrow-ink)" stroke-width="2"/></marker></defs>${g.bonds
      .map((b) => {
        const a = g.atoms.find((x) => x.id === b.a),
          z = g.atoms.find((x) => x.id === b.b),
          dx = z.x - a.x,
          dy = z.y - a.y,
          l = Math.hypot(dx, dy) || 1;
        return Array.from({ length: b.order }, (_, i) => {
          const o = (i - (b.order - 1) / 2) * 7;
          return `<line x1="${a.x + (dx / l) * 25 - (dy / l) * o}" y1="${a.y + (dy / l) * 25 + (dx / l) * o}" x2="${z.x - (dx / l) * 25 - (dy / l) * o}" y2="${z.y - (dy / l) * 25 + (dx / l) * o}" stroke="currentColor" stroke-width="2"/>`;
        }).join("");
      })
      .join(
        "",
      )}${g.atoms.map((a) => `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" fill="currentColor" font-size="21">${esc(a.label)}</text><text x="${a.x}" y="${a.y + 28}" text-anchor="middle" class="anchor-id" font-size="11">${esc(a.id)}</text>${a.lp ? `<text x="${a.x}" y="${a.y - 20}" text-anchor="middle" fill="currentColor" font-size="17">··</text>` : ""}`).join("")}${arrows.map((a, i) => `<path d="${arrowPath(a, g)}" class="electron-arrow" marker-end="url(#${uid}-${a.electrons})"><title>Arrow ${i + 1}: ${esc(a.from)} to ${esc(a.to)}, ${a.electrons} electrons</title></path>`).join("")}${
      interactive
        ? anchors(g)
            .map(
              (a) =>
                `<circle cx="${a.x}" cy="${a.y}" r="22" class="mechanism-anchor ${selected === a.id ? "selected" : ""}" data-anchor="${esc(a.id)}"><title>${esc(a.name)}</title></circle>`,
            )
            .join("")
        : ""
    }</svg>`;
  }
  function section(p, d, locked) {
    if ((p.subject !== "Organic Chemistry I" && p.tool!=="chemistry")) return "";
    if (p.kind !== "mechanism")
      return `<section class="mechanism-entry"><h3>Electron-flow scratchpad</h3><p>Draw curved arrows over your own structures, with separate steps for intermediates. Scratch arrows are saved locally, not graded.</p><button type="button" ${locked ? "disabled" : ""} onclick="openMechanism()">${d.mechanismScratch ? "Reopen" : "Open"} electron-arrow scratchpad</button></section>`;
    const data = decode(d.answer);
    return `<section class="mechanism-entry"><h2>Draw the electron flow</h2><p>Click an electron source, then its destination. Use the labeled menus for the same actions with a keyboard. Each supplied frame is one elementary step.</p>${p.mechanismSteps.map((s, i) => `<details ${i === 0 ? "open" : ""}><summary>Step ${i + 1}: ${esc(s.title)} · ${data?.steps[i]?.arrows.length || 0} saved arrows</summary>${drawing(s.graph, data?.steps[i]?.arrows || [])}</details>`).join("")}<button class="primary" type="button" ${locked ? "disabled" : ""} onclick="openMechanism()">${data ? "Edit" : "Draw"} mechanism arrows</button></section>`;
  }
  function solutions(p) {
    return p.kind === "mechanism"
      ? p.mechanismSteps
          .map(
            (s, i) =>
              `<h4>Step ${i + 1}: ${esc(s.title)}</h4>${drawing(s.graph, s.expected)}<p>${s.expected.map((a) => `${esc(a.from)} → ${esc(a.to)} (${a.electrons}e⁻)`).join("; ")}</p>`,
          )
          .join("")
      : "";
  }
  function savedAnswer(p, raw) {
    const data = decode(raw);
    return data
      ? p.mechanismSteps
          .map(
            (s, i) =>
              `<h4>Step ${i + 1}</h4>${drawing(s.graph, data.steps[i]?.arrows || [])}`,
          )
          .join("")
      : "No readable arrow drawing";
  }
  function fromMolecule(mol) {
    const m = mol.getCompactCopy();
    m.ensureHelperArrays(OCL.Molecule.cHelperNeighbours);
    if (!m.getAllAtoms() || m.getAllAtoms() > 50)
      throw Error("Use a structure with 1–50 atoms for the arrow scratchpad.");
    const xs = [],
      ys = [];
    for (let i = 0; i < m.getAllAtoms(); i++) {
      xs.push(m.getAtomX(i));
      ys.push(m.getAtomY(i));
    }
    const minx = Math.min(...xs),
      miny = Math.min(...ys),
      w = Math.max(...xs) - minx,
      h = Math.max(...ys) - miny;
    const scale = Math.min(
      620 / Math.max(w, 1),
      210 / Math.max(h, 1),
      70 / Math.max(m.getAverageBondLength(), 1),
    );
    const atoms = xs.map((x, i) => {
      let label = m.getAtomLabel(i),
        hyd = m.getImplicitHydrogens(i),
        charge = m.getAtomCharge(i);
      if (hyd && !["F", "Cl", "Br", "I", "H"].includes(label))
        label += "H" + (hyd > 1 ? hyd : "");
      const mass = m.getAtomMass(i),
        radical = m.getAtomRadical(i);
      if (mass) label = String(mass) + label;
      if (radical === OCL.Molecule.cAtomRadicalStateD) label += "•";
      else if (radical === OCL.Molecule.cAtomRadicalStateT) label += "••";
      else if (radical === OCL.Molecule.cAtomRadicalStateS)
        label += " (singlet)";
      if (charge)
        label +=
          (Math.abs(charge) > 1 ? Math.abs(charge) : "") +
          (charge > 0 ? "+" : "−");
      return {
        id: "a" + i,
        label,
        x: 400 + (x - minx - w / 2) * scale,
        y: 180 + (ys[i] - miny - h / 2) * scale,
      };
    });
    const bonds = Array.from({ length: m.getAllBonds() }, (_, i) => ({
      id: "b" + i,
      a: "a" + m.getBondAtom(0, i),
      b: "a" + m.getBondAtom(1, i),
      order: Math.min(3, Math.max(1, m.getBondOrder(i))),
    }));
    return { atoms, bonds };
  }
  function open(p, d, onSave, initialGraph) {
    if (document.getElementById("mechanism-dialog")) return;
    const graded = p.kind === "mechanism" && !initialGraph,
      field = graded ? "answer" : "mechanismScratch";
    let data = decode(d[field]);
    if (initialGraph)
      data = { version: 1, steps: [{ graph: initialGraph, arrows: [] }] };
    if (
      !data ||
      (graded && data.steps.length !== p.mechanismSteps.length) ||
      (!graded && data.steps.some((s) => !s.graph))
    )
      data = {
        version: 1,
        steps: graded
          ? p.mechanismSteps.map(() => ({ arrows: [] }))
          : [
              {
                graph: fromMolecule(OCL.Molecule.fromSmiles("CCO")),
                arrows: [],
              },
            ],
      };
    data = JSON.parse(JSON.stringify(data));
    let index = 0,
      source = "",
      electrons = 2,
      zoom = 1;
    const previous = document.activeElement,
      dialog = document.createElement("dialog");
    dialog.id = "mechanism-dialog";
    const redo=new WeakMap();
    dialog.className = "molecule-dialog mechanism-dialog";
    dialog.setAttribute(
      "aria-label",
      graded ? "Mechanism arrow drawing" : "Electron-flow scratchpad",
    );
    document.body.append(dialog);
    dialog.showModal();
    function close() {
      dialog.remove();
      if (previous?.isConnected) previous.focus();
      else document.querySelector('[onclick="openMechanism()"]')?.focus();
    }
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      close();
    });
    function render() {
      const row = data.steps[index],
        step = graded
          ? p.mechanismSteps[index]
          : {
              title: "Scratch step " + (index + 1),
              instruction:
                "Draw electron arrows over this connectivity schematic. Wedges and 3D geometry are not represented here.",
              graph: row.graph,
            },
        pts = anchors(step.graph);
      dialog.innerHTML = `<div class="molecule-dialog-head"><h2>${graded ? "Mechanism arrows" : "Electron-flow scratchpad"}</h2><button type="button" data-action="cancel">Cancel</button></div><p>Arrows show electrons moving, not atoms. Full head = an electron pair (2e⁻); fishhook = one electron (1e⁻). An atom source represents its lone pair or radical; a bond source represents bonding electrons.</p><label for="flow-step">Step</label><select id="flow-step">${data.steps.map((_, i) => `<option value="${i}" ${i === index ? "selected" : ""}>${i + 1}. ${esc(graded ? p.mechanismSteps[i].title : "Scratch step " + (i + 1))}</option>`).join("")}</select><h3>${esc(step.title)}</h3><p>${esc(step.instruction)}</p><div class="flow-tools"><label>Arrow type <select id="flow-electrons"><option value="2" ${electrons === 2 ? "selected" : ""}>Pair · full head · 2e⁻</option><option value="1" ${electrons === 1 ? "selected" : ""}>Fishhook · 1e⁻</option></select></label><button type="button" data-action="undo" ${row.arrows.length ? "" : "disabled"}>Undo last arrow</button><button type="button" data-action="redo" ${redo.has(row)?"":"disabled"}>Redo</button><button type="button" data-action="reset-source">Cancel selection</button></div><p id="flow-status" role="status">${source ? "Source selected: " + esc(source) + ". Choose the destination." : "Choose an electron source on an atom/bond, then its destination."}</p><button type="button" data-action="zoom">Diagram size: ${Math.round(zoom * 100)}%</button><div id="flow-drawing" style="--flow-zoom:${zoom}">${drawing(step.graph, row.arrows, true, source)}</div><div class="flow-selects"><label>Electron source<select id="flow-from"><option value="">Choose source…</option>${pts.map((a) => `<option value="${esc(a.id)}" ${source === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label><label>Electron destination<select id="flow-to"><option value="">Choose destination…</option>${pts.map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("")}</select></label><button type="button" data-action="add">Add arrow</button></div><ol class="flow-arrow-list">${row.arrows.map((a, i) => `<li>${esc(a.from)} → ${esc(a.to)} · ${a.electrons}e⁻ <button type="button" data-flip="${i}" aria-label="Bend arrow ${i + 1} the other way">Flip curve</button> <button type="button" data-delete="${i}" aria-label="Delete arrow ${i + 1}">Delete</button></li>`).join("")}</ol>${!graded ? '<details><summary>Change structure or add a step</summary><p>Loading SMILES replaces this step and clears its arrows. The scratch view shows connectivity; check stereochemistry in the molecule editor.</p><label>Step structure (SMILES)<input id="flow-smiles" placeholder="Example: CCBr.[OH-]" autocomplete="off" spellcheck="false"></label><button type="button" data-action="load">Load this step</button><button type="button" data-action="step" ' + (data.steps.length >= 6 ? "disabled" : "") + ">Add next step</button></details>" : ""}<p class="small">${graded ? "Arrow endpoints, direction and electron counts are checked after saving and submitting. Curvature, prose and 3D geometry are not graded." : "Scratch arrows are not chemically graded. Displayed dots represent an available lone pair, not a complete Lewis-dot count. Use explicit H in SMILES when a transfer requires selecting that hydrogen."}</p><div class="actions"><button type="button" class="primary" data-action="save">Save arrows</button></div>`;
      const head=dialog.querySelector(".molecule-dialog-head");
      const expand=document.createElement("button");
      expand.type="button";expand.textContent=dialog.classList.contains("lab-wide")?"Restore":"Full screen";
      expand.onclick=()=>{expand.textContent=dialog.classList.toggle("lab-wide")?"Restore":"Full screen"};
      head.append(expand);
      if(p.previous){
        const info=document.createElement("details");
        info.open=true;info.className="lab-context";
        const summary=document.createElement("summary");summary.textContent="Problem & prior intermediates";
        info.append(summary,p.prompt);
        for(const raw of p.previous)info.insertAdjacentHTML("beforeend",MoleculeStudio.savedAnswer(raw));
        head.after(info);
      }
      const status = (msg) =>
        (dialog.querySelector("#flow-status").textContent = msg);
      const add = (from, to) => {
        if (!from || !to || from === to) {
          status("Choose different source and destination sites.");
          return;
        }
        if (row.arrows.length >= 16) {
          status("Use at most 16 arrows in one step.");
          return;
        }
        const a = { from, to, electrons, bend: 1 };
        if (row.arrows.some((x) => key(x) === key(a))) {
          status("That arrow is already present.");
          return;
        }
        redo.delete(row);row.arrows.push(a);
        source = "";
        render();
        dialog.querySelector("#flow-from").focus({ preventScroll: true });
      };
      dialog.querySelector("#flow-step").onchange = (e) => {
        index = Number(e.target.value);
        source = "";
        render();
      };
      dialog.querySelector("#flow-electrons").onchange = (e) => {
        electrons = Number(e.target.value);
      };
      dialog.querySelectorAll("[data-anchor]").forEach(
        (el) =>
          (el.onclick = () => {
            if (source) add(source, el.dataset.anchor);
            else {
              source = el.dataset.anchor;
              render();
            }
          }),
      );
      dialog.querySelectorAll("[data-delete]").forEach(
        (el) =>
          (el.onclick = () => {
            row.arrows.splice(Number(el.dataset.delete), 1);
            render();
          }),
      );
      dialog.querySelectorAll("[data-flip]").forEach(
        (el) =>
          (el.onclick = () => {
            row.arrows[Number(el.dataset.flip)].bend *= -1;
            render();
          }),
      );
      dialog.querySelectorAll("[data-action]").forEach(
        (el) =>
          (el.onclick = () => {
            try {
              switch (el.dataset.action) {
                case "zoom":
                  zoom = zoom === 1 ? 1.5 : zoom === 1.5 ? 2 : 1;
                  render();
                  break;
                case "cancel":
                  close();
                  break;
                case "reset-source":
                  source = "";
                  render();
                  break;
                case "undo":
                  if(row.arrows.length)redo.set(row,row.arrows.pop());
                  source="";render();break;
                case "redo":
                  if(redo.has(row)){row.arrows.push(redo.get(row));redo.delete(row)}
                  source = "";
                  render();
                  break;
                case "add":
                  add(
                    dialog.querySelector("#flow-from").value,
                    dialog.querySelector("#flow-to").value,
                  );
                  break;
                case "load": {
                  const mol = OCL.Molecule.fromSmiles(
                    dialog.querySelector("#flow-smiles").value,
                    { makeHydrogenExplicit: true },
                  );
                  mol.validate();
                  redo.delete(row);
                  row.graph = fromMolecule(mol);
                  row.arrows = [];
                  source = "";
                  render();
                  break;
                }
                case "step":
                  if (data.steps.length < 6) {
                    data.steps.push({
                      graph: JSON.parse(JSON.stringify(row.graph)),
                      arrows: [],
                    });
                    index = data.steps.length - 1;
                    source = "";
                    render();
                  }
                  break;
                case "save": {
                  const raw = encode(data);
                  onSave(field, raw);
                  close();
                  break;
                }
              }
            } catch (e) {
              status(
                e.message ||
                  "Unable to read that structure. Check your SMILES.",
              );
            }
          }),
      );
    }
    render();
    dialog
      .querySelector('[data-action="cancel"]')
      .focus({ preventScroll: true });
  }
  return {
    decode,
    encode,
    validGraph,
    anchors,
    grade,
    drawing,
    section,
    solutions,
    savedAnswer,
    fromMolecule,
    open,
  };
})();
