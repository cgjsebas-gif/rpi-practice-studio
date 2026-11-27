/* Reproducible, version-pinned UI adapter for openchemlib@9.26.0.
 * Usage: node patch-openchemlib.cjs original/debug.js patched.js
 * Bundle patched.js with esbuild --bundle --format=iife --global-name=OCL --minify.
 * Chemical graph, valence and grading algorithms are unchanged.
 */
const fs = require("node:fs");
let source = fs.readFileSync(process.argv[2], "utf8");
function replace(from, to) {
  if (!source.includes(from))
    throw Error("OpenChemLib adapter anchor changed: " + from.slice(0, 80));
  source = source.replace(from, to);
}
replace(
  "var DrawContext = class {",
  `function studioColor(name, fallback) {
  if (typeof document === "undefined") return fallback;
  const color = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? parseInt(color.slice(1), 16) : fallback;
}
var DrawContext = class {`,
);
replace(
  "getBackgroundRGB() {\n    return 16777215;\n  }\n  getForegroundRGB() {\n    return 0;",
  'getBackgroundRGB() {\n    return studioColor("--molecule-paper", 16777215);\n  }\n  getForegroundRGB() {\n    return studioColor("--molecule-ink", 0);',
);
replace(
  "isDarkBackground() {\n    return false;",
  "isDarkBackground() {\n    return this.getBackgroundRGB() !== 16777215;",
);
replace(
  '    backgroundColor: "white",',
  '    backgroundColor: "var(--molecule-paper, white)",',
);
replace(
  "  shadowRoot.append(editorContainer);",
  '  editorContainer.style.minWidth = "0";\n  editorContainer.style.flex = "1 1 0";\n  shadowRoot.append(editorContainer);',
);
replace(
  "  uiHelper.setEditorArea(editorArea);",
  `  uiHelper.setEditorArea(editorArea);
  if (options.studioUI) {
    toolbarCanvas.style.display = "none";
    const area = editorArea.getGenericEditorArea();
    area.mStudioStableView = true;
    area.setDisplayMode(1024 | 4096 | 536870912);
  }`,
);
replace(
  "    getMode() {\n      this.#checkNotDestroyed();",
  `    studioTool(tool) {
      this.#checkNotDestroyed();
      const area = this.#editorArea.getGenericEditorArea();
      if ([1, 17].includes(tool)) area.buttonPressed(tool);
      else this.#editorArea.toolChanged(tool);
    }
    studioNumbers(show) {
      this.#checkNotDestroyed();
      this.#editorArea.getGenericEditorArea().setDisplayMode(1024 | 4096 | 536870912 | (show ? 2 : 0));
    }
    studioRefresh() {
      this.#checkNotDestroyed();
      this.#editorArea.getGenericEditorArea().update(1);
    }
    studioFit() {
      this.#checkNotDestroyed();
      const area = this.#editorArea.getGenericEditorArea();
      area.mStudioFitRequested = true;
      area.update(3);
    }
    studioZoom(factor) {
      this.#checkNotDestroyed();
      const area = this.#editorArea.getGenericEditorArea();
      const mol = this.getMolecule();
      for (let i = 0; i < mol.getAllAtoms(); i++) {
        mol.setAtomX(i, area.mWidth / 2 + (mol.getAtomX(i) - area.mWidth / 2) * factor);
        mol.setAtomY(i, area.mHeight / 2 + (mol.getAtomY(i) - area.mHeight / 2) * factor);
      }
      area.update(1);
    }
    getMode() {
      this.#checkNotDestroyed();`,
);
replace(
  "        case 3:\n          t1 = this.mDepictor.updateCoords_0",
  `        case 3:
          if (this.mStudioStableView && !this.mStudioFitRequested) break;
          this.mStudioFitRequested = false;
          t1 = this.mDepictor.updateCoords_0`,
);
replace(
  "        case 2:\n          t2 = this.mDepictor.validateView_0",
  "        case 2:\n          if (this.mStudioStableView) break;\n          t2 = this.mDepictor.validateView_0",
);
replace(
  "    if ((this.mDisplayMode & 8192) == 0) {",
  "    if ((this.mDisplayMode & 8192) == 0 && !((this.mDisplayMode & 536870912) && [9,17,35,53].includes(this.mMol.getAtomicNo_0(atom)))) {",
);
replace(
  "    if (options.noImplicitHydrogen)\n      displayMode |= 8192;",
  "    if (options.noImplicitHydrogen)\n      displayMode |= 8192;\n    if (options.studioHalogenLabels) displayMode |= 536870912;",
);
replace('isoStr = valueOf_18(atom);', 'isoStr = valueOf_18(atom + 1);');
fs.writeFileSync(process.argv[3], source);
