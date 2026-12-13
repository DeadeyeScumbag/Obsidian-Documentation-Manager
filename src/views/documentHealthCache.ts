import fs from "node:fs/promises";
import path from "node:path";
import { auditCurrentDoc } from "../commands/documentationHealth";
import { DocLinkCache, DocLinkIndexCache } from "../fileSync/markdown/documentationHealth";
import type { DocumentationHealthReport } from "../fileSync/markdown/documentationHealth";
import { findVaultRoot } from "../fileSync/markdown/obsidianLinkUpdates";
import { DocVaultCache } from "../fileSync/markdown/documentationVaultCache";
import { hashContent } from "../hashContent";

interface DocumentationHealthIndex {
  root: string;
  vaultRoot: string;
  revision: number;
}

interface DocumentationHealthCache {
  key: string;
  report: DocumentationHealthReport;
}

export class DocHealthCache {
  private index?: DocumentationHealthIndex;
  private cache?: DocumentationHealthCache;
  private readonly documentLinkCache = new DocLinkCache();
  private readonly documentLinkIndex = new DocLinkIndexCache();

  constructor(
    private readonly getDocRoot: () => string,
    private readonly vault = new DocVaultCache(),
  ) {}

  get revision(): number {
    return this.vault.revision;
  }

  get vaultRoot(): string | undefined {
    return this.index?.revision === this.revision
      ? this.index.vaultRoot
      : undefined;
  }

  /**
   * Invalidates the cache for the specified target file or the entire document link cache if no target is provided.
   * @param target The target file to invalidate. If not provided, the entire document link cache is cleared.
   * @environment Needs review. Observed imports: `../fileSync/markdown/documentationHealth`, `../fileSync/markdown/obsidianLinkUpdates`, `../fileSync/markdown/documentationVaultCache`.
   */
  invalidate(target?: string): void {
    this.vault.invalidate(target);
    this.index = undefined;
    this.cache = undefined;
    this.documentLinkIndex.clear();
    if (!target) this.documentLinkCache.clear();
  }

  /**
   * Audits the specified markdown document and returns a report on its documentation health.
   * Caches the result to avoid redundant audits for the same document and revision.
   * @param sourcePath The path to the source file being audited.
   * @param markdownPath The path to the markdown file being audited.
   * @param markdown The content of the markdown file. If undefined, the file will be read from disk.
   * @returns A report on the documentation health of the specified markdown document.
   * @environment Needs review. Observed imports: `node:fs/promises`, `../fileSync/markdown/obsidianLinkUpdates`, `../commands/documentationHealth`.
   */
  audit = async (
    sourcePath: string,
    markdownPath: string,
    markdown: string | undefined,
  ): Promise<DocumentationHealthReport> => {
    const revision = this.revision;
    const docRoot = this.getDocRoot();
    const markdownHash = markdown === undefined ? undefined : hashContent(markdown);
    const sourceStat = await fs.stat(sourcePath);
    const markdownStat =
      markdown === undefined ? undefined : await fs.stat(markdownPath);
    const key = JSON.stringify([
      sourcePath,
      sourceStat.mtimeMs,
      sourceStat.size,
      markdownPath,
      markdownStat?.mtimeMs,
      markdownStat?.size,
      markdownHash,
      docRoot,
      revision,
    ]);
    if (this.cache?.key === key) return this.cache.report;

    let index = this.index;
    if (
      !index ||
      index.root !== docRoot ||
      index.revision !== revision
    ) {
      const vaultRoot =
        (await findVaultRoot(markdownPath)) ?? docRoot;
      index = {
        root: docRoot,
        vaultRoot,
        revision,
      };
    }

    const resolvedMarkdownPath = path.resolve(markdownPath);
    let linkAudit;
    if (markdown !== undefined && markdownHash !== undefined) {
      if (this.documentLinkCache.hasLinks(resolvedMarkdownPath, markdown, markdownHash)) {
        const vault = await this.vault.load(index.vaultRoot);
        linkAudit = await this.documentLinkIndex.inspect(
          vault,
          resolvedMarkdownPath,
          markdown,
          markdownHash,
          docRoot,
          index.vaultRoot,
          (filePath, hash) => this.vault.readContent(filePath, hash),
          this.documentLinkCache,
        );
      } else {
        linkAudit = { issues: [], checkedByFile: new Map<string, number>() };
      }
    }
    if (revision === this.revision) this.index = index;
    const report = auditCurrentDoc(
      sourcePath,
      markdownPath,
      markdown,
      docRoot,
      [],
      [],
      index.vaultRoot,
      linkAudit,
      this.documentLinkCache,
    );
    if (revision === this.revision) this.cache = { key, report };
    return report;
  };
}
