StudioCourses.register({
  "name": "Organic Chemistry II",
  "slug": "organic-chemistry-2",
  "icon": "⚗",
  "code": "CHEM 2260",
  "tool": "chemistry",
  "units": [
    {
      "key": "diels",
      "title": "Conjugated dienes and Diels–Alder",
      "requires": [],
      "goal": "Predict relative stereochemistry and the kinetic cycloadduct.",
      "note": "A concerted cycloaddition forms two σ bonds and one π bond. The diene must access an s-cis conformation. Both components react suprafacially.",
      "formula": "4π + 2π → six-membered ring with one residual C=C",
      "term": "Endo: the electron-withdrawing substituent points under the developing diene bridge toward the longer unsaturated path.",
      "condition": "Use the usual kinetic preference for a compact cyclic diene with an electron-poor dienophile.",
      "use": "Plan several stereocenters in one ring-forming step.",
      "items": [
        {
          "key": "01",
          "title": "Bridge orientation versus relative configuration",
          "prompt": "Fresh cyclopentadiene reacts with maleic anhydride under kinetic control. After cycloaddition, hydrolyze only the anhydride. Which relative orientation of the two carboxyl groups is expected in the major product?",
          "options": [
            "Trans, one endo and one exo",
            "Cis, both exo",
            "Cis, both endo",
            "Trans, both exo"
          ],
          "correct": "C",
          "hint": "Track the dienophile face separately from the direction in which it approaches.",
          "setup": "Mark the cis substituents on the dienophile. Draw both faces of approach before opening the anhydride.",
          "check": "Hydrolysis cleaves acyl–oxygen bonds. Follow the stereocenters on the carbon skeleton.",
          "steps": [
            "The maleic anhydride linkage holds its two carbonyl substituents cis. Suprafacial addition preserves this relationship.",
            "Endo approach is kinetically favored here. The anhydride lies under the diene during approach.",
            "Hydrolysis leaves both ring stereocenters intact, yielding the cis endo diacid."
          ],
          "trap": "Endo and exo describe bridge orientation, while cis and trans describe the relationship between substituents.",
          "scheme": {
            "start": "Cyclopentadiene + maleic anhydride",
            "above": "1. Cycloaddition",
            "below": "2. Water",
            "smiles": "C1=CC=CC1.O=C1OC(=O)C=C1"
          }
        }
      ]
    },
    {
      "key": "aromatic",
      "title": "Aromaticity and orbital participation",
      "requires": [],
      "goal": "Count only electrons occupying a continuous cyclic set of p orbitals.",
      "note": "Check cyclic conjugation and planarity first. A lone pair in a p orbital can contribute two electrons. A lone pair in an in-plane hybrid orbital cannot.",
      "formula": "4n + 2 π electrons → aromatic • 4n → antiaromatic for a planar conjugated loop",
      "term": "Pyrrolic nitrogen: a nitrogen whose lone pair occupies the p orbital of the ring.",
      "condition": "A saturated center interrupting conjugation makes this classification nonaromatic.",
      "use": "Predict the effect of protonation on ring stability.",
      "items": [
        {
          "key": "01",
          "title": "Where did the lone pair go?",
          "prompt": "Compare pyrrole, the hypothetical N-protonated pyrrole ion with two N–H bonds, and a constrained planar fully conjugated cyclopentadienyl cation, in that order.",
          "options": [
            "Aromatic, nonaromatic, antiaromatic",
            "Aromatic, antiaromatic, antiaromatic",
            "Nonaromatic, aromatic, aromatic",
            "Aromatic, nonaromatic, aromatic"
          ],
          "correct": "A",
          "hint": "Check whether every atom still has a p orbital after nitrogen accepts a proton.",
          "setup": "Count the π electrons in each continuous ring only after checking the bonding of nitrogen.",
          "check": "Distinguish a vacant p orbital from a tetrahedral center with no available p orbital.",
          "steps": [
            "Pyrrole has four electrons from C=C bonds plus two from the nitrogen lone pair, giving six.",
            "N-protonation makes nitrogen four-coordinate. The interrupted ring is nonaromatic.",
            "The planar cation retains an empty p orbital and four π electrons, making it antiaromatic."
          ],
          "trap": "A four-electron count alone cannot establish antiaromaticity when conjugation is broken."
        }
      ]
    },
    {
      "key": "eas",
      "title": "Electrophilic aromatic substitution",
      "requires": [
        "aromatic"
      ],
      "goal": "Reconcile directing effects of activating and deactivating substituents.",
      "note": "Predict where each group stabilizes or destabilizes the arenium ion. Rank sites by resonance and then steric access.",
      "formula": "Ar–H + E⁺ → σ complex → Ar–E + H⁺",
      "term": "Director: a substituent that biases electrophilic attack toward specific ring positions.",
      "condition": "Strongly deactivated rings usually fail in Friedel–Crafts reactions.",
      "use": "Choose a substitution order that avoids a blocked or deactivated intermediate.",
      "items": [
        {
          "key": "01",
          "title": "Directors in agreement",
          "prompt": "Number 4-nitroanisole with OMe at C1 and NO₂ at C4. Under conditions giving one additional ring bromination, which sites are favored, and why is methylation with CH₃Cl/AlCl₃ unreliable?",
          "options": [
            "C3/C5, because nitro directs ortho and facilitates methylation",
            "C2/C6, and Friedel–Crafts proceeds normally because methoxy activates",
            "C3/C5, and methyl chloride rearranges",
            "C2/C6, and the nitro group strongly suppresses Friedel–Crafts"
          ],
          "correct": "D",
          "hint": "Draw a separate directing map for each substituent.",
          "setup": "Mark the open positions ortho to OMe and compare them with the positions meta to NO₂.",
          "check": "Decide whether ordinary halogenation and Friedel–Crafts tolerate the same groups.",
          "steps": [
            "Methoxy donates by resonance and favors C2/C6 because its para site is occupied.",
            "Those sites are also meta to nitro. C3/C5 are unfavorable ortho sites for nitro.",
            "A nitro substituent strongly deactivates the ring toward Friedel–Crafts and can complex the Lewis acid."
          ],
          "trap": "Agreement on the bromination site does not guarantee compatibility with a Lewis-acid alkylation.",
          "scheme": {
            "start": "4-Nitroanisole",
            "above": "Br₂, electrophilic conditions",
            "below": "Monobromination",
            "smiles": "COc1ccc([N+](=O)[O-])cc1"
          }
        }
      ]
    },
    {
      "key": "nas",
      "title": "Nucleophilic aromatic substitution",
      "requires": [
        "aromatic"
      ],
      "goal": "Identify resonance activation in an addition–elimination mechanism.",
      "note": "A nucleophile adds at the ipso carbon. An ortho or para electron sink stabilizes the resulting anion before halide loss restores aromaticity.",
      "formula": "Ar–X + Nu⁻ → anionic σ complex → Ar–Nu + X⁻",
      "term": "Ipso carbon: the aromatic carbon initially bonded to the leaving group.",
      "condition": "Compare addition-limited reactions without the powerful base required for benzyne formation.",
      "use": "Choose which halogen to replace in a multifunctional intermediate.",
      "items": [
        {
          "key": "01",
          "title": "Two halogens, one activated site",
          "prompt": "In 1-chloro-2-fluoro-4-nitrobenzene, methoxide replaces one halogen by classical addition–elimination. Which bond is replaced and what controls selectivity?",
          "options": [
            "C2–F, since fluoride always leaves fastest",
            "C1–Cl, since attack there delocalizes negative charge onto the para nitro group",
            "C2–F, since meta nitro stabilizes the σ complex by resonance",
            "C1–Cl, since methoxide first generates a benzyne"
          ],
          "correct": "B",
          "hint": "Leaving-group trends alone do not compare differently activated ring positions.",
          "setup": "Number the ring and place an anion at the ortho and para sites relative to each possible attack.",
          "check": "Check whether any anionic resonance contributor can transfer charge directly into NO₂.",
          "steps": [
            "Attack at C1 places anionic character at C4, where the nitro group accepts it by resonance.",
            "Attack at C2 places NO₂ meta to the nucleophile and lacks that resonance path.",
            "Addition at C1 followed by chloride loss gives 2-fluoro-4-nitroanisole."
          ],
          "trap": "Aryl fluoride reactivity trends assume comparable activation at the competing sites.",
          "scheme": {
            "start": "1-Chloro-2-fluoro-4-nitrobenzene",
            "above": "NaOCH₃",
            "below": "CH₃OH",
            "smiles": "Clc1c(F)cc([N+](=O)[O-])cc1"
          }
        }
      ]
    },
    {
      "key": "carbonyl",
      "title": "Aldehydes and ketones",
      "requires": [],
      "goal": "Track a protected aldehyde through carbonyl addition and deprotection.",
      "note": "An acetal masks a carbonyl during basic nucleophilic addition. Acidic water restores the carbonyl after excess reagent has been quenched.",
      "formula": "R₂C=O + R′MgBr → R₂C(OMgBr)R′ → R₂C(OH)R′",
      "term": "Acetal: a saturated carbon bearing two ether-like oxygen substituents.",
      "condition": "Assume dry conditions during addition and mild hydrolysis without dehydration.",
      "use": "Use temporary protection to functionalize a less reactive carbonyl selectively.",
      "items": [
        {
          "key": "01",
          "title": "Which carbonyl survives?",
          "prompt": "A para-disubstituted benzene bears –CH(OCH₃)₂ and –COCH₃. Treat it with one equivalent of CH₃MgBr, quench, then hydrolyze the acetal. Which pair of substituents remains?",
          "options": [
            "–CHO and –C(OH)(CH₃)₂",
            "–CH(OH)CH₃ and –COCH₃",
            "–CH(OCH₃)₂ and –C(OH)(CH₃)₂",
            "–CHO and –CH(OH)CH₃"
          ],
          "correct": "A",
          "hint": "Identify which carbon has a π bond to oxygen during the dry step.",
          "setup": "Mark the new carbon–carbon bond before introducing acidic water.",
          "check": "Count the methyl groups on the alcohol carbon and restore the protected group last.",
          "steps": [
            "The dimethyl acetal resists the Grignard reagent. The ketone remains electrophilic.",
            "Methyl attacks the ketone carbon to form a tertiary alkoxide. Quenching gives the tertiary alcohol.",
            "Aqueous acid converts the acetal to –CHO after all organometallic reagent is gone."
          ],
          "trap": "Treating the masked aldehyde as a free carbonyl reverses the chemoselectivity.",
          "scheme": {
            "start": "Protected 4-acetylbenzaldehyde",
            "above": "1. CH₃MgBr, ether",
            "below": "2. Quench, then mild aqueous acid",
            "smiles": "COC(OC)c1ccc(C(C)=O)cc1"
          }
        }
      ]
    },
    {
      "key": "acyl",
      "title": "Carboxylic acid derivatives",
      "requires": [
        "carbonyl"
      ],
      "goal": "Predict selective substitution at an acid derivative.",
      "note": "Addition to an acyl center forms a tetrahedral intermediate. Collapse expels a leaving group. Amide resonance lowers electrophilicity.",
      "formula": "Acyl chloride > anhydride > ester > amide",
      "term": "Acyl substitution: replacement of the group attached to a carbonyl carbon by addition and elimination.",
      "condition": "Use mild conditions and compare neutral unactivated derivatives.",
      "use": "Retain an ester while installing an amide linkage.",
      "items": [
        {
          "key": "01",
          "title": "Two acyl sites in one molecule",
          "prompt": "Methyl 4-(chlorocarbonyl)benzoate reacts briefly with two equivalents of methylamine at 0 °C in dry solvent. Which product and role for the second equivalent are expected?",
          "options": [
            "Diamide, because both equivalents attack separate carbonyls",
            "Amino ketone, because chloride leaves without carbonyl reformation",
            "Methyl 4-(methylcarbamoyl)benzoate, with the second amine capturing acid",
            "Carboxylate salt, because the acid chloride hydrolyzes first"
          ],
          "correct": "C",
          "hint": "Compare chloride and methoxide as leaving groups.",
          "setup": "Draw addition and collapse at the faster acyl center, then account for the proton balance.",
          "check": "Check which species can neutralize the acid generated under anhydrous conditions.",
          "steps": [
            "The acid chloride reacts faster than the methyl ester. Methylamine attacks its carbonyl.",
            "Collapse expels chloride and deprotonation gives –CONHCH₃.",
            "A second methylamine captures the acid as methylammonium chloride. The methyl ester survives the brief cold reaction."
          ],
          "trap": "The second equivalent serves as base and need not substitute at another carbonyl.",
          "scheme": {
            "start": "Methyl 4-(chlorocarbonyl)benzoate",
            "above": "2 CH₃NH₂",
            "below": "Dry solvent, 0 °C",
            "smiles": "COC(=O)c1ccc(C(=O)Cl)cc1"
          }
        }
      ]
    },
    {
      "key": "enolate",
      "title": "Enols and enolates",
      "requires": [
        "carbonyl"
      ],
      "goal": "Distinguish kinetic and equilibrium enolate formation.",
      "note": "A bulky base at low temperature favors the more accessible proton. Reversible proton transfer can enrich the more substituted enolate.",
      "formula": "α-C–H ⇌ enolate → α-C–R after carbon alkylation",
      "term": "α carbon: a carbon directly adjacent to the carbonyl carbon.",
      "condition": "Assume rapid irreversible deprotonation and single C-alkylation.",
      "use": "Choose the carbon to functionalize in an unsymmetrical ketone.",
      "items": [
        {
          "key": "01",
          "title": "A branched ketone under kinetic control",
          "prompt": "Add 3-methylbutan-2-one, CH₃COCH(CH₃)₂, to LDA in THF at −78 °C. Immediately trap with CH₃I. Which major constitutional product follows kinetic C-alkylation?",
          "options": [
            "CH₃COC(CH₃)₃",
            "CH₃CH₂COCH(CH₃)₂",
            "CH₂=C(OCH₃)CH(CH₃)₂",
            "CH₃C(OH)(CH₃)CH(CH₃)₂"
          ],
          "correct": "B",
          "hint": "Identify the methyl and methine α positions.",
          "setup": "Remove the less hindered α hydrogen, then draw the carbon-centered resonance contributor.",
          "check": "Add one carbon while retaining the ketone and the pre-existing branch.",
          "steps": [
            "The bulky base reaches the methyl side more readily than the methine side.",
            "The resulting terminal enolate attacks methyl iodide through carbon by SN2.",
            "The methyl end becomes ethyl, giving CH₃CH₂COCH(CH₃)₂."
          ],
          "trap": "Choosing the more substituted enolate assumes equilibration despite rapid cold trapping.",
          "scheme": {
            "start": "3-Methylbutan-2-one",
            "above": "1. LDA, −78 °C",
            "below": "2. CH₃I",
            "smiles": "CC(=O)C(C)C"
          }
        }
      ]
    },
    {
      "key": "conjugate",
      "title": "Conjugate versus direct addition",
      "requires": [
        "carbonyl"
      ],
      "goal": "Predict the position of carbon transfer to an enone.",
      "note": "Hard nucleophiles often attack carbonyl carbon. Softer organocuprates favor the conjugated β position and generate enolates.",
      "formula": "1,2 → allylic alcohol • 1,4 → saturated carbonyl after protonation",
      "term": "β carbon: the alkene carbon farther from the carbonyl in an enone.",
      "condition": "Use standard textbook selectivity with no copper catalyst in the Grignard experiment.",
      "use": "Choose between retaining a carbonyl and retaining an alkene.",
      "items": [
        {
          "key": "01",
          "title": "Two methyl donors",
          "prompt": "Run separate reactions of cyclohex-2-en-1-one with A, lithium dimethylcuprate, and B, methylmagnesium bromide. After aqueous workup, choose the expected major products in A then B order.",
          "options": [
            "1-Methylcyclohex-2-en-1-ol, then 3-methylcyclohexanone",
            "3-Methylcyclohexanone in both",
            "2-Methylcyclohexanone, then 1-methylcyclohexanol",
            "3-Methylcyclohexanone, then 1-methylcyclohex-2-en-1-ol"
          ],
          "correct": "D",
          "hint": "Compare the softness of the two methyl donors.",
          "setup": "Label carbonyl C1, α C2 and β C3. Track which π bond survives each pathway.",
          "check": "One product should contain an alcohol and the other a ketone.",
          "steps": [
            "The cuprate adds methyl at C3. Protonation and tautomerization restore the C1 ketone.",
            "The Grignard reagent normally adds at C1. Protonation gives a tertiary alcohol while C2=C3 remains.",
            "Thus A is the β-methyl ketone and B the allylic alcohol."
          ],
          "trap": "Counting carbonyl carbon as the first position of a 1,4 sequence shifts the predicted attack site.",
          "scheme": {
            "start": "Cyclohex-2-en-1-one",
            "above": "A. (CH₃)₂CuLi or B. CH₃MgBr",
            "below": "Then aqueous workup",
            "smiles": "O=C1C=CCCC1"
          }
        }
      ]
    },
    {
      "key": "amines",
      "title": "Amines and reductive amination",
      "requires": [
        "carbonyl"
      ],
      "goal": "Trace nitrogen substitution and stereochemistry during reductive amination.",
      "note": "A secondary amine condenses with a carbonyl to give an iminium ion under mildly acidic conditions. Reduction creates a C–N single bond.",
      "formula": "R₂C=O + HNR′₂ → iminium ion → R₂CH–NR′₂",
      "term": "Iminium ion: a positively charged C=N species susceptible to hydride addition.",
      "condition": "Assume no chiral reagent or catalyst and preferential reduction of the iminium ion.",
      "use": "Build an unsymmetrical tertiary amine without successive alkyl halide substitutions.",
      "items": [
        {
          "key": "01",
          "title": "A stereocenter appears",
          "prompt": "Acetophenone undergoes reductive amination with dimethylamine and sodium triacetoxyborohydride. What product and stereochemical outcome are expected?",
          "options": [
            "Racemic PhCH(CH₃)N(CH₃)₂",
            "Achiral PhCH₂CH₂N(CH₃)₂",
            "A single enantiomer of PhCH(CH₃)NHCH₃",
            "Racemic PhCH(OH)CH₃"
          ],
          "correct": "A",
          "hint": "Count the substituents already attached to nitrogen.",
          "setup": "Draw the iminium carbon with phenyl and methyl groups still attached.",
          "check": "Ask whether the two faces are distinguished by any chiral source.",
          "steps": [
            "Dimethylamine forms an iminium ion while retaining both N-methyl groups.",
            "Hydride adds to its planar carbon to give a tertiary amine with H, Ph, methyl and dimethylamino groups at the new stereocenter.",
            "The two faces are equivalent in an achiral environment, giving a racemate."
          ],
          "trap": "Reducing the starting ketone directly predicts an alcohol and loses the nitrogen fragment.",
          "scheme": {
            "start": "Acetophenone + dimethylamine",
            "above": "NaBH(OAc)₃",
            "below": "Mildly acidic conditions",
            "smiles": "CC(=O)c1ccccc1"
          }
        }
      ]
    },
    {
      "key": "spectra",
      "title": "Synthesis and spectroscopy",
      "requires": [
        "acyl"
      ],
      "goal": "Use independent IR and proton NMR evidence to discriminate synthetic routes.",
      "note": "First match the carbonyl class, then assign coupled fragments and check their chemical shifts and integrals against the molecular formula.",
      "formula": "Unsaturation index = (2C + 2 + N − H − X)/2",
      "term": "X: total monovalent halogens in a neutral closed-shell molecular formula.",
      "condition": "Chemical shifts are approximate. Use integration and splitting together.",
      "use": "Confirm which isomer was isolated after a two-step conversion.",
      "items": [
        {
          "key": "01",
          "title": "Identify a two-step route",
          "prompt": "Starting with benzyl alcohol, obtain C₉H₁₀O₂ with IR 1720 cm⁻¹, no broad O–H, and ¹H NMR δ 7.4–8.1 (5H), 4.4 (quartet, 2H), 1.4 (triplet, 3H). Which sequence fits all observations?",
          "options": [
            "PCC oxidation, then ethanol and catalytic acid",
            "Oxidation to benzoic acid, then ethanol and catalytic acid under reflux",
            "Acetic anhydride and pyridine, then aqueous workup",
            "Oxidation to benzoic acid, then methanol and catalytic acid"
          ],
          "correct": "B",
          "hint": "Identify the two coupled signals, then locate the oxygen-bearing carbon.",
          "setup": "Compare an ethyl ester with a benzyl acetate. Both can share a molecular formula.",
          "check": "Predict the splitting for a benzyl CH₂ with no neighboring proton.",
          "steps": [
            "Five aromatic hydrogens support a monosubstituted phenyl group. The carbonyl and lack of O–H suggest an ester.",
            "The downfield two-proton quartet and three-proton triplet identify OCH₂CH₃. Benzyl acetate would give two singlets instead.",
            "Oxidize the primary alcohol fully to benzoic acid. Fischer esterification with ethanol gives ethyl benzoate."
          ],
          "trap": "Stopping oxidation at benzaldehyde allows acetal chemistry instead of forming the required ester."
        }
      ]
    }
  ]
});
