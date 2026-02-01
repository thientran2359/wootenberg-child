import JSXElementTransformer from "./CustomElementJSXTransformer.js";

import PrinterRenderPHP from "#gutenberg-middleware-printers/PrinterRenderPHP.js";
import { deleteTagName } from "#gutenberg-middleware-utils-html/index.js";

export default class CustomElementBlockControls extends JSXElementTransformer {
  static JSXTagName = "BlockControls";
  static HTMLTagName = "block-controls";

  onMatch(node) {
    this.blockData._hasBlockControlsImport = true;
  }

  processAstByFilename(filename) {
    super.processAstByFilename(filename);

    if (filename === PrinterRenderPHP.filename) {
      deleteTagName(this.asts[filename], this.constructor.HTMLTagName);
    }
  }
}
