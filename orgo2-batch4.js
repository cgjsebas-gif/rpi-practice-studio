// Original CHEM 2260 questions. Register before orgo2.js.
StudioCourses.extend("organic-chemistry-2",{
  "acyl": {
    "metadata": {
      "title": "Carboxylic acids and acyl derivatives",
      "goal": "Compare leaving groups, trace an ester oxygen and control the number of additions to an acyl carbon.",
      "note": "Acid chlorides generally transfer acyl groups faster than anhydrides, which outrun ordinary esters. Acids and esters occupy a similar tier, with acid–base equilibria especially important for acids. Amides resist displacement and carboxylates resist addition."
    },
    "items": [
      {
        "key": "final-1",
        "title": "Which acyl group reacts first?",
        "prompt": "For comparable acetyl derivatives undergoing ordinary nucleophilic acyl substitution, which list runs from most to least reactive? Compare intrinsic acyl transfer, ignoring proton transfer and special activation.",
        "options": [
          "Acetic anhydride > acetyl chloride > methyl acetate > acetamide > acetate",
          "Acetyl chloride > acetic anhydride > methyl acetate > acetamide > acetate",
          "Acetyl chloride > methyl acetate > acetic anhydride > acetate > acetamide",
          "Acetyl chloride > acetic anhydride > acetamide > methyl acetate > acetate"
        ],
        "correct": "B",
        "hint": "Rank the potential leaving groups by basicity.",
        "setup": "Write each substrate as CH₃CO–Z. Examine both electron donation from Z and the species that must depart.",
        "check": "A negative charge already on the substrate makes attack by another anion unfavorable.",
        "steps": [
          "Chloride is a better leaving group than acetate, which is better than methoxide. This puts acid chloride, anhydride and ester first in that order.",
          "Strong nitrogen donation stabilizes the amide. The carboxylate is already anionic and is the least susceptible in this comparison."
        ],
        "trap": "Amide nitrogen donates more strongly than ester oxygen. Ranking by electronegativity alone reverses these two.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Write each substrate as CH₃CO–Z. Examine both electron donation from Z and the species that must depart.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-2",
        "title": "Following a labeled oxygen",
        "prompt": "Benzoic acid reacts with CH₃CH₂¹⁸OH by Fischer esterification. Isolate the ester, saponify it with unlabeled aqueous NaOH, then acidify. Assume ordinary acyl–oxygen cleavage and no isotope exchange. Where is ¹⁸O first in the ester and then in the products?",
        "options": [
          "Carbonyl oxygen, then benzoic acid",
          "Alkoxy oxygen, then benzoic acid",
          "Carbonyl oxygen, then ethanol",
          "Alkoxy oxygen, then ethanol"
        ],
        "correct": "D",
        "hint": "Follow the bond between ethyl carbon and the labeled oxygen.",
        "setup": "Label the incoming alcohol oxygen with a star in both tetrahedral intermediates.",
        "check": "Identify the group expelled when the basic intermediate collapses.",
        "steps": [
          "The alcohol oxygen adds to the protonated carbonyl. Loss of water leaves PhC(=O)–¹⁸OCH₂CH₃.",
          "Hydroxide addition and collapse release labeled ethoxide. Proton transfer gives labeled ethanol, while acidification restores benzoic acid."
        ],
        "trap": "Breaking the acyl–oxygen bond leaves the oxygen attached to ethyl. Cleaving the ethyl–oxygen bond would give a different isotope assignment.",
        "scheme": {
          "start": "Benzoic acid",
          "above": "1. CH₃CH₂¹⁸OH, H⁺",
          "below": "2. NaOH, water, then acid",
          "smiles": "O=C(O)c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Label the incoming alcohol oxygen with a star in both tetrahedral intermediates.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-3",
        "title": "Three reductions of an ester",
        "prompt": "Separate portions of methyl benzoate receive I. NaBH₄ in methanol under mild standard conditions, II. excess LiAlH₄ then water, or III. one equivalent of DIBAL-H at −78 °C under controlled partial-reduction conditions then aqueous workup. Identify the main aromatic products in order.",
        "options": [
          "Methyl benzoate, benzyl alcohol, benzaldehyde",
          "Benzaldehyde, benzyl alcohol, methyl benzoate",
          "Methyl benzoate, benzaldehyde, benzyl alcohol",
          "Benzyl alcohol, benzyl alcohol, benzaldehyde"
        ],
        "correct": "A",
        "hint": "Separate mild hydride transfer from exhaustive reduction.",
        "setup": "Count how many formal hydride deliveries to the acyl carbon each protocol allows.",
        "check": "Consider when an aldehyde is first released relative to the quench.",
        "steps": [
          "Ordinary NaBH₄ leaves this ester largely unchanged. Excess LiAlH₄ reduces through the aldehyde stage to PhCH₂OH after workup.",
          "Controlled cold DIBAL-H addition traps an aluminum-bound intermediate that releases PhCHO on hydrolysis."
        ],
        "trap": "An aldehyde formed in the presence of excess LiAlH₄ is more easily reduced than the starting ester.",
        "scheme": {
          "start": "Methyl benzoate",
          "above": "Compare three hydrides",
          "below": "Separate samples",
          "smiles": "COC(=O)c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Count how many formal hydride deliveries to the acyl carbon each protocol allows.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-4",
        "title": "Stopping at a ketone",
        "prompt": "Butanoyl chloride is treated separately with I. lithium dimethylcuprate under standard ketone-forming conditions or II. excess CH₃MgBr. After workup, which products result, respectively?",
        "options": [
          "Butan-2-one and 2-methylbutan-2-ol",
          "Pentan-2-one and pentan-2-ol",
          "Pentan-2-one and 2-methylpentan-2-ol",
          "2-Methylpentan-2-ol and pentan-2-one"
        ],
        "correct": "C",
        "hint": "Account for the original acyl carbon in both products.",
        "setup": "Write the substrate as n-PrCOCl. Draw the product of replacing Cl by methyl before considering a second attack.",
        "check": "Count the methyl groups on the former carbonyl carbon.",
        "steps": [
          "Cuprate acylation gives n-PrCOCH₃, pentan-2-one, and normally stops there.",
          "Excess Grignard attacks the intermediate ketone again. Protonation gives n-PrC(OH)(CH₃)₂, or 2-methylpentan-2-ol."
        ],
        "trap": "A second methyl delivery creates a new C–C bond. It cannot give the secondary alcohol produced by hydride reduction.",
        "scheme": {
          "start": "Butanoyl chloride",
          "above": "I. (CH₃)₂CuLi or II. excess CH₃MgBr",
          "below": "Then workup",
          "smiles": "CCCC(=O)Cl"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Write the substrate as n-PrCOCl. Draw the product of replacing Cl by methyl before considering a second attack.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-5",
        "title": "Two carbonyls, one new bond",
        "prompt": "Starting with methyl 4-formylbenzoate, prepare methyl 4-(1-hydroxyethyl)benzoate. Ignore enantiomer ratio. Which sequence reliably retains the ester and introduces one methyl at the former aldehyde? Assume selective acetal formation and mild hydrolysis where indicated.",
        "options": [
          "Protect the aldehyde, add excess CH₃MgBr, quench and deprotect",
          "Add excess CH₃MgBr, then quench",
          "Reduce with NaBH₄, then add CH₃MgBr and quench",
          "Use a controlled equivalent of CH₃MgBr at low temperature with the aldehyde in excess locally, then quench promptly"
        ],
        "correct": "D",
        "hint": "Which carbonyl should be more accessible to the first equivalent?",
        "setup": "Mark the new bond in the target. Identify which competing group would become vulnerable if reagent remained.",
        "check": "Distinguish controlled chemoselectivity from resistance to excess Grignard reagent.",
        "steps": [
          "The unmasked aldehyde reacts far faster than the ester. Controlled addition of limiting methyl reagent to cold substrate favors ArCH(OMgBr)CH₃.",
          "Prompt workup gives ArCH(OH)CH₃. An excess would also attack the ester, while masking the aldehyde would expose the wrong site."
        ],
        "trap": "Pre-reducing the aldehyde gives a benzyl alcohol that consumes Grignard by proton transfer without installing the desired carbon.",
        "scheme": {
          "start": "Methyl 4-formylbenzoate",
          "above": "Select a sequence",
          "below": "Preserve CO₂Me",
          "smiles": "COC(=O)c1ccc(C=O)cc1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Mark the new bond in the target. Identify which competing group would become vulnerable if reagent remained.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "enolate": {
    "metadata": {
      "title": "Enols, enolates and α substitution",
      "goal": "Choose the acidic position, control enolate geometry and build carbon skeletons by alkylation.",
      "note": "Compare the number and type of neighboring carbonyls. A bulky base at low temperature favors rapid deprotonation at the accessible site. Reversible deprotonation can favor the more substituted enolate. Track which carbonyl survives decarboxylation."
    },
    "items": [
      {
        "key": "final-1",
        "title": "Three acidic sites",
        "prompt": "Compare the central methylene of pentane-2,4-dione, the central methylene of diethyl malonate and a methyl group of acetone. Which order is increasing pKₐ, beginning with the strongest acid?",
        "options": [
          "Acetone < diethyl malonate < pentane-2,4-dione",
          "Diethyl malonate < pentane-2,4-dione < acetone",
          "Pentane-2,4-dione < diethyl malonate < acetone",
          "Pentane-2,4-dione < acetone < diethyl malonate"
        ],
        "correct": "C",
        "hint": "Compare stabilization of the conjugate bases.",
        "setup": "Draw the oxygen-centered resonance forms and identify any competing donation from an alkoxy group.",
        "check": "Increasing pKₐ means decreasing acidity.",
        "steps": [
          "Both flanked methylenes give anions delocalized over two carbonyl groups. Acetone offers only one carbonyl.",
          "Ester alkoxy groups donate into their carbonyls and weaken stabilization relative to ketones. The diketone is most acidic, followed by malonate, then acetone."
        ],
        "trap": "Two ester groups do not stabilize an enolate as strongly as two ketones merely because the ester contains more oxygens.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Draw the oxygen-centered resonance forms and identify any competing donation from an alkoxy group.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-2",
        "title": "A deuterium snapshot",
        "prompt": "For 3-methylbutan-2-one, CH₃COCH(CH₃)₂, compare I. rapid enolate formation with LDA at −78 °C and II. equilibrating enolization with NaOEt in EtOH. Assume an ideal instantaneous D₂O trap of only the enolate population, with no further exchange. Which carbon is predominantly labeled in each case, using the original numbering?",
        "options": [
          "I C1, II C3",
          "I C3, II C1",
          "I C1, II C1",
          "I C3, II C3"
        ],
        "correct": "A",
        "hint": "Compare the rates of proton removal with the stabilities of the resulting double bonds.",
        "setup": "Draw the C1=C2 and C2=C3 enolates. Count carbon substituents on each double bond.",
        "check": "The isotope trap reports the carbon that originally lost a proton.",
        "steps": [
          "Bulky LDA removes a less hindered C1 proton rapidly. Trapping puts D at C1.",
          "The C2=C3 enolate has greater alkene substitution and is favored in the stated equilibrium model. Its carbon trap labels C3."
        ],
        "trap": "Treating a long D₂O exchange as a snapshot would permit repeated exchange. The specified ideal trap avoids that complication.",
        "scheme": {
          "start": "3-Methylbutan-2-one",
          "above": "I. LDA or II. equilibrating base",
          "below": "Instant D₂O trap",
          "smiles": "CC(=O)C(C)C"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Draw the C1=C2 and C2=C3 enolates. Count carbon substituents on each double bond.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-3",
        "title": "Splitting a methyl ketone",
        "prompt": "Acetophenone bearing ¹³C only at its methyl carbon is treated with excess I₂ and aqueous NaOH. Before acidification, which pair contains the labeled carbon and the aromatic product?",
        "options": [
          "¹³CH₃I and benzoate",
          "¹³CHI₃ and benzoic acid",
          "Unlabeled CHI₃ and benzoate labeled at the carboxyl carbon",
          "¹³CHI₃ and benzoate"
        ],
        "correct": "D",
        "hint": "Track the methyl and carbonyl carbons separately.",
        "setup": "Replace each α hydrogen successively, then draw hydroxide attack on the carbonyl.",
        "check": "Check the protonation state of the acid product in basic water.",
        "steps": [
          "Repeated iodination converts PhCO¹³CH₃ to PhCO¹³CI₃. Hydroxide addition and collapse cleave the bond to the triiodomethyl group.",
          "Proton transfer yields ¹³CHI₃ and PhCO₂⁻. The original carbonyl carbon remains in benzoate."
        ],
        "trap": "The neutral acid would be obtained after acidification. The specified mixture is still basic.",
        "scheme": {
          "start": "Methyl-labeled acetophenone",
          "above": "Excess I₂, NaOH",
          "below": "Before acid workup",
          "smiles": "[13CH3]C(=O)c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Replace each α hydrogen successively, then draw hydroxide attack on the carbonyl.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-4",
        "title": "Designing a branched acid",
        "prompt": "Diethyl malonate undergoes two successive alkylations, each with one equivalent of NaOEt followed by a primary or methyl halide. Hydrolysis, acidification and heating follow. Which electrophiles give 2-methylbutanoic acid?",
        "options": [
          "1-Bromopropane and methyl iodide",
          "Bromoethane and methyl iodide",
          "Bromoethane and 1-bromopropane",
          "Two equivalents of methyl iodide in separate cycles"
        ],
        "correct": "B",
        "hint": "Locate the original malonate methylene in the final acid.",
        "setup": "Write the product as HO₂C–CH(R)(R′) and disconnect the two substituents.",
        "check": "One malonate carboxyl carbon leaves as CO₂. The central carbon stays.",
        "steps": [
          "The target is HO₂C–CH(CH₃)CH₂CH₃. Its α carbon bears a methyl group and an ethyl group.",
          "Installing ethyl and methyl by two SN2 steps gives the dialkylated malonate. Hydrolysis and loss of CO₂ deliver the target."
        ],
        "trap": "Using propyl instead of ethyl counts the retained central carbon twice.",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Write the product as HO₂C–CH(R)(R′) and disconnect the two substituents.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-5",
        "title": "One electrophile, two synthons",
        "prompt": "Alkylate ethyl acetoacetate and diethyl malonate separately once at carbon with benzyl bromide using the corresponding sodium enolates. Hydrolyze, acidify and heat each to complete decarboxylation. Which pair results in that order? Ph denotes phenyl.",
        "options": [
          "CH₃COCH₂CH₂Ph and PhCH₂CH₂CO₂H",
          "CH₃COCH₂Ph and PhCH₂CO₂H",
          "PhCH₂CH₂CO₂H and CH₃COCH₂CH₂Ph",
          "CH₃COCH₂CH₂Ph and PhCH₂CO₂H"
        ],
        "correct": "A",
        "hint": "Benzyl and phenyl differ by a methylene unit.",
        "setup": "Use R = CH₂Ph in both alkylations. Mark the carbon between the original carbonyls.",
        "check": "Identify the carbonyl that remains after CO₂ loss in each pathway.",
        "steps": [
          "Acetoacetate gives CH₃COCH(R)CO₂H before decarboxylation, then CH₃COCH₂R. With benzyl this is CH₃COCH₂CH₂Ph.",
          "Malonate gives HO₂CCH(R)CO₂H and then RCH₂CO₂H. Inserting benzyl gives PhCH₂CH₂CO₂H."
        ],
        "trap": "Direct attachment to the aromatic ring would require phenyl transfer. The SN2 reaction occurs at the benzylic carbon.",
        "scheme": {
          "start": "Ethyl acetoacetate and diethyl malonate",
          "above": "Separate C-benzylations",
          "below": "Hydrolysis, H⁺, heat",
          "smiles": "CCOC(=O)CC(C)=O.CCOC(=O)CC(=O)OCC"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Use R = CH₂Ph in both alkylations. Mark the carbon between the original carbonyls.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "conjugate": {
    "metadata": {
      "title": "Condensations and conjugate addition",
      "goal": "Map the donor and acceptor carbons in aldol, Claisen, Michael and Robinson reactions.",
      "note": "Aldol addition gives a β-hydroxy carbonyl. Dehydration can give a conjugated alkene. Claisen condensation uses an acyl leaving group. Michael addition builds a 1,5-dicarbonyl that can cyclize by aldol condensation."
    },
    "items": [
      {
        "key": "final-1",
        "title": "Stopping an aldol early",
        "prompt": "Two molecules of ethanal undergo aldol addition. Which pair gives the isolated addition product followed by its conjugated dehydration product? Ignore E/Z.",
        "options": [
          "Butan-2-ol then but-2-ene",
          "2-Hydroxybutanal then but-2-enal",
          "3-Hydroxybutanal then but-3-enal",
          "3-Hydroxybutanal then but-2-enal"
        ],
        "correct": "D",
        "hint": "The donor retains its carbonyl.",
        "setup": "Number the product from the surviving aldehyde carbon. Mark the acceptor carbonyl carbon.",
        "check": "Eliminate water to put the new double bond adjacent to the carbonyl.",
        "steps": [
          "The donor α carbon bonds to the second aldehyde carbon, giving CH₃CH(OH)CH₂CHO after protonation.",
          "Loss of the β hydroxyl and an α hydrogen gives CH₃CH=CHCHO, or but-2-enal."
        ],
        "trap": "Removing a terminal hydrogen gives an isolated alkene instead of the specified conjugated product.",
        "scheme": {
          "start": "Ethanal, two molecules",
          "above": "Aldol addition",
          "below": "Then dehydration",
          "smiles": "CC=O.CC=O"
        },
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Number the product from the surviving aldehyde carbon. Mark the acceptor carbonyl carbon.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-2",
        "title": "A directed crossed aldol",
        "prompt": "Preform the acetophenone enolate, add benzaldehyde and then dehydrate to the usual E enone. Which structure results, and why does benzaldehyde serve well as acceptor?",
        "options": [
          "Ph₂C=CHCHO, because benzaldehyde serves as the enolate donor",
          "PhCOCH=CHPh, because benzaldehyde lacks an enolizable α hydrogen",
          "PhCH₂COCH₂Ph, because the carbonyl migrates during dehydration",
          "PhCOCH₂CH(OH)Ph, because benzaldehyde cannot dehydrate after addition"
        ],
        "correct": "B",
        "hint": "Identify the carbonyl that supplied the enolate.",
        "setup": "Connect the acetophenone methyl carbon to the aldehyde carbon, then remove water.",
        "check": "Check the carbon next to the aldehyde carbonyl for a hydrogen that can form an enolate.",
        "steps": [
          "The benzaldehyde α position is the aromatic ipso carbon and bears no H. The preformed acetophenone enolate attacks the aldehyde to give PhCOCH₂CH(OH)Ph.",
          "Dehydration forms E-PhCOCH=CHPh. The donor carbonyl survives and the acceptor oxygen is lost."
        ],
        "trap": "The aldehyde’s formyl hydrogen is attached to the carbonyl carbon and is not an α hydrogen.",
        "scheme": {
          "start": "Acetophenone + benzaldehyde",
          "above": "Preform ketone enolate",
          "below": "Add aldehyde, then dehydrate",
          "smiles": "CC(=O)c1ccccc1.O=Cc1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Connect the acetophenone methyl carbon to the aldehyde carbon, then remove water.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-3",
        "title": "Closing a diester",
        "prompt": "Diethyl adipate, EtO₂C–(CH₂)₄–CO₂Et, undergoes a Dieckmann condensation with sodium ethoxide followed by mild acidic workup. Which product and driving step are correct? Exclude subsequent ester hydrolysis.",
        "options": [
          "Six-membered β-keto ester, driven by ethanol loss alone",
          "Five-membered β-hydroxy ester, driven by irreversible protonation",
          "Five-membered β-keto ester, driven by deprotonation between the carbonyls",
          "Six-membered diketone, driven by loss of both ethoxy groups"
        ],
        "correct": "C",
        "hint": "Count the attacked carbonyl in the new ring.",
        "setup": "Start at the nucleophilic methylene and trace the chain to the opposite ester carbonyl.",
        "check": "Only the attacked ester expels ethoxide during this intramolecular Claisen reaction.",
        "steps": [
          "Four methylene-derived carbons plus the attacked acyl carbon make a five-membered ring. The donor ester is exocyclic.",
          "Collapse eliminates ethoxide. Deprotonation of the acidic β-keto ester favors product formation, and workup restores the neutral β-keto ester."
        ],
        "trap": "Counting both ester carbonyls as ring atoms adds one nonexistent ring member.",
        "scheme": {
          "start": "Diethyl adipate",
          "above": "NaOEt, EtOH",
          "below": "Mild acidic workup",
          "smiles": "CCOC(=O)CCCCC(=O)OCC"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Start at the nucleophilic methylene and trace the chain to the opposite ester carbonyl.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-4",
        "title": "An enone with two targets",
        "prompt": "Cyclohex-2-en-1-one is treated separately with I. MeMgBr without copper under standard 1,2-selective conditions and II. lithium dimethylcuprate under 1,4-selective conditions. After mild aqueous workup, which pair is expected?",
        "options": [
          "1-Methylcyclohex-2-en-1-ol and 3-methylcyclohexanone",
          "3-Methylcyclohexanone and 1-methylcyclohex-2-en-1-ol",
          "1-Methylcyclohexanol and 3-methylcyclohex-2-en-1-one",
          "1-Methylcyclohex-2-en-1-ol and 2-methylcyclohexanone"
        ],
        "correct": "A",
        "hint": "Label carbonyl carbon C1 and β carbon C3.",
        "setup": "Follow the π electrons after attack at each possible site.",
        "check": "Compare the functional group regenerated when an enolate is protonated with that formed from an alkoxide.",
        "steps": [
          "Grignard delivery to C1 gives an alkoxide. Protonation leaves the C2=C3 bond intact and gives the allylic alcohol.",
          "Cuprate delivery to C3 gives an enolate. Workup restores the ketone to yield 3-methylcyclohexanone."
        ],
        "trap": "The β carbon is two carbon positions away from the carbonyl carbon. Conjugate addition does not place methyl at C2.",
        "scheme": {
          "start": "Cyclohex-2-en-1-one",
          "above": "I. MeMgBr or II. Me₂CuLi",
          "below": "Then mild workup",
          "smiles": "O=C1C=CCCC1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Follow the π electrons after attack at each possible site.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-5",
        "title": "Which ring closes in an annulation?",
        "prompt": "A Michael addition of acetone enolate to methyl vinyl ketone gives CH₃CO(CH₂)₃COCH₃. For the usual Robinson annulation, select the nucleophilic site in the cyclization and the final conjugated product.",
        "options": [
          "An internal methylene gives 2-methylcyclohex-2-en-1-one",
          "A terminal methyl gives 3-methylcyclopent-2-en-1-one",
          "A terminal methyl gives 3-hydroxy-3-methylcyclohexanone as the final dehydrated product",
          "A terminal methyl gives 3-methylcyclohex-2-en-1-one"
        ],
        "correct": "D",
        "hint": "Trace the open-chain 1,5-dicarbonyl before drawing the ring.",
        "setup": "Number the chain C1 through C7 with carbonyls at C2 and C6. Compare attack at C6 from C1 versus C3.",
        "check": "Number the product anew from the carbonyl that remains after the aldol step.",
        "steps": [
          "An enolate at C1 attacks C6 to close a six-membered ring. Attack by C3 would close a strained four-membered ring.",
          "The cyclic aldol has OH and methyl at ring C3. Dehydration between ring C2 and C3 gives 3-methylcyclohex-2-en-1-one."
        ],
        "trap": "The β-hydroxy ketone is an intermediate. The annulation continues through dehydration to the enone.",
        "scheme": {
          "start": "Heptane-2,6-dione",
          "above": "Intramolecular aldol",
          "below": "Then dehydration",
          "smiles": "CC(=O)CCCC(=O)C"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Number the chain C1 through C7 with carbonyls at C2 and C6. Compare attack at C6 from C1 versus C3.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "amines": {
    "metadata": {
      "title": "Amines and nitrogen chemistry",
      "goal": "Relate lone-pair availability to basicity and track carbon counts through nitrogen reactions.",
      "note": "Compare the stability of the neutral base and its conjugate acid. Gabriel synthesis uses SN2 displacement. Hofmann rearrangement removes an amide carbonyl carbon, whereas Hofmann elimination forms an alkene."
    },
    "items": [
      {
        "key": "final-1",
        "title": "Available lone pairs",
        "prompt": "For protonation at nitrogen, which order gives decreasing basicity in water among ethylamine, pyridine and aniline, and correctly explains why pyrrole is a weak nitrogen base?",
        "options": [
          "Aniline > pyridine > ethylamine. Pyrrole lacks a lone pair.",
          "Ethylamine > pyridine > aniline. The pyrrole pair contributes to aromaticity.",
          "Ethylamine > aniline > pyridine. The pyridine pair contributes to aromaticity.",
          "Pyridine > ethylamine > aniline. Pyrrole nitrogen is already positively charged."
        ],
        "correct": "B",
        "hint": "Locate each nitrogen lone pair relative to any π system.",
        "setup": "Compare an aliphatic amine with the in-plane pyridine lone pair and the conjugated aniline pair.",
        "check": "Ask whether N-protonation disrupts aromaticity in pyrrole or pyridine.",
        "steps": [
          "Ethylamine has a localized, alkyl-supported lone pair. Pyridine retains aromaticity on protonation, while aniline loses stabilization of its conjugated lone pair. The aqueous order is ethylamine, pyridine, aniline.",
          "Pyrrole’s nitrogen pair contributes to its aromatic sextet. Ordinary amide nitrogen is also weakly basic because its pair is delocalized into a carbonyl."
        ],
        "trap": "The two aromatic ring nitrogens have different orbital roles. Pyridine uses a separate in-plane pair to bind a proton.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Compare an aliphatic amine with the in-plane pyridine lone pair and the conjugated aniline pair.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-2",
        "title": "Building a tertiary amine",
        "prompt": "Which carbonyl and amine pair gives N-ethyl-N-methylpropan-1-amine in a single reductive amination with sodium triacetoxyborohydride? Assume normal iminium formation and no further alkylation.",
        "options": [
          "Propanone and ethylmethylamine",
          "Propanal and ethylamine",
          "Propanal and ethylmethylamine",
          "Ethanal and dimethylamine"
        ],
        "correct": "C",
        "hint": "Disconnect one N–C bond at a carbon that could have been a carbonyl carbon.",
        "setup": "List the three separate alkyl groups attached to nitrogen and mark their attachment atoms.",
        "check": "An aldehyde-derived carbon becomes N–CH₂ after reduction.",
        "steps": [
          "The target contains methyl, ethyl and unbranched propyl. Ethylmethylamine already supplies the first two.",
          "Propanal forms an iminium ion whose carbon is reduced to N–CH₂CH₂CH₃, completing the tertiary amine."
        ],
        "trap": "Propanone has the same carbon count but introduces isopropyl rather than n-propyl.",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "List the three separate alkyl groups attached to nitrogen and mark their attachment atoms.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-3",
        "title": "Selecting a Gabriel substrate",
        "prompt": "Which primary amine can be prepared directly by standard Gabriel synthesis from the corresponding bromide using potassium phthalimide followed by hydrazinolysis?",
        "options": [
          "Aniline from bromobenzene",
          "tert-Butylamine from tert-butyl bromide",
          "Vinylamine from bromoethene",
          "Benzylamine from benzyl bromide"
        ],
        "correct": "D",
        "hint": "Look at the hybridization of the carbon bonded to Br.",
        "setup": "Apply the geometric and steric requirements for backside attack at that carbon.",
        "check": "Distinguish aryl bromide from benzylic bromide.",
        "steps": [
          "Benzyl bromide bears Br on a primary sp³ carbon. Phthalimide displaces bromide there to form an N-benzyl imide.",
          "Cleavage liberates PhCH₂NH₂. The aryl and vinyl substrates resist ordinary SN2, and the tertiary substrate is sterically blocked."
        ],
        "trap": "A benzene ring adjacent to CH₂Br does not make its leaving group aryl.",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Apply the geometric and steric requirements for backside attack at that carbon.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-4",
        "title": "Where did the isotope go?",
        "prompt": "A sample of cyclohexanecarboxamide, C₆H₁₁–¹³C(=O)NH₂, undergoes Hofmann rearrangement with Br₂ and excess aqueous NaOH. Which organic product and label location are expected in the basic mixture?",
        "options": [
          "Cyclohexylamine and inorganic ¹³C carbonate",
          "Cyclohexylmethanamine with ¹³C at CH₂",
          "Cyclohexylamine with ¹³C at the ring carbon bonded to N",
          "Cyclohexanone with ¹³C as the ketone carbon"
        ],
        "correct": "A",
        "hint": "Track the atom that migrates and the atom that becomes the isocyanate carbon.",
        "setup": "Use R–¹³CONH₂ and draw R–N=¹³C=O before hydrolysis.",
        "check": "Determine the form taken by carbon dioxide in excess base.",
        "steps": [
          "The cyclohexyl group migrates from the carbonyl carbon to nitrogen, retaining the label in the isocyanate carbon.",
          "Hydrolysis and decarboxylation produce cyclohexylamine. Excess hydroxide traps the labeled carbon dioxide as carbonate."
        ],
        "trap": "Reduction of an amide would retain its carbonyl carbon as CH₂. Rearrangement removes that carbon from the organic product.",
        "scheme": {
          "start": "Cyclohexanecarboxamide",
          "above": "Br₂, excess NaOH",
          "below": "Aqueous rearrangement",
          "smiles": "N[13C](=O)C1CCCCC1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Use R–¹³CONH₂ and draw R–N=¹³C=O before hydrolysis.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-5",
        "title": "Two Hofmann reactions in series",
        "prompt": "Start with 2-methylbutanamide, CH₃CH₂CH(CH₃)CONH₂. Perform Hofmann rearrangement, then exhaustive methylation with excess MeI, exchange iodide for hydroxide and heat. Which amine intermediate and major alkene are predicted by the usual Hofmann elimination preference?",
        "options": [
          "Pentan-2-amine and pent-1-ene",
          "Butan-2-amine and but-1-ene",
          "Butan-2-amine and trans-but-2-ene",
          "Butan-1-amine and but-1-ene"
        ],
        "correct": "B",
        "hint": "Separate carbon loss from the choice of β hydrogen.",
        "setup": "Remove the amide carbonyl from the skeleton and connect nitrogen to the migrating carbon. Identify both adjacent carbons after methylation.",
        "check": "Check which accessible β position gives the less substituted alkene.",
        "steps": [
          "Migration of sec-butyl gives butan-2-amine. Exhaustive methylation places trimethylammonium at C2 of the butane chain.",
          "Removal of a hydrogen at the accessible terminal C1 gives but-1-ene, favored over but-2-ene under the stated Hofmann preference."
        ],
        "trap": "Applying the usual small-base Zaitsev preference automatically would favor the more substituted internal alkene.",
        "scheme": {
          "start": "2-Methylbutanamide",
          "above": "1. Hofmann rearrangement",
          "below": "2. Excess MeI, then Ag₂O, H₂O, heat",
          "smiles": "CCC(C)C(N)=O"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Remove the amide carbonyl from the skeleton and connect nitrogen to the migrating carbon. Identify both adjacent carbons after methylation.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "spectra": {
    "metadata": {
      "title": "Heterocycles, synthesis and spectroscopy",
      "goal": "Choose heteroaromatic substitution sites and plan a synthesis using connectivity, directing effects and spectral evidence.",
      "note": "Number a five-membered heteroaromatic ring from its heteroatom. Compare σ complexes for α and β attack. Work backward from the target, preserving needed functional groups and checking each intermediate against the next reagent."
    },
    "items": [
      {
        "key": "final-1",
        "title": "Three five-membered rings",
        "prompt": "Under suitable mild conditions for electrophilic carbon substitution, which positions are normally favored in unsubstituted pyrrole, furan and thiophene, respectively? Number the heteroatom as position 1.",
        "options": [
          "C2, C2, C2",
          "C3, C3, C3",
          "C2, C3, C3",
          "C3, C2, C2"
        ],
        "correct": "A",
        "hint": "Compare the delocalization of positive charge after attack.",
        "setup": "Sketch the σ complexes for attack adjacent to and one carbon away from the heteroatom.",
        "check": "Check which intermediate allows charge delocalization across both carbons and the heteroatom.",
        "steps": [
          "Attack at C2 gives a σ complex with three familiar charge-delocalizing contributors, including heteroatom donation. The C3 pathway has fewer.",
          "The α preference applies to all three unsubstituted rings under the conditions specified. C2 and C5 are equivalent."
        ],
        "trap": "Different absolute rates across the three rings do not imply different preferred positions.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Sketch the σ complexes for attack adjacent to and one carbon away from the heteroatom.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-2",
        "title": "Moving from pyrrole to pyridine",
        "prompt": "Consider direct electrophilic aromatic substitution on unmodified pyridine under sufficiently forcing conditions for ring substitution. Which site and comparison with pyrrole are expected?",
        "options": [
          "C2, faster than pyrrole because nitrogen donates its lone pair",
          "C4, slower because the σ complex avoids positive charge on nitrogen",
          "C3, slower because C2 and C4 attack give particularly unfavorable nitrogen-positive contributors",
          "C3, faster because the pyridine lone pair supplies the aromatic sextet"
        ],
        "correct": "C",
        "hint": "Compare the orbitals containing the two nitrogen lone pairs.",
        "setup": "Draw the cationic intermediates for C2, C3 and C4 attack on neutral pyridine.",
        "check": "Separate electrophilic attack on the ring from protonation at nitrogen.",
        "steps": [
          "Pyridine nitrogen withdraws electron density and its lone pair is outside the aromatic π system. Pyrrole is much more electron rich.",
          "C2 and C4 attack introduce a contributor with electron-deficient, positively charged nitrogen. C3 avoids that contributor and is preferred in direct ring EAS."
        ],
        "trap": "C2 and C4 can be favorable for nucleophilic substitution. Reversing the polarity reverses the intermediate-charge analysis.",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Draw the cationic intermediates for C2, C3 and C4 attack on neutral pyridine.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-3",
        "title": "Reading a route backward",
        "prompt": "An arene made from benzene has formula C₈H₉Br, no IR carbonyl, two apparent 2H aromatic doublets and an ethyl quartet and triplet in its ¹H NMR. Which sequence targets this compound as the major positional isomer? Isolate intermediates as needed.",
        "options": [
          "Acetylate, brominate the ring, then reduce the ketone to CH₂",
          "Acetylate, reduce the ketone to CH₂, then brominate the ring with Br₂ and FeBr₃, isolating the para isomer",
          "Acetylate, reduce to an alcohol with NaBH₄, then brominate the ring",
          "Acetylate, reduce the ketone to CH₂, then use NBS with light"
        ],
        "correct": "B",
        "hint": "Determine the ring symmetry and decide which group should direct bromination.",
        "setup": "Compare the directing effects of –COCH₃ and –CH₂CH₃. Distinguish ring bromination from radical side-chain substitution.",
        "check": "Check that the proposed final product contains no oxygen and still has an intact ethyl group.",
        "steps": [
          "The two aromatic pairs indicate a para-disubstituted ring. The quartet and triplet support an intact ethyl group, giving 1-bromo-4-ethylbenzene.",
          "Acetylation followed by complete carbonyl reduction gives ethylbenzene. Electrophilic bromination favors ortho and para with less crowding at para. Isolate the para product."
        ],
        "trap": "Brominating acetophenone first directs substitution meta. Radical bromination targets the benzylic carbon instead.",
        "scheme": {
          "start": "Benzene",
          "above": "Plan three transformations",
          "below": "Match the spectra",
          "smiles": "c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Compare the directing effects of –COCH₃ and –CH₂CH₃. Distinguish ring bromination from radical side-chain substitution.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-4",
        "title": "Installing a side chain beside a masked aldehyde",
        "prompt": "The target is para-OHC–C₆H₄–C(OH)(CH₃)₂. Starting from methyl 4-formylbenzoate, which sequence produces it? Use mild deprotection that avoids alcohol dehydration and quench organometallic reagent before hydrolysis.",
        "options": [
          "Add excess MeMgBr, then protect the aldehyde and hydrolyze",
          "Protect the aldehyde, reduce the ester with LiAlH₄, then hydrolyze",
          "Protect the aldehyde, add one equivalent of lithium dimethylcuprate to the ordinary ester, then hydrolyze",
          "Protect the aldehyde with ethylene glycol and acid, isolate and dry, add excess MeMgBr, quench, then hydrolyze"
        ],
        "correct": "D",
        "hint": "Identify the carbon that must acquire two new methyl groups.",
        "setup": "Trace the ester carbonyl carbon and mask the group needed intact at the end.",
        "check": "Count the additions required to replace the ester alkoxy group and convert the intermediate ketone to an alcohol.",
        "steps": [
          "A cyclic acetal protects the aldehyde. The ester undergoes methyl addition and methoxide elimination to form the methyl ketone.",
          "A second methyl addition and quench give the tertiary alcohol. Mild acidic hydrolysis then restores the aldehyde."
        ],
        "trap": "An ordinary ester is much less reactive toward a Gilman reagent than an acid chloride. The target also requires two methyl deliveries.",
        "scheme": {
          "start": "Methyl 4-formylbenzoate",
          "above": "Choose the protecting group and donor",
          "below": "Restore the aldehyde",
          "smiles": "COC(=O)c1ccc(C=O)cc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Trace the ester carbonyl carbon and mask the group needed intact at the end.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "final-5",
        "title": "A four-stage carbon skeleton",
        "prompt": "Build 1-(3-bromophenyl)-4-phenylbutan-1-one, m-BrC₆H₄COCH₂CH₂CH₂Ph, from benzene. Assume ring bromination with Br₂ and FeBr₃, separate workups and complete enolate formation with LDA before alkylation. Which plan gives both the ring pattern and side-chain length?",
        "options": [
          "Brominate benzene, acetylate the ring, form the ketone enolate, alkylate with PhCH₂CH₂Br",
          "Acetylate benzene, brominate the ring, form the ketone enolate, alkylate with PhCH₂Br",
          "Acetylate benzene, brominate the ring, form the ketone enolate, alkylate with PhCH₂CH₂Br",
          "Acetylate benzene, brominate the ring, form the ketone enolate, alkylate with PhCH(Br)CH₃"
        ],
        "correct": "C",
        "hint": "Disconnect the bond between the α and β carbons of the target ketone.",
        "setup": "Mark which methylene comes from acetophenone. Count the remaining carbons required from the primary bromide.",
        "check": "Decide which substituent must already be on the ring during electrophilic bromination.",
        "steps": [
          "Acetylation first installs a meta director. Ring bromination then gives 3-bromoacetophenone as the target intermediate.",
          "Its enolate supplies the α carbon. SN2 alkylation with PhCH₂CH₂Br adds the other two methylenes, yielding the required unbranched three-methylene spacer."
        ],
        "trap": "Benzyl bromide adds only one methylene. Bromination before acetylation also puts an ortho/para director on the starting ring.",
        "scheme": {
          "start": "Benzene",
          "above": "Order ring functionalization",
          "below": "Then enolate coupling",
          "smiles": "c1ccccc1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Mark which methylene comes from acetophenone. Count the remaining carbons required from the primary bromide.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 2",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  }
});
