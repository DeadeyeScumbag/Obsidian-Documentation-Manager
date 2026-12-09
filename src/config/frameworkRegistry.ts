export interface FrameworkDefinition {
  dependencies: string[];
  imports: string[];
}

export const BUILT_IN_FRAMEWORKS: Record<string, FrameworkDefinition> = {
  react: { dependencies: ["react"], imports: ["react", "react-dom"] },
  "react-native": { dependencies: ["react-native"], imports: ["react-native"] },
  nextjs: { dependencies: ["next"], imports: ["next"] },
};
