import { visit } from "unist-util-visit";

import ProcessorBase from "#gutenberg-middleware-processors/ProcessorBase.js";
import PrinterEditJS from "#gutenberg-middleware-printers/PrinterEditJS.js";
import PrinterRenderPHP from "#gutenberg-middleware-printers/PrinterRenderPHP.js";

import { getDataBindInfo } from "#gutenberg-middleware-utils-string/index.js";
import { deleteAttribute } from "#gutenberg-middleware-utils-html/index.js";
import { DATA_BIND_IFRAME_ELEMENT, DATA_BIND_TYPES } from "#gutenberg-middleware-constants";

export default class DataBindIframe extends ProcessorBase {
  processAstByFilename(printerFilename) {
    if (printerFilename === PrinterEditJS.filename) {
      visit(this.asts[printerFilename], "element", (node) => {
        if (
          node.properties.dataBind &&
          DATA_BIND_IFRAME_ELEMENT === node.tagName
        ) {
          const dataBindInfo = getDataBindInfo(node.properties.dataBind);

          if (dataBindInfo.type === DATA_BIND_TYPES.attributes) {
            this.blockData._hasAttributesProps = true;

            node.properties.src = `$\${attributes.${dataBindInfo.key}}$$`;
          }
        }
      });
    }

    if (printerFilename === PrinterRenderPHP.filename) {
      visit(this.asts[printerFilename], "element", (node) => {
        if (
          node.properties.dataBind &&
          DATA_BIND_IFRAME_ELEMENT === node.tagName
        ) {
          const dataBindInfo = getDataBindInfo(node.properties.dataBind);

          if (dataBindInfo.type === DATA_BIND_TYPES.attributes) {
            node.properties.src = `<?php echo wp_kses_post($attributes['${dataBindInfo.key}'] ?? ''); ?>`;
          }
        }
      });
    }
  }

  processAllAsts() {
    Object.values(this.asts).forEach((ast) => {
      deleteAttribute(ast, "dataBind");
    });
  }
}
