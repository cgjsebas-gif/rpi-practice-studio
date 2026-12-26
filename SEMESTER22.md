# Semester 22 release audit

## Findings and changes
- High impact — links to questions outside an unfinished session could replace the active ID. Check membership before changing it. Reject inherited course names, inconsistent course/topic links and retired questions. Show the dashboard for unavailable routes.
- High impact — empty restores could replace progress. Reject empty input, retain unrelated domains in legacy backups, and normalize new preferences and timed drafts.
- Interaction — guard nested editors, summaries and IME composition. Deduplicate history renders. Restore heading focus on navigation. Unify local cache versions and remove boot-only listeners on successful mount.
- Persistence — save per-question Physics checks, builder settings, converter inputs, reference searches and Orbitarium filters alongside notes, drafts, assignments, skills and reward history.
- Display — bound formula and table overflow. Use themed structure drawings and reaction schemes. Keep pixel fonts confined to the Orbitarium display elements.

## Course extension
Register a module after course-registry.js and before scope.js. Use unique stable slug, unit and item keys. Course registration creates questions and hubs before scope builds its indexes. The router, filters, session builder, study engine and review missions use the shared collection. Choose the math or chemistry tool family. For each four-choice item supply one letter key, guidance, calculation check, reasoning steps and a trap. Notes use inline dollar-delimited math with fractions, roots, sums, integrals, limits and scripts. Unsupported syntax falls back to escaped text. No external math dependency is required for these courses.

The 20 starter exercises are original simulations based on the requested topic outline. No official exam alignment is claimed. Background reading includes [OpenStax Calculus Volume 2](https://openstax.org/details/books/calculus-volume-2) and [OpenStax Organic Chemistry, conjugate addition](https://openstax.org/books/organic-chemistry/pages/19-13-conjugate-nucleophilic-addition-to-a-b-unsaturated-aldehydes-and-ketones).

## Verification
All 17 local Node suites passed. The expanded app-flow suite checks 20 questions, 80 choices, topic membership, routing and shortcut guards. The local Chrome regression used disposable profiles with remote fonts stubbed. It covered 13 routes at 375px, standalone molecule editor checks, the mechanism dialog, 20 hub examples, wrong answers, reveal gates, reload, backup export and reimport, assignments, review and desktop filtering. No console errors in those runs. It did not exercise live Google authorization or remote Physics archive downloads.
