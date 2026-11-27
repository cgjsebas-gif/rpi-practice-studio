/* Original scaffolded electron-flow exercises. Each supplied frame is a starting
 * intermediate, not a product-prediction task. Full explanations stay gated. */
(() => {
  const graph = (atoms, bonds) => ({
    atoms: atoms.map(([id, label, x, y, lp = 0]) => ({ id, label, x, y, lp })),
    bonds: bonds.map(([id, a, b, order = 1]) => ({ id, a, b, order })),
  });
  const step = (title, instruction, atoms, bonds, arrows) => ({
    title,
    instruction,
    graph: graph(atoms, bonds),
    expected: arrows.map(([from, to, electrons = 2]) => ({
      from,
      to,
      electrons,
      bend: 1,
    })),
  });
  const entries = [
    [
      "proton",
      "acids",
      "Proton transfer: ethoxide and HBr",
      [
        step(
          "One concerted proton transfer",
          "Show ethoxide taking the proton and the H–Br bond breaking.",
          [
            ["o", "EtO⁻", 140, 200, 3],
            ["h", "H", 380, 200],
            ["br", "Br", 560, 200, 3],
          ],
          [["hb", "h", "br"]],
          [
            ["o", "h"],
            ["hb", "br"],
          ],
        ),
      ],
      "Start arrows at an electron pair: either a lone pair or a bond.",
      "The ethoxide oxygen donates a lone pair to H. The H–Br bonding pair goes to Br, giving ethanol and bromide. Both arrows belong to the same proton-transfer step.",
    ],
    [
      "sn2",
      "substitution",
      "SN2: attack and departure together",
      [
        step(
          "Hydroxide displaces bromide",
          "Show the concerted SN2 step for hydroxide and bromoethane. The drawing is a connectivity schematic; backside approach is part of your explanation.",
          [
            ["o", "HO⁻", 130, 200, 3],
            ["c", "CH₂", 380, 200],
            ["me", "CH₃", 380, 95],
            ["br", "Br", 610, 200, 3],
          ],
          [
            ["cc", "c", "me"],
            ["cb", "c", "br"],
          ],
          [
            ["o", "c"],
            ["cb", "br"],
          ],
        ),
      ],
      "The carbon cannot keep the leaving-group bond while accepting an extra bond.",
      "A hydroxide lone pair attacks the carbon bearing Br from the opposite side of the C–Br bond. Simultaneously, the C–Br pair goes to Br. The products are ethanol and bromide; there is no carbocation intermediate.",
    ],
    [
      "e2",
      "substitution",
      "E2: connect all three electron movements",
      [
        step(
          "Concerted elimination",
          "Draw all arrows for ethoxide-promoted E2 of bromoethane. The indicated beta H and Br represent an anti-periplanar conformer; the flat schematic does not encode a dihedral angle.",
          [
            ["o", "EtO⁻", 100, 95, 3],
            ["h", "H", 290, 95],
            ["b", "CH₂", 290, 240],
            ["a", "CH₂", 500, 240],
            ["br", "Br", 650, 95, 3],
          ],
          [
            ["bh", "b", "h"],
            ["cc", "b", "a"],
            ["cb", "a", "br"],
          ],
          [
            ["o", "h"],
            ["bh", "cc"],
            ["cb", "br"],
          ],
        ),
      ],
      "Track the base, the beta C–H pair, and the leaving-group bond in one step.",
      "The base lone pair goes to beta H; the beta C–H pair goes into the C–C bond to form its pi bond; the C–Br pair goes to Br. These occur together, giving ethene, ethanol and bromide. A bond destination means increasing that bond order.",
    ],
    [
      "sn1",
      "substitution",
      "SN1 solvolysis: three separate steps",
      [
        step(
          "Ionization",
          "Show only the slow ionization of tert-butyl bromide.",
          [
            ["c", "C", 350, 200],
            ["m1", "CH₃", 200, 200],
            ["m2", "CH₃", 350, 80],
            ["m3", "CH₃", 350, 310],
            ["br", "Br", 570, 200, 3],
          ],
          [
            ["b1", "c", "m1"],
            ["b2", "c", "m2"],
            ["b3", "c", "m3"],
            ["cb", "c", "br"],
          ],
          [["cb", "br"]],
        ),
        step(
          "Solvent capture",
          "The carbocation is supplied. Show the water lone pair attacking it.",
          [
            ["c", "(CH₃)₃C⁺", 330, 180],
            ["o", "H₂O", 580, 180, 2],
          ],
          [],
          [["o", "c"]],
        ),
        step(
          "Deprotonation",
          "The oxonium intermediate is supplied with one O–H bond explicit. Show water removing that proton.",
          [
            ["r", "(CH₃)₃C", 170, 210],
            ["o", "OH⁺", 350, 210, 1],
            ["h", "H", 510, 210],
            ["w", "H₂O", 650, 95, 2],
          ],
          [
            ["co", "r", "o"],
            ["oh", "o", "h"],
          ],
          [
            ["w", "h"],
            ["oh", "o"],
          ],
        ),
      ],
      "Separate ionization, capture and deprotonation; they are not one concerted step.",
      "First send the C–Br pair to Br. Next send a water lone pair to the tertiary carbocation. Finally another water molecule donates a pair to an oxonium H while the O–H bond pair returns to the alcohol oxygen. The product is tert-butanol; the acid is regenerated.",
    ],
    [
      "alkyne",
      "alkynes",
      "One equivalent of HCl: terminal alkyne arrows",
      [
        step(
          "Protonate propyne",
          "Track one pi pair and the H–Cl pair. Use the Markovnikov pathway: H adds to the terminal carbon; a vinyl cation forms at the internal carbon.",
          [
            ["me", "CH₃", 160, 190],
            ["ci", "C", 310, 190],
            ["ct", "CH", 470, 190],
            ["h", "H", 470, 70],
            ["cl", "Cl", 660, 70, 3],
          ],
          [
            ["mc", "me", "ci"],
            ["triple", "ci", "ct", 3],
            ["hcl", "h", "cl"],
          ],
          [
            ["triple", "h"],
            ["hcl", "cl"],
          ],
        ),
        step(
          "Trap the vinyl cation",
          "The vinyl cation is supplied. Show chloride capture at the positively charged carbon.",
          [
            ["me", "CH₃", 160, 210],
            ["ci", "C⁺", 340, 210],
            ["ct", "CH₂", 510, 210],
            ["cl", "Cl⁻", 340, 70, 4],
          ],
          [
            ["mc", "me", "ci"],
            ["double", "ci", "ct", 2],
          ],
          [["cl", "ci"]],
        ),
      ],
      "One pi pair is used for the new C–H bond; the other pi bond remains.",
      "The triple-bond pi pair attacks H, and H–Cl breaks with its pair going to Cl. Protonation at the terminal carbon gives the internal vinyl cation in the introductory Markovnikov model. Chloride donates a lone pair to that cation, forming 2-chloroprop-1-ene.",
    ],
    [
      "second-hcl",
      "alkynes",
      "Second HCl equivalent: why a geminal dichloride?",
      [
        step(
          "Protonate the vinyl chloride",
          "Start with 2-chloroprop-1-ene. Show proton transfer to the terminal CH₂ carbon and H–Cl cleavage.",
          [
            ["me", "CH₃", 130, 230],
            ["ci", "C", 310, 230],
            ["cl1", "Cl", 310, 90, 3],
            ["ct", "CH₂", 490, 230],
            ["h", "H", 490, 90],
            ["cl2", "Cl", 680, 90, 3],
          ],
          [
            ["mc", "me", "ci"],
            ["ic", "ci", "cl1"],
            ["pi", "ci", "ct", 2],
            ["hcl", "h", "cl2"],
          ],
          [
            ["pi", "h"],
            ["hcl", "cl2"],
          ],
        ),
        step(
          "Chloride capture",
          "The alpha-chloro carbocation is supplied. Show where the second chloride pair goes.",
          [
            ["me", "CH₃", 150, 230],
            ["ci", "C⁺", 340, 230],
            ["cl1", "Cl", 340, 90, 3],
            ["ct", "CH₃", 530, 230],
            ["cl2", "Cl⁻", 650, 90, 4],
          ],
          [
            ["mc", "me", "ci"],
            ["ic", "ci", "cl1"],
            ["cc", "ci", "ct"],
          ],
          [["cl2", "ci"]],
        ),
      ],
      "The second addition follows the substituted cation pathway, so both chlorines can finish on one carbon.",
      "The alkene pi pair attacks H and the H–Cl pair goes to Cl. H bonds to the terminal carbon, leaving the cation at the carbon already bearing chlorine. Chloride capture gives 2,2-dichloropropane, a geminal dihalide. These frames model the usual introductory ionic pathway.",
    ],
    [
      "hydration",
      "reactions",
      "Acid-catalyzed hydration: keep the octets",
      [
        step(
          "Alkene protonation",
          "Protonate ethene with the indicated hydronium O–H bond. Show both electron movements.",
          [
            ["c1", "CH₂", 230, 230],
            ["c2", "CH₂", 420, 230],
            ["h", "H", 420, 95],
            ["o", "OH₂⁺", 620, 95, 1],
          ],
          [
            ["pi", "c1", "c2", 2],
            ["oh", "o", "h"],
          ],
          [
            ["pi", "h"],
            ["oh", "o"],
          ],
        ),
        step(
          "Water capture",
          "Show water capture of the supplied ethyl cation.",
          [
            ["me", "CH₃", 180, 210],
            ["c", "CH₂⁺", 390, 210],
            ["o", "H₂O", 610, 100, 2],
          ],
          [["cc", "me", "c"]],
          [["o", "c"]],
        ),
        step(
          "Regenerate the acid",
          "Show water deprotonating the supplied protonated ethanol.",
          [
            ["r", "CH₃CH₂", 140, 220],
            ["o", "OH⁺", 340, 220, 1],
            ["h", "H", 510, 220],
            ["w", "H₂O", 640, 90, 2],
          ],
          [
            ["co", "r", "o"],
            ["oh", "o", "h"],
          ],
          [
            ["w", "h"],
            ["oh", "o"],
          ],
        ),
      ],
      "An oxygen that donates a lone pair gains a bond and positive formal charge until it loses a proton.",
      "The alkene pi pair goes to H and the hydronium O–H pair returns to O. Water then donates a lone pair to the ethyl cation. Another water molecule removes an oxonium proton while its O–H pair returns to the ethanol oxygen. Ethanol forms and hydronium is regenerated.",
    ],
    [
      "resonance",
      "resonance",
      "Allylic cation: resonance electron bookkeeping",
      [
        step(
          "Move the pi pair",
          "Draw the arrow that moves the pi bond next to the cation to the adjacent C–C bond. Atom positions do not change. This is resonance bookkeeping, not a reaction step.",
          [
            ["a", "CH₂", 200, 200],
            ["b", "CH", 400, 200],
            ["c", "CH₂⁺", 600, 200],
          ],
          [
            ["pi", "a", "b", 2],
            ["single", "b", "c"],
          ],
          [["pi", "single"]],
        ),
      ],
      "A resonance contributor changes electron placement, not atom connectivity.",
      "Move the C1=C2 pi pair into the C2–C3 bond. The positive charge shifts to C1 in the other resonance contributor. These contributors represent one delocalized species, not molecules rapidly reacting back and forth.",
    ],
    [
      "radical",
      "reactions",
      "Homolysis: two fishhook arrows",
      [
        step(
          "Photochemical bromine cleavage",
          "Under light, Br–Br breaks homolytically. Draw one single-electron arrow to each bromine.",
          [
            ["a", "Br", 270, 190, 3],
            ["b", "Br", 530, 190, 3],
          ],
          [["bb", "a", "b"]],
          [
            ["bb", "a", 1],
            ["bb", "b", 1],
          ],
        ),
      ],
      "Each atom receives one electron from the shared bond, so choose single-electron fishhooks.",
      "Use two fishhooks from the Br–Br bond, one toward each Br. Each bromine gets one bonding electron and becomes a neutral radical. A full-headed arrow to one atom would instead depict heterolysis, not the process requested.",
    ],
  ];
  for (const [id, hub, title, steps, hint, solution] of entries)
    bank.push({
      id: "v6-mech-" + id,
      subject: "Organic Chemistry I",
      hub,
      topic: title,
      subtopic: "Curved-arrow mechanisms",
      title,
      kind: "mechanism",
      type: "Electron-flow drawing",
      difficulty: "Integration",
      minutes: steps.length * 4 + 2,
      prompt:
        "Draw the electron-flow arrows for each supplied starting frame. " +
        steps[0].instruction +
        " Save your arrows, then check your answer. Explain bond and charge changes in your reasoning. Later frames are provided as scaffolding; product prediction is not graded here.",
      objective:
        "Track electron sources, destinations and electron counts in " +
        title.toLowerCase(),
      topicScope: hub + " / Electron flow",
      source:
        "Original scaffolded exercise based on existing course topics; OpenStax Organic Chemistry §§6.2 and 6.5.",
      sourceTag: "Mechanism Lab · original practice",
      sourceUrl:
        "https://openstax.org/books/organic-chemistry/pages/6-5-using-curved-arrows-in-polar-reaction-mechanisms",
      clarify:
        "Choose an atom for a lone pair/radical or a bond for bonding electrons, then choose the atom or bond receiving them. A full head means 2 electrons; a fishhook means 1. Supplied intermediate frames do not need to be redrawn.",
      hint,
      setup:
        "Work one elementary step at a time. Identify which bond forms, which bond breaks, and where the electron pair starts. Check octets and charge conservation.",
      calculate:
        "Audit every arrow tail and head. For proton transfer, do not forget the bond that releases H. For concerted elimination, connect all simultaneous electron movements.",
      solution,
      mechanismSteps: steps,
      answer: [],
      units: "",
      diagram: "",
      rubric: [
        "Explain the bonds changed and formal charges; arrows are checked automatically, prose is not.",
      ],
    });
})();
