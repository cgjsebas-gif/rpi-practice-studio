// Original CHEM 2260 questions. Register before orgo2.js.
StudioCourses.extend("organic-chemistry-2",{
  "diels": {
    "metadata": {
      "title": "Conjugated dienes and Diels–Alder",
      "goal": "Track allylic charge, competing addition pathways and stereochemistry in cycloadditions.",
      "note": "Draw both contributors of an allylic cation. For cycloaddition, orient the diene s-cis and preserve each partner’s face relationships. Evaluate endo preference separately."
    },
    "items": [
      {
        "key": "exam-1",
        "title": "Which diene can close?",
        "prompt": "A rigid scaffold locks a conjugated diene s-trans. A second scaffold holds an otherwise equivalent diene s-cis with both faces accessible. Which can undergo a standard thermal intermolecular Diels–Alder reaction with maleic anhydride, and why?",
        "options": [
          "Only s-trans, because the double bonds are farther apart",
          "Only s-cis, because both termini can overlap the same dienophile",
          "Both, because each diene supplies four π electrons",
          "Neither, because rotation during bond formation is obligatory"
        ],
        "correct": "B",
        "hint": "Draw the two new bonds simultaneously.",
        "setup": "Label the four diene atoms 1 through 4. Bring the two alkene carbons toward atoms 1 and 4.",
        "check": "Distinguish rotation about the central single bond from alkene E/Z geometry.",
        "steps": [
          "The s-cis arrangement brings the termini into position for simultaneous overlap on one face of the dienophile.",
          "The locked s-trans partner cannot reach that arrangement. The preorganized s-cis diene can react directly."
        ],
        "trap": "Counting six electrons checks the orbital requirement but cannot guarantee a workable geometry.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Label the four diene atoms 1 through 4. Bring the two alkene carbons toward atoms 1 and 4.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-2",
        "title": "Two clocks for butadiene",
        "prompt": "Number CH₂=CH–CH=CH₂ from left to right. One equivalent of HBr adds without peroxides, with H delivered to C1. In the standard model, which pair gives the kinetic product followed by the equilibrium major constitutional product? Ignore E/Z.",
        "options": [
          "CH₃CH=CHCH₂Br then CH₃CHBrCH=CH₂",
          "CH₃CHBrCH=CH₂ in both regimes",
          "CH₃CH₂CH=CHBr then CH₃CH=CHCH₂Br",
          "CH₃CHBrCH=CH₂ then CH₃CH=CHCH₂Br"
        ],
        "correct": "D",
        "hint": "Locate both electrophilic positions after protonation.",
        "setup": "Draw the C2 cation and shift the remaining π bond toward C2 to obtain the second contributor.",
        "check": "Compare the speed of local capture with the stability of the remaining double bond.",
        "steps": [
          "Capture at C2 gives the faster 1,2 adduct CH₃CHBrCH=CH₂ in this model.",
          "Capture at C4 gives CH₃CH=CHCH₂Br. Its more substituted internal alkene favors this 1,4 product at equilibrium."
        ],
        "trap": "A 1,4 addition leaves the double bond between C2 and C3. It does not saturate the entire chain.",
        "scheme": {
          "start": "Buta-1,3-diene",
          "above": "HBr, 1 equivalent",
          "below": "Kinetic vs equilibrium",
          "smiles": "C=CC=C"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Draw the C2 cation and shift the remaining π bond toward C2 to obtain the second contributor.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-3",
        "title": "Resonance or rearrangement?",
        "prompt": "Isoprene is CH₂=C(CH₃)–CH=CH₂, numbered left to right along the four-carbon chain. After protonation at C1, which description gives the two principal allylic contributors and the product of bromide capture at C4?",
        "options": [
          "Tertiary C2 and primary C4. Product (CH₃)₂C=CHCH₂Br",
          "Secondary C2 and secondary C3. Product (CH₃)₂CBrCH=CH₂",
          "Tertiary C2 and primary C4. Product (CH₃)₂CBrCH=CH₂",
          "Primary C1 and tertiary C3. Product BrCH₂CH(CH₃)CH=CH₂"
        ],
        "correct": "A",
        "hint": "Count the carbon neighbors of each charged center.",
        "setup": "Add H at the designated end, keeping the methyl branch fixed. Move only π electrons.",
        "check": "A positive charge at C4 requires a double bond one position closer to C1.",
        "steps": [
          "C2 is bonded to two methyl groups and C3, so its cation is tertiary. Moving the C3=C4 pair to C2–C3 puts the charge at primary C4.",
          "Bromide capture there produces (CH₃)₂C=CHCH₂Br without changing the carbon skeleton."
        ],
        "trap": "Capture at the more substituted cation site would give the 1,2 adduct, but the question specifies C4.",
        "scheme": {
          "start": "2-Methylbuta-1,3-diene",
          "above": "H⁺ at C1",
          "below": "Br⁻ capture at C4",
          "smiles": "C=C(C)C=C"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Add H at the designated end, keeping the methyl branch fixed. Move only π electrons.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-4",
        "title": "Matching orbital partners",
        "prompt": "Compare normal electron-demand Diels–Alder reactions at the same temperature. Assume similar steric access and s-cis populations. Which change to butadiene plus ethene most strongly narrows the diene HOMO–dienophile LUMO gap?",
        "options": [
          "Add a cyano group to the diene and a methoxy group to ethene",
          "Add methoxy groups to both partners",
          "Use 2-methoxybuta-1,3-diene and acrylonitrile",
          "Use 2-cyanobuta-1,3-diene and acrylonitrile"
        ],
        "correct": "C",
        "hint": "Identify the donor orbital and the acceptor orbital.",
        "setup": "Draw the two energy levels. Decide which should move up and which should move down.",
        "check": "Apply the effects of a conjugated alkoxy group and a nitrile separately.",
        "steps": [
          "A conjugated methoxy substituent donates electron density and raises the diene HOMO.",
          "The nitrile lowers the alkene LUMO. Combining those changes gives the smallest specified gap."
        ],
        "trap": "Reversing the donor and acceptor can favor inverse demand, which uses a different orbital pair.",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Draw the two energy levels. Decide which should move up and which should move down.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-5",
        "title": "A stereochemical audit",
        "prompt": "Cyclopentadiene reacts separately with dimethyl maleate (Z) and dimethyl fumarate (E). Assume a concerted pathway, no epimerization and the usual kinetic endo preference for the cis diester. Which assignments fit both norbornene products?",
        "options": [
          "Maleate gives cis exo,exo as major. Fumarate gives trans endo,exo.",
          "Maleate gives cis endo,endo as major. Fumarate gives trans endo,exo.",
          "Both give cis endo,endo because both ester groups withdraw electrons.",
          "Maleate gives trans endo,exo. Fumarate gives cis exo,exo."
        ],
        "correct": "B",
        "hint": "First preserve the alkene geometry. Apply approach preferences second.",
        "setup": "Place each pair of ester groups on the same or opposite faces of the two former alkene carbons.",
        "check": "Check whether both ester groups can point toward the longer unsaturated bridge at once.",
        "steps": [
          "Suprafacial addition keeps maleate’s two ester groups cis. The stated kinetic preference selects the endo,endo arrangement.",
          "Fumarate retains its trans relationship. One ester must point endo and the other exo regardless of the face of approach."
        ],
        "trap": "Endo preference cannot turn a trans dienophile into a cis pair of substituents.",
        "scheme": {
          "start": "Cyclopentadiene",
          "above": "Maleate or fumarate",
          "below": "Thermal cycloaddition",
          "smiles": "C1=CC=CC1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Place each pair of ester groups on the same or opposite faces of the two former alkene carbons.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "aromatic": {
    "metadata": {
      "title": "Aromaticity and spectral identification",
      "goal": "Resolve orbital participation and combine spectral constraints to identify aromatic structures.",
      "note": "Check planarity and continuous p overlap before counting electrons. Use mass and unsaturation to limit structures, then check carbon environments, proton integrals and IR bands together."
    },
    "items": [
      {
        "key": "exam-1",
        "title": "Two nitrogen budgets",
        "prompt": "In neutral imidazole, one nitrogen bears H and the other forms a C=N bond. Which lone pair participates in the aromatic sextet, and where does protonation normally occur to retain aromaticity?",
        "options": [
          "Both pairs contribute. Protonation occurs at N–H.",
          "Neither pair contributes. Protonation occurs at the imine nitrogen.",
          "The imine nitrogen contributes its pair. Protonation occurs at N–H.",
          "The N–H nitrogen contributes its pair. Protonation occurs at the imine nitrogen."
        ],
        "correct": "D",
        "hint": "Distinguish an in-plane lone pair from a p-orbital pair.",
        "setup": "Count the electrons supplied by two ring double bonds before assigning either lone pair.",
        "check": "Ask which nitrogen can accept a proton without removing electrons from the cyclic π system.",
        "steps": [
          "The two π bonds supply four electrons. The pyrrole-like N–H supplies two more through its p orbital.",
          "The pyridine-like imine nitrogen has an in-plane lone pair available for protonation, leaving the six-electron loop intact."
        ],
        "trap": "A nitrogen already contributing one electron through a π bond does not also donate its in-plane pair.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Count the electrons supplied by two ring double bonds before assigning either lone pair.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-2",
        "title": "Orbital occupancy from a pentagon",
        "prompt": "Construct a Frost circle for an ideal regular planar five-carbon ring with one vertex down. Which description fits the cyclopentadienyl anion and the formally planar, fully conjugated cation in the elementary Hückel model?",
        "options": [
          "The anion has three filled bonding orbitals. The cation has a partially filled degenerate pair and is classified as antiaromatic.",
          "Both have three filled bonding orbitals because both retain two double bonds.",
          "The anion puts two electrons into antibonding orbitals. The cation is closed-shell aromatic.",
          "The cation is nonaromatic because a vacant p orbital breaks conjugation."
        ],
        "correct": "A",
        "hint": "Each vertex gives one π orbital energy.",
        "setup": "Place two electrons in the lowest level, then fill the next degenerate pair for each ion.",
        "check": "An empty p orbital and a missing p orbital have different consequences.",
        "steps": [
          "The lowest vertex and the next two equal-height vertices lie below the center. Six electrons in the anion fill all three bonding orbitals.",
          "The four-electron cation has two electrons left for the degenerate pair after the lowest orbital fills. It satisfies the planar conjugated 4n criterion in this model."
        ],
        "trap": "A positive carbon can retain an empty p orbital. The real ion may distort or change spin, which the idealized question excludes.",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Place two electrons in the lowest level, then fill the next degenerate pair for each ion.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-3",
        "title": "When eight electrons are harmless",
        "prompt": "Classify the tropylium cation C₇H₇⁺, ordinary tub-shaped cyclooctatetraene, and a hypothetical planar, fully conjugated cyclooctatetraene in that order using the conventional ground-state electron-counting rules.",
        "options": [
          "Aromatic, antiaromatic, antiaromatic",
          "Nonaromatic, aromatic, antiaromatic",
          "Aromatic, nonaromatic, antiaromatic",
          "Antiaromatic, nonaromatic, aromatic"
        ],
        "correct": "C",
        "hint": "Test continuous planar overlap before applying an electron count.",
        "setup": "Count the π bonds in the seven-membered cation and compare the two geometries of the eight-membered ring.",
        "check": "A ring may avoid destabilization by leaving the plane.",
        "steps": [
          "Tropylium has six delocalized electrons and a vacant p orbital at the formal cation site, giving an aromatic loop.",
          "The tub lacks the requisite planar overlap and is nonaromatic. Forcing an eight-electron fully conjugated planar loop gives the antiaromatic 4n case."
        ],
        "trap": "Assigning antiaromaticity to the tub from electron count alone ignores its geometry.",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Count the π bonds in the seven-membered cation and compare the two geometries of the eight-membered ring.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-4",
        "title": "An oxygen with two possible addresses",
        "prompt": "An unknown C₈H₈O has an EI molecular ion at m/z 120, strong IR absorption near 1685 cm⁻¹, and no aldehyde C–H bands. The ¹H NMR shows 5H aromatic and a 3H singlet at δ 2.60. The ¹³C NMR has six signals, including δ 198. Which compound fits?",
        "options": [
          "4-Methylbenzaldehyde",
          "Acetophenone, C₆H₅COCH₃",
          "Phenylacetaldehyde, C₆H₅CH₂CHO",
          "2-Methylbenzaldehyde"
        ],
        "correct": "B",
        "hint": "The molecular ion permits several isomers. Use the proton integrals to separate them.",
        "setup": "Account for five degrees of unsaturation and determine the substitution count on the ring.",
        "check": "Check the carbonyl carbon and the environment giving a methyl singlet.",
        "steps": [
          "A monosubstituted phenyl ring accounts for five protons and four distinct aromatic carbon environments. The IR and δ 198 carbon indicate a conjugated carbonyl.",
          "A methyl next to that carbonyl explains the singlet. Acetophenone gives four ring signals plus the carbonyl and methyl, six in total."
        ],
        "trap": "Methylbenzaldehydes also have the correct mass, but each requires an aldehyde proton and only four aromatic protons.",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Account for five degrees of unsaturation and determine the substitution count on the ring.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-5",
        "title": "A brominated unknown",
        "prompt": "An EI molecular-ion pair at m/z 214 and 216 has nearly equal intensities. The molecular formula is C₈H₇BrO₂. IR shows a strong band near 1725 cm⁻¹ with no broad O–H. The ¹H spectrum shows two apparent doublets of 2H each and a 3H singlet at δ 3.92. Six ¹³C signals include δ 166 and 52. Identify the structure.",
        "options": [
          "Methyl 3-bromobenzoate",
          "4-Bromophenyl acetate, BrC₆H₄OCOCH₃",
          "4-Bromophenylacetic acid, BrC₆H₄CH₂CO₂H",
          "Methyl 4-bromobenzoate"
        ],
        "correct": "D",
        "hint": "Separate evidence for a halogen, ring symmetry and ester connectivity.",
        "setup": "Count unique ring carbons for each substitution pattern. Compare an O-bound methyl with an acetyl methyl.",
        "check": "Check which candidate explains both methyl shifts as well as the carbon count.",
        "steps": [
          "The isotope pair supports one Br. Four aromatic protons in two equal sets and four distinct ring carbons favor a para-disubstituted benzene.",
          "The ester carbonyl and the paired δ 3.92 and 52 signals require OCH₃. Methyl 4-bromobenzoate supplies that group and six total carbon environments."
        ],
        "trap": "The para phenyl acetate has the same mass and symmetry, but its COCH₃ group would resonate near δ 2 in the proton spectrum.",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Count unique ring carbons for each substitution pattern. Compare an O-bound methyl with an acetyl methyl.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "eas": {
    "metadata": {
      "title": "Electrophilic aromatic substitution",
      "goal": "Predict regioselectivity and choose a substitution order compatible with the ring electronics.",
      "note": "Map each director separately. Halogens deactivate yet direct ortho and para. Acylium ions avoid ordinary alkyl shifts, and carbonyl reduction can change subsequent directing effects."
    },
    "items": [
      {
        "key": "exam-1",
        "title": "Rate and orientation",
        "prompt": "Compare mononitration of chlorobenzene with benzene under the same conditions. Which pair describes the relative rate and the favored substitution positions on chlorobenzene?",
        "options": [
          "Faster, ortho and para",
          "Slower, meta",
          "Slower, ortho and para",
          "Faster, meta"
        ],
        "correct": "C",
        "hint": "Separate overall electron withdrawal from local resonance stabilization.",
        "setup": "Compare chlorine’s inductive effect with lone-pair donation into each possible σ complex.",
        "check": "Look for a resonance form with positive charge on the carbon bearing chlorine.",
        "steps": [
          "Chlorine withdraws electron density inductively, slowing substitution relative to benzene.",
          "For ortho and para attack, chlorine can donate a lone pair into the cationic ring in an additional resonance contributor. These sites are favored."
        ],
        "trap": "A deactivator need not direct meta. Rate and orientation measure different comparisons.",
        "scheme": {
          "start": "Chlorobenzene",
          "above": "HNO₃, H₂SO₄",
          "below": "Mononitration",
          "smiles": "Clc1ccccc1"
        },
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Compare chlorine’s inductive effect with lone-pair donation into each possible σ complex.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-2",
        "title": "Competing directors on one ring",
        "prompt": "Number 4-methylanisole with OCH₃ at C1 and CH₃ at C4. With one equivalent of Br₂ under nonradical conditions favoring ring substitution, which product class dominates?",
        "options": [
          "Substitution at C2 or its equivalent C6",
          "Substitution at C3 or its equivalent C5",
          "Replacement of a benzylic H to give CH₂Br",
          "Replacement of the para methyl group by Br"
        ],
        "correct": "A",
        "hint": "The two para sites are already occupied.",
        "setup": "Mark the open ortho positions of each substituent separately.",
        "check": "Compare oxygen lone-pair donation with methyl hyperconjugation.",
        "steps": [
          "Methoxy directs toward C2/C6, whereas methyl favors C3/C5. Those pairs are individually symmetry-equivalent.",
          "The stronger resonance donor is methoxy, so attack at C2/C6 is favored and gives one constitutional product."
        ],
        "trap": "Benzylic bromination requires a different reaction pathway from the specified electrophilic ring substitution.",
        "scheme": {
          "start": "4-Methylanisole",
          "above": "Br₂, no radical initiator",
          "below": "Ring monobromination",
          "smiles": "COc1ccc(C)cc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Mark the open ortho positions of each substituent separately.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-3",
        "title": "Preserving a three-carbon chain",
        "prompt": "Which route from benzene most reliably gives n-propylbenzene while avoiding both skeletal rearrangement and repeated Friedel–Crafts substitution? Assume normal workups.",
        "options": [
          "1-Chloropropane and AlCl₃ directly",
          "Propanoyl chloride and AlCl₃, then NaBH₄ only",
          "Acetyl chloride and AlCl₃, then Zn(Hg) and HCl",
          "Propanoyl chloride and AlCl₃, then Zn(Hg) and HCl"
        ],
        "correct": "D",
        "hint": "Count the acyl carbon as part of the final alkyl chain.",
        "setup": "Draw the aryl ketone after acylation. Determine which reduction replaces C=O by CH₂.",
        "check": "Check whether the first substituent activates or deactivates the ring toward a second substitution.",
        "steps": [
          "Propanoylation installs C₆H₅COCH₂CH₃ through an acylium electrophile. The ketone deactivates the product ring and preserves connectivity.",
          "Clemmensen reduction removes the carbonyl oxygen, giving C₆H₅CH₂CH₂CH₃."
        ],
        "trap": "Direct propylation can rearrange to an isopropyl electrophile. NaBH₄ alone would stop at an alcohol.",
        "scheme": {
          "start": "Benzene",
          "above": "Choose a two-stage route",
          "below": "Target C₆H₅CH₂CH₂CH₃",
          "smiles": "c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Draw the aryl ketone after acylation. Determine which reduction replaces C=O by CH₂.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-4",
        "title": "Timing a nitration",
        "prompt": "The target is 3-nitroacetophenone from benzene. Which order gives the target as the major ring isomer without requiring Friedel–Crafts substitution on a strongly deactivated ring?",
        "options": [
          "Nitrate first, then use CH₃COCl and AlCl₃",
          "Acetylate first, then nitrate the isolated ketone",
          "Install ethyl, nitrate, then oxidize the side chain fully with hot permanganate",
          "Acetylate, reduce C=O to CH₂, then nitrate"
        ],
        "correct": "B",
        "hint": "Compare the directing effects before and after reducing a ketone.",
        "setup": "Write the functional group actually attached to the ring at the moment of nitration.",
        "check": "Check whether the substrate can undergo the first carbon–carbon bond formation.",
        "steps": [
          "Acetylation of benzene gives acetophenone. Its ring-bound carbonyl withdraws electron density and directs incoming electrophiles meta.",
          "Nitration therefore favors the 3-isomer. Nitrating first would give nitrobenzene, a poor substrate for Friedel–Crafts acylation."
        ],
        "trap": "A nitro group points toward the desired meta site but deactivates the ring too strongly for the proposed second step.",
        "scheme": {
          "start": "Benzene",
          "above": "Acetylation and nitration",
          "below": "Choose the order",
          "smiles": "c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Write the functional group actually attached to the ring at the moment of nitration.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-5",
        "title": "A director that changes jobs",
        "prompt": "Starting from benzene, select a route to 1-bromo-3-propylbenzene as the major regioisomer. Assume standard, separate workups and that Wolff–Kishner reduction leaves the aryl bromide intact.",
        "options": [
          "Propanoylate, perform Wolff–Kishner reduction, then brominate the ring",
          "Brominate, propanoylate, then perform Wolff–Kishner reduction",
          "Propanoylate, brominate the ring, then perform Wolff–Kishner reduction",
          "Acetylate, brominate the ring, then perform Wolff–Kishner reduction"
        ],
        "correct": "C",
        "hint": "Work backward from the ring substitution pattern and side-chain length.",
        "setup": "Use Br₂ with FeBr₃ for ring bromination and an acyl chloride with AlCl₃ for acylation. Mark the directing group present at each stage.",
        "check": "Count all side-chain carbons after converting the ketone to a methylene.",
        "steps": [
          "Propanoylation installs –COCH₂CH₃. This group directs bromination meta, giving the required relative positions.",
          "Hydrazine and strong base with heat convert –COCH₂CH₃ to –CH₂CH₂CH₃ while retaining the ring pattern."
        ],
        "trap": "Reducing first converts a meta-directing acyl group into an ortho/para-directing alkyl group.",
        "scheme": {
          "start": "Benzene",
          "above": "Order three transformations",
          "below": "Target meta-Br and n-propyl",
          "smiles": "c1ccccc1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Use Br₂ with FeBr₃ for ring bromination and an acyl chloride with AlCl₃ for acylation. Mark the directing group present at each stage.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "nas": {
    "metadata": {
      "title": "Nucleophilic aromatic substitution and diazonium chemistry",
      "goal": "Distinguish addition–elimination, benzyne capture and replacement of a diazonium group.",
      "note": "Check for a resonance acceptor ortho or para to the leaving group. For a benzyne, locate an adjacent hydrogen and trace both attack sites. Diazotization enables substitution at the former amino position."
    },
    "items": [
      {
        "key": "exam-1",
        "title": "Where can the charge go?",
        "prompt": "Which substrate most readily gives an aryl methyl ether with methoxide by classical addition–elimination under comparable conditions, without benzyne formation?",
        "options": [
          "1-Fluoro-4-nitrobenzene",
          "1-Fluoro-3-nitrobenzene",
          "Fluorobenzene",
          "1-Fluoro-4-methoxybenzene"
        ],
        "correct": "A",
        "hint": "Locate the negative charge after ipso attack.",
        "setup": "Draw contributors placing negative charge ortho and para to the attacked carbon.",
        "check": "An electron-withdrawing substituent must be positioned to accept charge by resonance.",
        "steps": [
          "In the para nitro substrate, addition puts anionic character on the carbon carrying NO₂ in one contributor.",
          "The charge can spread onto oxygen, stabilizing the Meisenheimer intermediate. Fluoride loss then restores aromaticity."
        ],
        "trap": "Meta nitro withdraws inductively but lacks the same direct resonance pathway.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Draw contributors placing negative charge ortho and para to the attacked carbon.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-2",
        "title": "Tracing an isotope through benzyne",
        "prompt": "Chlorobenzene has a ¹³C label only at the chlorine-bearing carbon. It reacts with NaNH₂ in liquid NH₃ by elimination–addition. Ignoring isotope effects, where is the label relative to NH₂ in the resulting aniline?",
        "options": [
          "Exclusively at the amino-bearing carbon",
          "Equally at the meta and para positions",
          "Exclusively at an ortho carbon",
          "Approximately equally at the amino-bearing carbon and an ortho carbon"
        ],
        "correct": "D",
        "hint": "Track the labeled carbon itself while changing bonds.",
        "setup": "Remove chloride and an adjacent hydrogen. Place the label at one end of the new benzyne bond.",
        "check": "Compare addition at the labeled and unlabeled ends of an otherwise symmetric intermediate.",
        "steps": [
          "Amide attack at the labeled end puts NH₂ directly on ¹³C after protonation.",
          "Attack at the other end leaves ¹³C adjacent to NH₂. Equivalent benzyne ends give approximately equal amounts when isotope effects are neglected."
        ],
        "trap": "Direct ipso substitution would preserve only one label position. Elimination–addition creates a second attachment site.",
        "scheme": {
          "start": "1-¹³C-chlorobenzene",
          "above": "NaNH₂, liquid NH₃",
          "below": "Then protonation",
          "smiles": "[13c]1(Cl)ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Remove chloride and an adjacent hydrogen. Place the label at one end of the new benzyne bond.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-3",
        "title": "A blocked ortho position",
        "prompt": "Use the original numbering of 1-bromo-2-methylbenzene. Under a benzyne mechanism with NaNH₂ in NH₃, which distinct toluidines can result from capture at the two ends? Ignore relative amounts.",
        "options": [
          "2- and 4-methylaniline",
          "2- and 3-methylaniline",
          "Only 2-methylaniline",
          "3- and 4-methylaniline"
        ],
        "correct": "B",
        "hint": "Locate the removable ring hydrogens adjacent to bromine.",
        "setup": "Mark original C1, C2 and C6. Only a ring carbon bearing H can participate in the elimination specified.",
        "check": "Place NH₂ at each end separately and renumber each product from NH₂.",
        "steps": [
          "C2 bears methyl and lacks a ring H, so elimination produces the C1–C6 aryne.",
          "Attack at C1 gives 2-methylaniline. Attack at C6 puts NH₂ meta to the methyl at original C2, giving 3-methylaniline."
        ],
        "trap": "The methyl hydrogens do not substitute for the missing ortho ring hydrogen in benzyne formation.",
        "scheme": {
          "start": "1-Bromo-2-methylbenzene",
          "above": "NaNH₂, NH₃",
          "below": "Elimination–addition",
          "smiles": "Brc1ccccc1C"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Mark original C1, C2 and C6. Only a ring carbon bearing H can participate in the elimination specified.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-4",
        "title": "Four exits from one intermediate",
        "prompt": "Prepare four portions of benzenediazonium salt from aniline with cold nitrous acid. Compare (i) thermal decomposition of the tetrafluoroborate, (ii) CuCN, (iii) warm water and (iv) H₃PO₂. Which groups replace N₂⁺, in order?",
        "options": [
          "F, NC through nitrogen, OH, H",
          "H, CN, OH, F",
          "F, CN through carbon, OH, H",
          "F, CN through carbon, H, OH"
        ],
        "correct": "C",
        "hint": "Track the bond formed at the aromatic carbon in each case.",
        "setup": "Separate the fluorination and copper-mediated reactions from hydrolysis and reductive removal.",
        "check": "Distinguish the connectivity of a nitrile from an isocyanide.",
        "steps": [
          "The Balz–Schiemann reaction gives fluorobenzene. CuCN replaces the diazonium group with carbon-bound CN to give benzonitrile.",
          "Warm water gives phenol, while hypophosphorous acid replaces the group by hydrogen to give benzene."
        ],
        "trap": "Cyanide is ambident, but the Sandmeyer cyanation product is Ar–C≡N, not Ar–N≡C.",
        "scheme": {
          "start": "Aniline",
          "above": "NaNO₂, aqueous acid, 0–5 °C",
          "below": "Compare four substitutions",
          "smiles": "Nc1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Separate the fluorination and copper-mediated reactions from hydrolysis and reductive removal.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-5",
        "title": "Add one carbon at a fixed site",
        "prompt": "From 4-methylaniline, prepare 4-methylbenzoic acid while retaining the original methyl group. After diazotization at 0–5 °C, which sequence works and where does the acid carbon come from?",
        "options": [
          "CuCN, then aqueous acid and heat. The acid carbon comes from cyanide.",
          "Warm water, then hot permanganate. The acid carbon comes from the original methyl.",
          "H₃PO₂, then hot permanganate. The acid carbon comes from the original methyl.",
          "CuCl, then aqueous hydroxide alone. The acid carbon comes from the former amino-bearing ring carbon."
        ],
        "correct": "A",
        "hint": "Compare the number of carbon atoms in the starting material and target.",
        "setup": "Mark the carbon bonded to nitrogen and the separate para methyl carbon. Identify the step that adds a carbon at the first position.",
        "check": "Trace the carbon of the functional group through hydrolysis.",
        "steps": [
          "The target has eight carbons and the starting arene has seven. CuCN installs a nitrile at the former amino site, giving 4-methylbenzonitrile.",
          "Hydrolysis converts the nitrile carbon to the carboxyl carbon. The original methyl remains para to it."
        ],
        "trap": "Oxidizing the benzylic methyl consumes the group that the synthesis must retain.",
        "scheme": {
          "start": "4-Methylaniline",
          "above": "1. Diazotization",
          "below": "2. Choose the conversion",
          "smiles": "Cc1ccc(N)cc1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Mark the carbon bonded to nitrogen and the separate para methyl carbon. Identify the step that adds a carbon at the first position.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  },
  "carbonyl": {
    "metadata": {
      "title": "Aldehydes and ketones",
      "goal": "Predict carbonyl additions, condensations, olefinations and selective functional-group changes.",
      "note": "Compare steric and electronic effects first. Track which group is protected, which carbon becomes a new alkene carbon and which group migrates during oxidation."
    },
    "items": [
      {
        "key": "exam-1",
        "title": "Competing hydrate equilibria",
        "prompt": "Which carbonyl should have the largest equilibrium fraction of geminal diol in water at the same temperature? Consider only reversible hydration of the monomer.",
        "options": [
          "Propanone",
          "2,2,2-Trichloroethanal",
          "Ethanal",
          "3,3-Dimethylbutan-2-one"
        ],
        "correct": "B",
        "hint": "Water adds to the electrophilic carbonyl carbon.",
        "setup": "Compare electron withdrawal adjacent to the carbonyl and crowding in the tetrahedral product.",
        "check": "Separate the effect of chlorine on the adjacent carbon from that of an alkyl substituent.",
        "steps": [
          "The CCl₃ group withdraws strongly by induction, making the aldehyde carbon especially electrophilic.",
          "Hydration is strongly favored for CCl₃CHO, giving chloral hydrate. The alkyl ketones have more crowding and electron donation."
        ],
        "trap": "Choosing the smallest molecule alone misses the strong inductive effect of three chlorines.",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Compare electron withdrawal adjacent to the carbonyl and crowding in the tetrahedral product.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-2",
        "title": "Two nitrogen nucleophiles",
        "prompt": "Cyclohexanone reacts separately with methylamine and dimethylamine under mildly acidic conditions with water removal. After neutral workup, which products form in that order?",
        "options": [
          "Two enamines because the ketone has α hydrogens",
          "Two neutral imines, each with a C=N bond",
          "An N-methyl imine, then a ring enamine bearing N(CH₃)₂",
          "An enamine bearing NHCH₃, then a neutral C=N(CH₃)₂ imine"
        ],
        "correct": "C",
        "hint": "Count the nitrogen substituents after dehydration.",
        "setup": "Draw the two iminium intermediates and mark removable N–H and α-C–H protons.",
        "check": "Check the formal charge of a nitrogen with four total bond orders.",
        "steps": [
          "The primary amine gives an iminium ion with an N–H bond. Deprotonation there yields a neutral N-methyl imine.",
          "The secondary amine gives an iminium ion with no N–H. Removing an α proton moves the π bond into the ring and gives an enamine."
        ],
        "trap": "A nitrogen double-bonded to carbon and bonded to two methyl groups would remain positively charged.",
        "scheme": {
          "start": "Cyclohexanone",
          "above": "CH₃NH₂ or (CH₃)₂NH",
          "below": "Catalytic acid, remove water",
          "smiles": "O=C1CCCCC1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Draw the two iminium intermediates and mark removable N–H and α-C–H protons.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-3",
        "title": "Two ways to replace oxygen",
        "prompt": "Benzaldehyde undergoes two separate olefinations. Route I uses Ph₃P=CH₂. Route II uses the anion of (EtO)₂P(O)CH₂CO₂Et under standard E-selective Horner–Wadsworth–Emmons conditions. Which pair results?",
        "options": [
          "Styrene and ethyl (E)-cinnamate",
          "Ethylbenzene and ethyl (E)-cinnamate",
          "Styrene and (E)-1-phenylprop-1-ene",
          "Styrene and ethyl (Z)-cinnamate"
        ],
        "correct": "A",
        "hint": "Identify the carbon supplied by each phosphorus reagent.",
        "setup": "Keep Ph and H attached to the former aldehyde carbon. Draw a double bond to the incoming carbon.",
        "check": "Check which substituent stays attached to the phosphonate-derived carbon.",
        "steps": [
          "Wittig methylenation gives PhCH=CH₂, which has no E/Z designation.",
          "The phosphonate contributes CHCO₂Et. The specified conditions favor PhCH=CHCO₂Et with phenyl and ester on opposite sides."
        ],
        "trap": "Applying an unstabilized Wittig stereochemical preference to the stabilized phosphonate reverses the major geometry.",
        "scheme": {
          "start": "Benzaldehyde",
          "above": "I. Ph₃P=CH₂",
          "below": "II. Stabilized phosphonate anion",
          "smiles": "O=Cc1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Keep Ph and H attached to the former aldehyde carbon. Draw a double bond to the incoming carbon.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-4",
        "title": "Which side receives oxygen?",
        "prompt": "Acetophenone undergoes Baeyer–Villiger oxidation with a peracid. Identify the major ester and the pair obtained upon complete hydrolysis with acidic workup.",
        "options": [
          "Methyl benzoate, then benzoic acid and methanol",
          "Methyl benzoate, then phenol and acetic acid",
          "Phenyl acetate, then benzoic acid and methanol",
          "Phenyl acetate, then phenol and acetic acid"
        ],
        "correct": "D",
        "hint": "The migrating group ends up bonded to the inserted oxygen.",
        "setup": "Label the original ketone carbon and compare phenyl migration with methyl migration.",
        "check": "Locate the acyl side of the ester before splitting it into hydrolysis products.",
        "steps": [
          "Phenyl migrates preferentially to methyl in this substrate. Oxygen inserts between phenyl and the original carbonyl carbon, forming CH₃COOPh.",
          "Hydrolysis gives CH₃CO₂H from the acyl side and PhOH from the phenoxy side."
        ],
        "trap": "Methyl benzoate would require migration of methyl instead of phenyl.",
        "scheme": {
          "start": "Acetophenone",
          "above": "1. Peracid",
          "below": "2. Hydrolysis and acidic workup",
          "smiles": "CC(=O)c1ccccc1"
        },
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Label the original ketone carbon and compare phenyl migration with methyl migration.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      },
      {
        "key": "exam-5",
        "title": "Protect, add, then reduce",
        "prompt": "A benzene ring bears para –CHO and –COCH₃ groups. Isolate the derivative in which only the aldehyde is protected as a cyclic ethylene acetal. Treat with EtMgBr, quench, then hydrolyze the acetal under mild conditions without dehydration. Finally add NaBH₄ and work up. Which pair remains at the original aldehyde and ketone sites, respectively? Ignore enantiomer ratios.",
        "options": [
          "–CH₂OH and –C(OH)(CH₃)CH₂CH₃",
          "–CHO and –C(OH)(CH₃)CH₂CH₃",
          "–CH(OH)CH₂CH₃ and –CH(OH)CH₃",
          "–CH₂OH and –CH(OH)CH₃"
        ],
        "correct": "A",
        "hint": "Track the two sites in separate columns through all four operations.",
        "setup": "At each stage circle only the free carbonyl groups. Mark the stage in which new carbon atoms can enter.",
        "check": "Compare the number of carbon substituents on each final alcohol carbon.",
        "steps": [
          "The acetal survives the Grignard step. Ethyl adds to the ketone and quenching gives the tertiary alcohol –C(OH)(CH₃)CH₂CH₃.",
          "Mild hydrolysis restores –CHO. NaBH₄ now reduces that aldehyde to –CH₂OH while the existing tertiary alcohol remains unchanged."
        ],
        "trap": "Stopping after deprotection leaves an aldehyde and ignores the final hydride step.",
        "scheme": {
          "start": "Protected 4-acetylbenzaldehyde",
          "above": "1. EtMgBr, then quench",
          "below": "2. Hydrolysis   3. NaBH₄, workup",
          "smiles": "CC(=O)c1ccc(C2OCCO2)cc1"
        },
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "At each stage circle only the free carbonyl groups. Mark the stage in which new carbon atoms can enter.",
        "sourceTag": "CHEM 2260 · Original practice · Engineering set 1",
        "source": "Original practice based on the supplied CHEM 2260 topic outline. University exam formats and open organic chemistry references informed the design. No past exam item reproduced."
      }
    ]
  }
});
