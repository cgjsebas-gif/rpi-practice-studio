/* Local molecular drawing, depiction and grading. OpenChemLib is BSD-3-Clause. */
window.MoleculeStudio = (() => {
  const esc = (s) =>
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
  const MAX = 18000;
  function decode(raw) {
    try {
      if (typeof raw !== "string" || raw.length > MAX) return [];
      const data = JSON.parse(raw);
      if (
        data.version !== 1 ||
        !Array.isArray(data.structures) ||
        data.structures.length > 4
      )
        return [];
      return data.structures.map((s) => ({
        smiles: typeof s?.smiles === "string" ? s.smiles : "",
        molfile: typeof s?.molfile === "string" ? s.molfile : "",
      }));
    } catch {
      return [];
    }
  }
  function encode(structures) {
    const raw = JSON.stringify({ version: 1, structures });
    if (raw.length > MAX)
      throw Error(
        "This drawing is too large. Keep each answer to the requested molecule.",
      );
    return raw;
  }
  function validateDrawing(mol){
    // Reaction intermediates can carry one net charge. Balance a temporary
    // copy for validation only. Never store or compare the spectator ion.
    let charge=0;
    for(let i=0;i<mol.getAllAtoms();i++)charge+=mol.getAtomCharge(i);
    if(Math.abs(charge)!==1)return mol.validate();
    const spectator=charge>0?"[Cl-]":"[Na+]";
    const copy=mol.getCompactCopy();
    copy.addMolecule(OCL.Molecule.fromSmiles(spectator));
    copy.validate();
  }
  function parse(smiles) {
    if (!smiles?.trim() || smiles.length > 1500)
      throw Error("Draw a molecule first.");
    if (typeof OCL === "undefined")
      throw Error(
        "The molecule tools did not load. Reload this page to retry.",
      );
    let mol;
    try {
      mol = OCL.Molecule.fromSmiles(smiles, { makeHydrogenExplicit: true });
    } catch {
      throw Error(
        "Could not read this structure. Check SMILES syntax, ring numbers and atom valences.",
      );
    }
    if (!mol.getAllAtoms() || mol.getAllAtoms() > 100)
      throw Error("Use a molecule with 1–100 atoms.");
    try {
      validateDrawing(mol);
    } catch {
      throw Error(
        "An atom has too many bonds or inconsistent stereochemistry. Check bond orders, charges and wedges.",
      );
    }
    return mol;
  }
  function grade(p, raw) {
    try {
      const structures = decode(raw);
      if (
        structures.length !== p.products.length ||
        structures.some((s) => !s.smiles.trim())
      )
        return {
          status: "invalid",
          message: "Draw and save every requested product before checking.",
        };
      const clues=[];
      const matches = structures.map((s, i) => {
        const a = parse(s.smiles),
          b = parse(p.products[i].smiles);
        if (!p.products[i].stereo) {
          a.stripStereoInformation();
          b.stripStereoInformation();
        }
        const ok=a.getIDCode() === b.getIDCode();
        if(!ok){
          a.stripStereoInformation();b.stripStereoInformation();
          if(a.getIDCode()===b.getIDCode())clues[i]="connectivity matches. Check stereochemistry";
          else if(a.getAtoms()!==b.getAtoms())clues[i]="check atom balance before arranging the bonds";
        }
        return ok;
      });
      return {
        status: matches.every(Boolean) ? "correct" : "incorrect",
        message:
          matches
            .map(
              (ok, i) =>
                `${p.products[i].label}: ${ok ? "structure matches" : clues[i] || "recheck bonds, substituent positions" + (p.products[i].stereo ? " and stereochemistry" : "")}`,
            )
            .join(". ") +
          ". Structure checking does not grade your written explanation. The worked solution stays hidden.",
      };
    } catch {
      return {
        status: "invalid",
        message:
          "A structure could not be checked. Reopen the drawing and check atom valence, bond orders and SMILES syntax. If the editor is unavailable, reload the page.",
      };
    }
  }
  function stereoNotes(molecule) {
    try {
      const mol = molecule.getCompactCopy();
      mol.ensureHelperArrays(OCL.Molecule.cHelperCIP);
      const uncertain = [],
        problems = [],
        bonds = [];
      for (let i = 0; i < mol.getAllAtoms(); i++) {
        if (mol.getAtomParity(i) === OCL.Molecule.cAtomParityUnknown)
          uncertain.push(i + 1);
        if (mol.getStereoProblem(i)) problems.push(i + 1);
      }
      for (let i = 0; i < mol.getAllBonds(); i++)
        if (mol.getBondParity(i) === OCL.Molecule.cBondParityUnknown)
          bonds.push(
            `${mol.getBondAtom(0, i) + 1}–${mol.getBondAtom(1, i) + 1}`,
          );
      const notes = [];
      if (uncertain.length)
        notes.push(
          `3D arrangement not specified or unresolved at atom(s) ${uncertain.join(", ")}. If this question requires R/S, use a solid wedge toward you or a dashed wedge away from you, then recheck. A flat drawing does not declare a racemic mixture.`,
        );
      if (bonds.length)
        notes.push(
          `Bonds between atoms ${bonds.join(", ")} have unresolved stereochemistry. For a stereogenic double bond, put the substituents on the intended E/Z sides; avoid contradictory wedges.`,
        );
      if (problems.length)
        notes.push(
          `Purple/magenta at atom(s) ${problems.join(", ")} or adjacent bonds is a stereochemistry warning: missing, contradictory, or unsuitable wedge/dash information. It is not an answer grade. Enable atom numbers to locate the center, then check its substituents and bonds.`,
        );
      return (
        notes.join(" ") ||
        "No unresolved stereochemistry was detected in this drawing. This is not a correctness check for your answer."
      );
    } catch {
      return "Stereo check unavailable while this structure is incomplete. Check bonds and atom valences first.";
    }
  }
  function svg(smiles, label = "Molecular structure") {
    try {
      return `<div class="molecule-view" role="img" aria-label="${esc(label)}">${parse(
        smiles,
      )
        .toSVG(500, 220, undefined, {
          noImplicitAtomLabelColors: true,
          noColorOnESRAndCIP: true,
          studioHalogenLabels: true,
        })
        .replace(/rgb\(0,0,0\)/g, "currentColor")
        .replace(/#000000/g, "currentColor")}</div>`;
    } catch {
      return `<p class="small">Structure preview unavailable. ${esc(label)}</p>`;
    }
  }
  function section(p, d, locked = false) {
    if ((p.subject !== "Organic Chemistry I" && p.tool!=="chemistry") || p.kind === "mechanism")
      return "";
    const molecular = p.kind === "molecule",
      structures = decode(molecular ? d.answer : d.moleculeScratch);
    const slots = molecular
      ? p.products
      : [{ label: "Molecule scratch drawing" }];
    return `<section class="molecule-workbench" aria-label="Molecule workbench"><h2>${molecular ? "Draw your products" : "Molecule scratch workspace"}</h2><p class="small">${molecular ? "Save a drawing in every slot, then check your answer below." : "Optional drawing for your reasoning; the written answer below is still required."} Draw bonds and atoms, or enter SMILES. ${molecular ? "Only slots marked “stereochemistry checked” require wedges or E/Z." : ""}</p>${p.reactant ? `<figure>${svg(p.reactant, p.reactantLabel || "Starting material")}<figcaption>${esc(p.reactantLabel || "Starting material")}</figcaption></figure>` : ""}<div class="molecule-slots">${slots.map((slot, i) => `<article><h3>${esc(slot.label)}</h3><p class="small">${slot.stereo ? "Stereochemistry checked" : "Connectivity only · stereochemistry not graded"}</p>${structures[i]?.smiles ? svg(structures[i].smiles, `${slot.label}: your saved drawing`) : '<div class="molecule-empty">No drawing saved yet</div>'}<button type="button" ${locked ? "disabled" : ""} id="molecule-slot-${i}" onclick="openMolecule(${i})">${structures[i]?.smiles ? "Edit" : "Draw"} ${esc(slot.label)}</button></article>`).join("")}</div><p class="small muted">Drawings save locally when you choose “Save drawing”. 2D structure editor powered by OpenChemLib.</p></section>`;
  }
  function solutions(p) {
    return p.kind === "molecule"
      ? p.products
          .map(
            (x) =>
              `<h4>${esc(x.label)}</h4>${svg(x.smiles, x.label + " worked answer")}`,
          )
          .join("")
      : "";
  }
  const toolGroups = [
    [
      "Bonds & editing",
      [
        [
          5,
          "Bond",
          "Click an existing bond to cycle single, double and triple",
        ],
        [22, "Chain", "Drag to build a carbon chain"],
        [2, "Select / move", "Drag atoms or select a group"],
        [4, "Erase", "Click an atom or bond to erase"],
        [6, "Solid wedge", "Bond toward you"],
        [23, "Dashed wedge", "Bond away from you"],
      ],
    ],
    [
      "Atoms",
      [
        [11, "C", "Carbon"],
        [12, "N", "Nitrogen"],
        [13, "O", "Oxygen"],
        [30, "S", "Sulfur"],
        [29, "P", "Phosphorus"],
        [16, "H", "Explicit hydrogen"],
        [14, "F", "Fluorine"],
        [31, "Cl", "Chlorine"],
        [15, "Br", "Bromine"],
        [32, "I", "Iodine"],
      ],
    ],
    [
      "Rings & charges",
      [
        [7, "3-ring", "Three-membered ring"],
        [24, "4-ring", "Four-membered ring"],
        [8, "5-ring", "Five-membered ring"],
        [25, "6-ring", "Six-membered ring"],
        [9, "7-ring", "Seven-membered ring"],
        [26, "Benzene", "Aromatic six-membered ring"],
        [10, "Charge +", "Increase atom charge"],
        [27, "Charge −", "Decrease atom charge"],
      ],
    ],
  ];
  function toolbar() {
    return `<details class="molecule-tools" open><summary>Drawing tools <span id="molecule-active-tool">Bond</span></summary><div class="molecule-tool-panel">${toolGroups.map(([label, tools]) => `<fieldset><legend>${label}</legend><div class="molecule-tool-grid">${tools.map(([id, name, help]) => `<button type="button" data-molecule-tool="${id}" aria-pressed="${id === 5}" title="${help}">${name}</button>`).join("")}</div></fieldset>`).join("")}</div></details>`;
  }
  function open(p, d, slot, onSave) {
    if (document.querySelector("#molecule-dialog")) return;
    const field = p.kind === "molecule" ? "answer" : "moleculeScratch",
      rows = decode(d[field]);
    const title =
      p.kind === "molecule"
        ? p.products[slot].label
        : "Molecule scratch drawing";
    const previous = document.activeElement,
      dialog = document.createElement("dialog");
    dialog.id = "molecule-dialog";
    dialog.className = "molecule-dialog";
    dialog.setAttribute("aria-labelledby", "molecule-title");
    dialog.innerHTML = `<div class="molecule-dialog-head"><h2 id="molecule-title">${esc(title)}</h2><button type="button" id="molecule-cancel">Cancel</button></div><p id="molecule-instructions">Choose a tool, then click or drag on the canvas. Click an existing bond to cycle single → double → triple. Choose an element to place it or replace a carbon. Collapse Drawing tools for more room.</p><div class="molecule-drawing-layout">${toolbar()}<div class="molecule-canvas-area"><div class="molecule-view-controls" aria-label="Drawing view controls"><button type="button" id="molecule-zoom-out" aria-label="Zoom out">−</button><button type="button" id="molecule-zoom-in" aria-label="Zoom in">+</button><button type="button" id="molecule-fit">Fit drawing</button><button type="button" id="molecule-clean">Tidy bonds</button></div><p id="molecule-tool-help" class="small">Bond: click or drag to draw. The scale stays fixed while you work.</p><div id="molecule-editor" aria-label="Molecular drawing canvas" aria-describedby="molecule-instructions"></div></div></div><p class="small muted">Halogen H labels are hidden. Bond F, Cl, Br or I to your skeleton for a substituent; use Charge − for a halide ion. Explicit H atoms and charges are preserved.</p><label for="molecule-smiles">SMILES structure (keyboard alternative)</label><div class="molecule-smiles-row"><input id="molecule-smiles" autocomplete="off" spellcheck="false" placeholder="For example: CCO" value="${esc(rows[slot]?.smiles || "")}"><button type="button" id="molecule-load">Load SMILES</button></div><p class="small">Loading replaces the canvas in this dialog. Save commits the drawing; Cancel keeps the previous saved version.</p><details class="molecule-legend"><summary>What do chirality messages and bond colors mean?</summary><p><strong>Unknown chirality:</strong> the editor cannot assign all stereocenters from the current drawing. This often means a wedge/dash is missing or ambiguous. It does not mean the molecule is achiral, and it does not declare a racemic mixture. Connectivity-only questions can accept unspecified stereochemistry.</p><p><strong>Purple/magenta atom or bond:</strong> a local stereochemistry concern, such as missing, contradictory or inappropriate stereobonds. Check whether the center has four different substituents, then set the requested wedge/dash arrangement. Hover/selection highlights are editing cues, not grades.</p><p><strong>Solid wedge:</strong> toward you; <strong>dashed wedge:</strong> away from you; the narrow end identifies the stereocenter. <strong>R/S:</strong> a configuration label, not a reaction direction. <strong>E/Z:</strong> relative placement of high-priority groups on a stereogenic double bond.</p></details><label class="check"><input type="checkbox" id="molecule-numbers"> Show atom numbers for stereo checks</label><p id="molecule-stereo" class="molecule-stereo" role="status"></p><button type="button" id="molecule-arrows">Draw electron arrows from this structure</button><p class="small">This opens a separate connectivity sketch for electron flow. Saving arrows keeps the scratchpad; save the molecule separately to keep structure edits. Starting here replaces any previous arrow scratchpad only when you choose Save arrows.</p><p id="molecule-status" role="status" aria-live="polite"></p><div class="actions"><button type="button" id="molecule-undo">Undo</button><button type="button" id="molecule-redo" disabled>Redo</button><button type="button" id="molecule-save" class="primary">Save drawing</button><button type="button" id="molecule-clear">Clear canvas</button></div>`;
    document.body.append(dialog);
    dialog.showModal();
    const status = dialog.querySelector("#molecule-status"),
      input = dialog.querySelector("#molecule-smiles");
    let editor = null,
      dirtyText = false;
    let themeObserver;
    const close = () => {
      themeObserver?.disconnect();
      editor?.destroy();
      dialog.remove();
      if (previous?.isConnected) previous.focus();
      else document.getElementById(`molecule-slot-${slot}`)?.focus();
    };
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      close();
    });
    const expand=document.createElement("button");
    expand.type="button";expand.textContent="Full screen";
    expand.onclick=()=>{expand.textContent=dialog.classList.toggle("lab-wide")?"Restore":"Full screen";window.dispatchEvent(new Event("resize"))};
    dialog.querySelector(".molecule-dialog-head").append(expand);
    dialog.querySelector(".molecule-dialog-head").insertAdjacentHTML("afterend",`<details class="lab-context" ${p.previous?"open":""}><summary>Problem & saved structures</summary>${esc(p.prompt)}${(p.previous||[]).map(savedAnswer).join("")}${savedAnswer(d[field])}</details>`);
    dialog.querySelector("#molecule-cancel").onclick = close;
    try {
      if (typeof OCL === "undefined")
        throw Error(
          "Molecule editor unavailable. Reload the page and try again.",
        );
      editor = new OCL.CanvasEditor(dialog.querySelector("#molecule-editor"), {
        initialMode: "molecule",
        studioUI: true,
      });
      if (rows[slot]?.smiles) {
        let restored = parse(rows[slot].smiles);
        try {
          const positioned = OCL.Molecule.fromMolfile(rows[slot].molfile || "");
          validateDrawing(positioned);
          if (positioned.getIDCode() === restored.getIDCode())
            restored = positioned;
        } catch {
          /* Rebuild safe coordinates from SMILES when a backup molfile is damaged. */
        }
        editor.setMolecule(restored);
      }
      editor.setOnChangeListener(({ type }) => {
        if (type === "molecule" && !dirtyText) {
          try {
            input.value = editor
              .getMolecule()
              .getCompactCopy()
              .toIsomericSmiles();
            dirtyText = false;
            dialog.querySelector("#molecule-stereo").textContent = stereoNotes(
              editor.getMolecule(),
            );
            status.textContent = "Unsaved drawing changes.";
          } catch {
            status.textContent = "Check atom valence and bonds.";
          }
        }
      });
    } catch (e) {
      status.textContent = e.message;
    }
    const action = (id, fn) => {
      dialog.querySelector(id).onclick = () => {
        try {
          if (!editor)
            throw Error("Editor unavailable. Use SMILES below or reload.");
          fn();
        } catch (e) {
          status.textContent = e.message;
        }
      };
    };
    dialog.querySelectorAll("[data-molecule-tool]").forEach((button) => {
      button.onclick = () => {
        if (!editor) return;
        editor.studioTool(Number(button.dataset.moleculeTool));
        dialog
          .querySelectorAll("[data-molecule-tool]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        dialog.querySelector("#molecule-active-tool").textContent =
          button.textContent;
        dialog.querySelector("#molecule-tool-help").textContent =
          button.textContent + ": " + button.title + ".";
      };
    });
    const redo=dialog.querySelector("#molecule-redo");
    let beforeUndo;
    action("#molecule-undo", () => {
      beforeUndo=editor.getMolecule().getCompactCopy();
      editor.studioTool(17);redo.disabled=false;
    });
    action("#molecule-redo", () => {
      if(!beforeUndo)return;
      dirtyText=false;editor.setMolecule(beforeUndo);beforeUndo=null;redo.disabled=true;
    });
    dialog.addEventListener("pointerdown",e=>{
      if(!e.target.closest("#molecule-undo,#molecule-redo"))redo.disabled=true;
    },true);
    input.addEventListener("input",()=>redo.disabled=true);
    action("#molecule-clean", () => editor.studioTool(1));
    action("#molecule-fit", () => editor.studioFit());
    action("#molecule-zoom-in", () => editor.studioZoom(1.2));
    action("#molecule-zoom-out", () => editor.studioZoom(1 / 1.2));
    themeObserver = new MutationObserver(() => editor?.studioRefresh());
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    dialog.querySelector("#molecule-numbers").onchange = (e) =>
      editor?.studioNumbers(e.target.checked);
    dialog.querySelector("#molecule-stereo").textContent = editor
      ? stereoNotes(editor.getMolecule())
      : "";
    action("#molecule-arrows", () => {
      if (!window.MechanismStudio)
        throw Error("Arrow tools unavailable. Reload to retry.");
      const mol = dirtyText
        ? parse(input.value)
        : editor.getMolecule().getCompactCopy();
      MechanismStudio.open(p, d, onSave, MechanismStudio.fromMolecule(mol));
    });
    // Ignore delayed restore events while the keyboard alternative is being edited.
    dialog.querySelector("#molecule-editor").addEventListener("pointerdown",()=>{dirtyText=false},true);
    if(p.stepOnly){
      const scratch=dialog.querySelector("#molecule-arrows");
      scratch.hidden=true;
      scratch.nextElementSibling.hidden=true;
    }
    input.oninput = () => {
      dirtyText = true;
      status.textContent = "SMILES changes will be loaded when saved.";
    };
    const load = () => {
      const mol = parse(input.value);
      editor?.setMolecule(mol);
      dirtyText = false;
      status.textContent = "Structure loaded. Choose Save drawing to keep it.";
      return mol;
    };
    dialog.querySelector("#molecule-load").onclick = () => {
      try {
        load();
      } catch (e) {
        status.textContent = e.message;
      }
    };
    dialog.querySelector("#molecule-clear").onclick = () => {
      editor?.clearAll();
      input.value = "";
      dirtyText = true;
      status.textContent =
        "Canvas cleared. Cancel to keep the previous saved drawing.";
    };
    dialog.querySelector("#molecule-save").onclick = () => {
      try {
        const mol =
          dirtyText || !editor
            ? parse(input.value)
            : editor.getMolecule().getCompactCopy();
        const smiles = mol.toIsomericSmiles();
        parse(smiles);
        while (rows.length <= slot) rows.push({ smiles: "" });
        rows[slot] = { smiles, molfile: mol.toMolfile() };
        const value = encode(rows);
        onSave(field, value);
        close();
      } catch (e) {
        status.textContent =
          e.message || "This structure could not be saved. Check the drawing.";
      }
    };
    dialog.querySelector("#molecule-cancel").focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }
  function savedAnswer(raw) {
    return decode(raw)
      .map((s, i) =>
        s.smiles
          ? `<div>Structure ${i + 1}${svg(s.smiles, "Saved structure " + (i + 1))}</div>`
          : "",
      )
      .join("");
  }
  return {
    encode,
    decode,
    grade,
    section,
    solutions,
    open,
    svg,
    savedAnswer,
    stereoNotes,
  };
})();
