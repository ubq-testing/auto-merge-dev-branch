import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [".github/empty-string-checker.ts"],
  project: ["src/**/*.ts"],
  ignore: ["src/types/config.ts", "**/__mocks__/**", "**/__fixtures__/**", "eslint.config.mjs"],
  ignoreExportsUsedInFile: true,
  eslint: true,
};

export default config;
