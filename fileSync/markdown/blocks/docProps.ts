import YAML from "yaml";
import os from "node:os";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  DEFAULT_COMPONENT_TYPE,
  DEFAULT_DOC_PROPS,
  DOC_STATUSES,
  FRONT_MATTER_REGEX,
  INCLUDE_WHERE_USED,
  PLATFORMS,
  projectRoot,
} from "@Config";
import { DocProps } from "@Types";
import { joinPath } from "@Paths";
import { getDefaultPlatformForPath, getWhereUsed } from "@FileParsing";
import { mdHeading, mdSrcLink } from "@Markdown";
export async function buildInitialDocProps(
  targetPath: string,
): Promise<DocProps> {
  const props: DocProps = {
    ...DEFAULT_DOC_PROPS,
    ...CUSTOM_DOC_PROPS,
    fileName: mdSrcLink(joinPath(projectRoot, targetPath)),
    componentType: DEFAULT_DOC_PROPS.componentType || DEFAULT_COMPONENT_TYPE,
    Author: os.userInfo().username,
    Status: DEFAULT_DOC_PROPS.Status,
    Platforms: getDefaultPlatformForPath(targetPath),
    lastReviewed: new Date().toISOString().slice(0, 10),
    reviewedBy: "",
  };

  if (INCLUDE_WHERE_USED) {
    props.whereUsed = getWhereUsed(targetPath);
  }

  return props;
}

export function mdYAMLHeader(props: DocProps): string {
  return `---\n${YAML.stringify(props)}---${mdHeading("Documentation", 1)}`;
}

export function extractDocProps(markdown: string): Record<string, unknown> {
  const rawYaml = FRONT_MATTER_REGEX.exec(markdown)?.[1];
  if (!rawYaml) return {};

  const parsed: unknown = YAML.parse(rawYaml);
  return parsed && typeof parsed === "object"
    ? (parsed as Record<string, unknown>)
    : {};
}

export function resolveComponentKind(
  value: string | undefined,
): DocProps["componentType"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const kind of COMPONENT_KINDS) {
    if (kind.toLowerCase() === normalized) {
      return kind;
    }
  }

  return undefined;
}

export function normalizePlatform(
  value: string | undefined,
): DocProps["Platforms"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const platform of PLATFORMS) {
    if (platform.toLowerCase() === normalized) {
      return platform;
    }
  }

  return undefined;
}

export function normalizeDocStatus(
  value: string | undefined,
): DocProps["Status"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const status of DOC_STATUSES) {
    if (status.toLowerCase() === normalized) {
      return status;
    }
  }

  return undefined;
}
