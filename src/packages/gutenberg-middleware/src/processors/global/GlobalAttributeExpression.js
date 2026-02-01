import ProcessorBase from "#gutenberg-middleware-processors/ProcessorBase.js";
import PrinterEditJS from "#gutenberg-middleware-printers/PrinterEditJS.js";
import PrinterRenderPHP from "#gutenberg-middleware-printers/PrinterRenderPHP.js";

import { visit } from "unist-util-visit";
import { parseAttributeExpression } from "#gutenberg-middleware-utils-string/index.js";

export default class GlobalAttributeExpression extends ProcessorBase {
  processAstByFilename(filename) {
    if (
      filename === PrinterEditJS.filename ||
      filename === PrinterRenderPHP.filename
    ) {
      visit(this.asts[filename], "element", (node) => {
        Object.entries(node.properties).forEach(([key, value]) => {
          const { jsValue, phpValue, isExpression } = parseAttributeExpression(
            value,
            this,
          );

          if (isExpression) {
            if (filename === PrinterEditJS.filename) {
              node.properties[key] = `$\${${jsValue}}$$`;
            }

            if (filename === PrinterRenderPHP.filename) {
              node.properties[key] = `<?= ${phpValue}; ?>`;
            }
          }
        });
      });
    }
  }
}
