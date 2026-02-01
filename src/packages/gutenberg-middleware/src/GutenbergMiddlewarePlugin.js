import path from "path";

import GutenbergMiddlewareProcessor from "./GutenbergMiddlewareProcessor.js";

export default class GutenbergMiddlewarePlugin {
  constructor({
    inputDirectory,
    outputDirectory,

    defaultNamespace = "custom",
    defaultCategory = "theme",
    defaultVersion = "1.0.0",
    defaultIcon = null,
  }) {
    this.inputDirectory = inputDirectory;

    this.gutenbergMiddlewareProcessor = new GutenbergMiddlewareProcessor({
      inputDirectory,
      outputDirectory,

      defaultNamespace,
      defaultCategory,
      defaultVersion,
      defaultIcon,
    });
  }

  async apply(compiler) {
    compiler.hooks.beforeRun.tapPromise(this.constructor.name, async () => {
      await this.gutenbergMiddlewareProcessor.processBlocks(compiler.context);
    });

    compiler.hooks.watchRun.tapPromise(
      this.constructor.name,
      async (compilation) => {
        const changedFiles = [
          ...(compilation.modifiedFiles || []),
          ...(compilation.removedFiles || []),
        ];

        const inputDirectory = path.join(
          compilation.context,
          this.inputDirectory,
        );

        if (
          changedFiles.length === 0 ||
          [...changedFiles].some(
            (changedFile) => changedFile.indexOf(inputDirectory) === 0,
          )
        ) {
          await this.gutenbergMiddlewareProcessor.processBlocks(
            compiler.context,
            changedFiles,
          );
        }
      },
    );

    compiler.hooks.afterCompile.tapPromise(
      this.constructor.name,
      async (compilation) => {
        const blocksDefinition =
          await this.gutenbergMiddlewareProcessor.getBlocksDefinition();

        compilation.contextDependencies.add(
          path.join(compiler.context, this.inputDirectory),
        );

        blocksDefinition.forEach((blockDefinition) => {
          compilation.fileDependencies.add(blockDefinition.htmlFile);

          blockDefinition.overrides.forEach((override) => {
            compilation.fileDependencies.add(override.file);
          });
        });
      },
    );
  }
}
