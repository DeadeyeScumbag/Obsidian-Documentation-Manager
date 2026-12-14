// --- Filesystem & Scheduler Types ---

import type {
  ArrowFunction,
  FunctionDeclaration,
  FunctionExpression,
  MethodDeclaration,
} from "ts-morph";

type Identified = { id: string };

export interface LanguageProfile {
  sourceFileExtensions: string[];
  ignoreFileExtensions: string[];
}
export type SourceLanguage = "typescript" | "javascript";
export type TargetType = "directory" | "file";
export type ActionType = "rename" | "delete" | "create" | "update" | undefined;
export type FileMap = Map<string, string>;
export type TimerReturn = ReturnType<typeof setTimeout>;
export type TimerMap = Map<string, TimerReturn>;
export type TagList = Map<string, string>;

export type ExtractedFunctionNode =
  | FunctionDeclaration
  | ArrowFunction
  | FunctionExpression
  | MethodDeclaration;

// --- Utility Types ---

type Enumerate<
  N extends number,
  Acc extends number[] = [],
> = Acc["length"] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc["length"]]>;

export type IntRange<Min extends number, Max extends number> =
  | Exclude<Enumerate<Max>, Enumerate<Min>>
  | Max;

// --- Markdown & Table Types ---

export type TableCell = Identified & {
  value: string;
  style?: string;
};

export type TableRow = Identified & {
  header?: boolean;
  content: TableCell[];
};

export type Table = Identified & {
  content: TableRow[];
};

export type Bug = Identified & {
  title: string;
  link: string;
  description: string;
};

// --- Documentation Metadata Types ---

type DocStatus = string;
type TargetPlatform = string;
type ComponentKind = string;
type Placeholder = `{{${string}}}`;
type FileName = `${string}.${"ts" | "tsx"}`;
type MDSrcLink = `[${Placeholder | FileName}](vscode://file${string})`;

export type DocProps = {
  fileName: string;
  componentType: ComponentKind;
  Author?: string[];
  Status: DocStatus;
  Platforms: TargetPlatform;
  lastReviewed: string;
  reviewedBy: string;
  whereUsed?: string | string[];
  [key: string]: string | number | boolean | (string | number)[] | undefined;
};

export type DefaultDocProps = {
  fileName: DocProps["fileName"];
  componentType: DocProps["componentType"];
  Status: DocProps["Status"];
  Platforms: DocProps["Platforms"];
  lastReviewed: string;
  reviewedBy: string;
};

export type SupportedExtension = ".ts" | ".tsx" | ".md";

type PropDefinition = {
  propName: string;
  propType: string;
  required: boolean;
  default: string;
  description: string;
};

type ExtractedProps = {
  argumentType: string;
  extends: string | undefined;
  properties: PropDefinition[];
};

type ArgDefinition = {
  name: string;
  type: string;
  required: boolean;
  default: string;
  description: string;
};

type ExtractedArgs = ExtractedProps | ArgDefinition;

export type FunctionMetaData = {
  name: string;
  arguments: ExtractedArgs[];
  return: string;
  hasReturnValue?: boolean;
  description?: string;
  example?: string;
  exampleMD?: string;
  notes?: string[];
  details?: FunctionDetails;
};

export type FunctionDetails = {
  returnDetails: string;
  sideEffects: string;
  failureBehavior: string;
  environment: string;
};

export type PropsTable = {
  name: string;
  table: Table;
  hasArguments?: boolean;
  argumentsHeading?: "Properties" | "Arguments";
  extends?: string | undefined;
  returns: string;
  hasReturnValue?: boolean;
  description?: string;
  descriptionBaseline?: string;
  example?: string;
  exampleBaseline?: string;
  notes?: string[];
  details?: FunctionDetails;
  detailsBaseline?: FunctionDetails;
};

type ReversePathIndex = Map<string, Set<string>>;

export type BidirectionalIndex = {
  forward: FileMap;
  reverse: ReversePathIndex;
};
