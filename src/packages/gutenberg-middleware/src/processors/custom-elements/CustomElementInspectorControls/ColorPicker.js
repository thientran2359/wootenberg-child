import JSXElementTransformer from "../CustomElementJSXTransformer.js";

import PrinterRenderPHP from "#gutenberg-middleware-printers/PrinterRenderPHP.js";
import { deleteTagName } from "#gutenberg-middleware-utils-html/index.js";

export default class ColorPicker extends JSXElementTransformer {
  static JSXTagName = "ColorPicker";
  static HTMLTagName = "color-picker";

  onMatch(node) {
    this.blockData._hasWordPressComponents = true;
    this.blockData._hasColorPickerImport = true;

    delete node.children;
  }

  processAstByFilename(filename) {
    super.processAstByFilename(filename);

    if (filename === PrinterRenderPHP.filename) {
      deleteTagName(this.asts[filename], this.constructor.HTMLTagName);
    }
  }
}
