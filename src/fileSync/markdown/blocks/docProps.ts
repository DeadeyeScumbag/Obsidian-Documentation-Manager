import YAML from "yaml";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  DOC_PROPERTY_DEFINITIONS,
  DEFAULT_DOC_PROPS,
  DOC_STATUSES,
  FRONT_MATTER_REGEX,
  INCLUDE_AUTHOR,
  INCLUDE_WHERE_USED,
  PLATFORMS,
  getSignedInAccountName,
  projectRoot,
  sourceRootNames,
  srcRoots,
  templateRoot,
} from "../../../config";
import {
  getDocPropertyOptions,
  isDocPropertyValue,
  resolveDefaultComponentType,
} from "../../../config/docProperties";
import type { DocPropertyValue } from "../../../config/docProperties";
import { DocProps } from "../../../types";
import { getAbsPath, isInsideRoot, joinPath } from "../../paths";
import { getWhereUsed } from "../../fileParsing";
import { inferComponentType } from "../../tsParsing/componentInference";
import { mdSrcLink } from "..";
import {
  YAML_HEADER_OPTIONS,
  updateYamlHeader,
  type ParsedYamlHeader,
  type SourceYamlProps,
} from "./yamlHeader";

/**
 * Finds property defaults for the most specific source root containing a path.
 * @param targetPath The source path.
 * @returns The applicable root-specific defaults.
 */
function getRootDefaults(targetPath: string): Record<string, DocProps[string]> {
  const absolutePath = getAbsPath(projectRoot, targetPath);
  const matchingRoot = srcRoots
    .map((root, index) => ({ root, name: sourceRootNames[index] }))
    .filter(({ root }) => isInsideRoot(root, absolutePath))
    .sort((a, b) => b.root.length - a.root.length)[0];
  if (!matchingRoot) return {};
  return Object.fromEntries(
    Object.entries(DOC_PROPERTY_DEFINITIONS)
      .map(
        ([name, field]) =>
          [name, field.rootDefaults?.[matchingRoot.name]] as const,
      )
      .filter(
        (entry): entry is readonly [string, DocPropertyValue] =>
          entry[1] !== undefined && entry[1] !== null,
      ),
  );
}

/**
 * Resolves the default component kind for a source path.
 * @param targetPath The source path used to select root defaults.
 * @returns The configured or resolved default component kind.
 */
export function getDefaultComponentType(targetPath: string): string {
  const componentType =
    getRootDefaults(targetPath).componentType ??
    DEFAULT_DOC_PROPS.componentType;
  if (typeof componentType !== "string")
    throw new Error("Invalid component type default.");
  return componentType || resolveDefaultComponentType(COMPONENT_KINDS);
}

/**
 * Resolves custom property defaults for a source path.
 * @param targetPath The source path used to select root defaults.
 * @returns The custom defaults with applicable root overrides.
 */
export function getCustomDocDefaults(
  targetPath: string,
): typeof CUSTOM_DOC_PROPS {
  const defaults = { ...CUSTOM_DOC_PROPS };
  for (const [name, value] of Object.entries(getRootDefaults(targetPath))) {
    if (Object.hasOwn(defaults, name) && value !== undefined)
      defaults[name] = value;
  }
  return defaults;
}

/**
 * Builds source-derived YAML properties for a document.
 * @param targetPath The source file path.
 * @returns The source link and enabled author and where-used properties.
 */
export async function buildSourceYamlProps(
  targetPath: string,
): Promise<SourceYamlProps> {
  const fileName =
    getRootDefaults(targetPath).fileName ?? DEFAULT_DOC_PROPS.fileName;
  if (typeof fileName !== "string")
    throw new Error('Invalid default value for document property "fileName".');
  const props: SourceYamlProps = {
    fileName: fileName.includes("{{")
      ? mdSrcLink(joinPath(projectRoot, targetPath))
      : fileName,
  };
  const fileNameField = DOC_PROPERTY_DEFINITIONS.fileName;
  if (
    !isDocPropertyValue(
      fileNameField.type,
      props.fileName,
      fileNameField.validValues,
    )
  ) {
    throw new Error(
      'Invalid generated value for document property "fileName".',
    );
  }

  if (INCLUDE_AUTHOR) {
    props.Author = [await getSignedInAccountName()];
  }

  if (INCLUDE_WHERE_USED) {
    props.whereUsed = getWhereUsed(targetPath);
  }

  return props;
}

/**
 * Builds and validates initial document properties for a source file.
 * @param targetPath The source file path.
 * @returns The initial document properties.
 */
