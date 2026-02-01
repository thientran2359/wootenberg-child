import JSXElementTransformer from "./CustomElementJSXTransformer.js";

import PrinterRenderPHP from "#gutenberg-middleware-printers/PrinterRenderPHP.js";
import { deleteTagName } from "#gutenberg-middleware-utils-html/index.js";

export default class CustomElementToolbarButton extends JSXElementTransformer {
  static JSXTagName = "ToolbarButton";
  static HTMLTagName = "toolbar-button";

  onMatch(node) {
    this.blockData._hasWordPressComponents = true;
    this.blockData._hasToolbarButtonImport = true;
  }

  processAstByFilename(filename) {
    super.processAstByFilename(filename);

    if (filename === PrinterRenderPHP.filename) {
      deleteTagName(this.asts[filename], this.constructor.HTMLTagName);
    }
  }
}
