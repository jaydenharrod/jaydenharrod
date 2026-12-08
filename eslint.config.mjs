import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import globals from "globals";

export default tseslint.config(
	{ ignores: ["node_modules", "dist", ".astro", ".github", ".changeset"] },
	js.configs.recommended,
	tseslint.configs.recommended,
	astro.configs["flat/recommended"],
	astro.configs["flat/jsx-a11y-recommended"],
	{
		files: ["**/*.{js,cjs}"],
		languageOptions: { globals: globals.node },
	},
	{
		rules: {
			"@typescript-eslint/no-require-imports": "warn",
		},
	},
	{
		files: ["**/*.astro"],
		languageOptions: {
			parserOptions: {
				parser: tseslint.parser,
				extraFileExtensions: [".astro"],
			},
		},
		rules: {
			"@typescript-eslint/consistent-type-imports": "error",
			"@typescript-eslint/no-unused-vars": "off",
		},
	},
	{
		files: ["**/*.ts"],
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" },
			],
			"@typescript-eslint/no-non-null-assertion": "off",
		},
	},
);
