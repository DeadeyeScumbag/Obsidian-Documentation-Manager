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
   * @param mdPath The path to the markdown file being audited.
   * @param md The content of the markdown file. If undefined, the file will be read from disk.
   * @returns A report on the documentation health of the specified markdown document.
   * @environment Needs review. Observed imports: `node:fs/promises`, `../fileSync/markdown/obsidianLinkUpdates`, `../commands/documentationHealth`.
   */
  audit = async (
    sourcePath: string,
    mdPath: string,
    md: string | undefined,
  ): Promise<DocumentationHealthReport> => {
    const revision = this.revision;
    const docRoot = this.getDocRoot();
    const mdHash = md === undefined ? undefined : hashContent(md);
    const sourceStat = await fs.stat(sourcePath);
    const mdStat =
      md === undefined ? undefined : await fs.stat(mdPath);
    const key = JSON.stringify([
      sourcePath,
      sourceStat.mtimeMs,
      sourceStat.size,
      mdPath,
      mdStat?.mtimeMs,
      mdStat?.size,
      mdHash,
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
        (await findVaultRoot(mdPath)) ?? docRoot;
      index = {
        root: docRoot,
        vaultRoot,
        revision,
      };
    }

    const resolvedMDPath = path.resolve(mdPath);
    let linkAudit;
    if (md !== undefined && mdHash !== undefined) {
      if (this.documentLinkCache.hasLinks(resolvedMDPath, md, mdHash)) {
        const vault = await this.vault.load(index.vaultRoot);
        linkAudit = await this.documentLinkIndex.inspect(
          vault,
          resolvedMDPath,
          md,
          mdHash,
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
      mdPath,
      md,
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
