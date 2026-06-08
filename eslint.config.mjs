import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.js"], // Match all .js files
    languageOptions: {
      sourceType: "commonjs", // Set source type to CommonJS
      globals: globals.node, // Use Node.js globals
    },
  },
  {
    files: ["**/*.{mjs,cjs}"], // Match .mjs and .cjs files
    languageOptions: {
      sourceType: "module", // Use ES Modules for .mjs files
      globals: globals.node, // Use Node.js globals
    },
  },
]);