export async function buildInitialDocProps(
  targetPath: string,
): Promise<DocProps> {
  if (!COMPONENT_KINDS.size) {
    throw new Error(
      `No component templates found in "${templateRoot}". Run ODM: Re-create Default Templates to restore them.`,
    );
  }
  const sourceProps = await buildSourceYamlProps(targetPath);
  const rootDefaults = getRootDefaults(targetPath);
  const lastReviewed =
    rootDefaults.lastReviewed ?? DEFAULT_DOC_PROPS.lastReviewed;
  const reviewedBy = rootDefaults.reviewedBy ?? DEFAULT_DOC_PROPS.reviewedBy;
  if (typeof lastReviewed !== "string" || typeof reviewedBy !== "string") {
    throw new Error("Invalid built-in document property default.");
  }
  const props: DocProps = {
    ...DEFAULT_DOC_PROPS,
    ...CUSTOM_DOC_PROPS,
    ...rootDefaults,
    fileName: sourceProps.fileName,
    componentType: getDefaultComponentType(targetPath),
    lastReviewed:
      lastReviewed === "{{date}}"
        ? new Date().toISOString().slice(0, 10)
        : lastReviewed,
    reviewedBy: reviewedBy === "{{reviewer}}" ? "" : reviewedBy,
    ...(sourceProps.Author ? { Author: sourceProps.Author } : {}),
  };
  if (!rootDefaults.componentType && !DEFAULT_DOC_PROPS.componentType) {
    const options = getDocPropertyOptions(
      "componentType",
      DOC_PROPERTY_DEFINITIONS,
      COMPONENT_KINDS,
    ).filter((option): option is string => typeof option === "string");
    props.componentType =
      (await inferComponentType(targetPath, options)) ?? props.componentType;
  }

  if (sourceProps.whereUsed !== undefined) {
    props.whereUsed = sourceProps.whereUsed;
  }

  for (const [name, field] of Object.entries(DOC_PROPERTY_DEFINITIONS)) {
    const options = getDocPropertyOptions(
      name,
      DOC_PROPERTY_DEFINITIONS,
      COMPONENT_KINDS,
    );
    if (
      !isDocPropertyValue(field.type, props[name], options) ||
      (name === "componentType" && !options.includes(props[name] as string))
    ) {
      throw new Error(
        `Invalid generated value for document property "${name}".`,
      );
    }
  }
  return props;
}

/**
 * Renders document properties as a YAML frontmatter block.
 * @param props The document properties to render.
 * @param existingYaml The existing YAML document to update, if any.
 * @param lineEnding The line ending to use when updating existing YAML.
 * @returns The fenced YAML frontmatter.
 */
export function mdYAMLHeader(
  props: DocProps | SourceYamlProps,
  existingYaml?: ParsedYamlHeader,
  lineEnding: "\n" | "\r\n" = "\n",
): string {
  const yaml =
    existingYaml === undefined
      ? YAML.stringify(props, YAML_HEADER_OPTIONS)
      : updateYamlHeader(props, existingYaml, lineEnding);
  return `---\n${yaml}---`;
}

/**
 * Extracts property values from Markdown frontmatter or a parsed YAML document.
 * @param markdown The Markdown content or parsed YAML document.
 * @returns The parsed property object, or an empty object.
 */
export function extractDocProps(
  markdown: string | ParsedYamlHeader,
): Record<string, unknown> {
  const document =
    typeof markdown === "string"
      ? YAML.parseDocument(FRONT_MATTER_REGEX.exec(markdown)?.[1] ?? "")
      : markdown;
  const parsed: unknown = document.toJS();
  return parsed && typeof parsed === "object"
    ? (parsed as Record<string, unknown>)
    : {};
}

/**
 * Matches a value against available component kinds without regard to case.
 * @param value The value to match.
 * @returns The configured component kind, or undefined if unmatched.
 */
export function resolveComponentKind(
  value: unknown,
): DocProps["componentType"] | undefined {
  if (typeof value !== "string") return undefined;

  const normalized = value.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const kind of COMPONENT_KINDS) {
    if (kind.toLowerCase() === normalized) {
      return kind;
    }
  }

  return undefined;
}

/**
 * Matches a value against configured platforms without regard to case.
 * @param value The platform value to match.
 * @returns The configured platform, or undefined if unmatched.
 */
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

/**
 * Matches a value against configured document statuses without regard to case.
 * @param value The status value to match.
 * @returns The configured status, or undefined if unmatched.
 */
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
