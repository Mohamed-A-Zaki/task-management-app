import js from "@eslint/js";
import ts from "typescript-eslint";
const backend = "**/backend/**";
const deep = "**/features/*/**";
function boundaries(...patterns) {
  return {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: [backend, deep, ...patterns],
            message:
              "Use the public feature entry point and respect client layers.",
          },
        ],
      },
    ],
  };
}
export default [
  { ignores: ["dist/**", "test-results/**", "playwright-report/**"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  { rules: boundaries() },
  {
    files: ["scripts/*.js"],
    languageOptions: { globals: { process: "readonly", console: "readonly" } },
  },
  {
    files: ["src/shared/**", "src/features/**"],
    rules: boundaries("**/routes/**", "**/app/**", "**/features/*"),
  },
];
