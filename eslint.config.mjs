import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Root-level scratch script, not part of the app.
    "check-lucide.js",
    // Untracked local scratch (a remotion skill checkout lives here); it is
    // not part of the portfolio and must not fail lint/typecheck.
    "claude-remotion-skill/**",
    ".claude/**",
    ".cloud-attachments/**",
    ".superpowers/**",
  ]),
]);

export default eslintConfig;
