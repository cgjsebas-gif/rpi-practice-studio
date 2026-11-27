const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const c = { console };
c.window = c;
vm.createContext(c);
for (const f of [
  "questions.js",
  "mechanism-questions.js",
  "content.js",
  "scope.js",
  "openchemlib.js",
  "mechanisms.js",
  "molecules.js",
  "engine.js",
])
  vm.runInContext(fs.readFileSync(__dirname + "/" + f, "utf8"), c);
const M = c.MechanismStudio,
  E = vm.runInContext("StudyEngine", c),
  bank = vm.runInContext("bank", c),
  qs = bank.filter((p) => p.kind === "mechanism");
assert.equal(qs.length, 9);
for (const p of qs) {
  const data = {
      version: 1,
      steps: p.mechanismSteps.map((s) => ({ arrows: s.expected })),
    },
    raw = M.encode(data);
  for (const step of p.mechanismSteps) {
    assert(M.validGraph(step.graph));
    const ids = new Set(M.anchors(step.graph).map((a) => a.id));
    for (const a of step.expected) {
      assert(ids.has(a.from));
      assert(ids.has(a.to));
    }
  }
  assert.equal(E.grade(p, raw).status, "correct", p.id);
  const bad = JSON.parse(raw);
  [bad.steps[0].arrows[0].from, bad.steps[0].arrows[0].to] = [
    bad.steps[0].arrows[0].to,
    bad.steps[0].arrows[0].from,
  ];
  assert.equal(M.grade(p, JSON.stringify(bad)).status, "incorrect");
  bad.steps[0].arrows = [];
  assert.equal(M.grade(p, JSON.stringify(bad)).status, "invalid");
  assert(
    !M.section(p, {}, false).includes('electron-arrow" marker-end'),
    "No expected arrows shown before answering",
  );
}
const p = qs[0],
  raw = M.encode({
    version: 1,
    steps: [{ arrows: p.mechanismSteps[0].expected }],
  });
const bad = JSON.parse(raw);
bad.steps[0].arrows[0].electrons = 1;
assert.equal(M.grade(p, JSON.stringify(bad)).status, "incorrect");
assert.equal(M.decode("{broken"), null);
assert.equal(
  M.decode(
    JSON.stringify({
      version: 1,
      steps: [{ arrows: [{ from: "<bad>", to: "h", electrons: 2, bend: 1 }] }],
    }),
  ),
  null,
);
const state = E.sanitize(
  {
    attempts: [],
    saved: [],
    crucial: [],
    drafts: { [p.id]: { answer: raw, mechanismScratch: raw } },
  },
  bank.map((p) => p.id),
  ["acids"],
);
assert.equal(state.drafts[p.id].mechanismScratch, raw);
assert.equal(state.drafts[p.id].answer, raw);
const graph = M.fromMolecule(c.OCL.Molecule.fromSmiles("CCBr.[OH-]"));
assert(M.validGraph(graph));
assert.equal(graph.atoms.length, 4);
const stereo = c.MoleculeStudio.stereoNotes(
  c.OCL.Molecule.fromSmiles("CC(Cl)Br"),
);
assert(stereo.includes("not specified") || stereo.includes("unresolved"));
console.log(
  "PASS 9 mechanism problems, endpoints, direction, electron counts, no solution leak, malformed data, scratch persistence and stereo guidance",
);
const protonGraph = M.fromMolecule(
  c.OCL.Molecule.fromSmiles("[H]O", { makeHydrogenExplicit: true }),
);
assert(
  protonGraph.atoms.some((a) => a.label === "H"),
  "Transferred H is a selectable atom",
);
assert(protonGraph.bonds.length > 0);
assert(
  M.fromMolecule(c.OCL.Molecule.fromSmiles("[CH3]")).atoms.some((a) =>
    a.label.includes("•"),
  ),
  "Radical dot preserved",
);
assert(
  M.fromMolecule(c.OCL.Molecule.fromSmiles("[2H]O")).atoms.some(
    (a) => a.label === "2H",
  ),
  "Isotope retained",
);
const extra = JSON.parse(raw);
extra.steps[0].arrows.push({ ...extra.steps[0].arrows[0] });
assert.equal(M.grade(p, JSON.stringify(extra)).status, "incorrect");
const reversedOrder = JSON.parse(raw);
reversedOrder.steps[0].arrows.reverse();
assert.equal(M.grade(p, JSON.stringify(reversedOrder)).status, "correct");
console.log(
  "PASS explicit H, radicals, isotope labels, duplicate rejection and order-independent arrows",
);
