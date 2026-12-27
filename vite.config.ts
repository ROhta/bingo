import {defineConfig} from "vite-plus"

export default defineConfig({
	lint: {
		plugins: ["oxc", "typescript", "unicorn"],
		categories: {
			correctness: "warn",
		},
		env: {
			builtin: true,
			browser: true,
		},
		ignorePatterns: ["node_modules/**", "src/js/**", ".remember/**", "apm_modules/**", ".agents/**", ".claude/**", ".codex/**"],
		options: {
			typeAware: true,
			typeCheck: true,
		},
		jsPlugins: [
			{
				name: "vite-plus",
				specifier: "vite-plus/oxlint-plugin",
			},
		],
	},
	fmt: {
		printWidth: 320, // Oxfmt の上限
		tabWidth: 2,
		useTabs: true,
		semi: false,
		singleQuote: false,
		quoteProps: "as-needed",
		trailingComma: "all",
		bracketSpacing: false,
		bracketSameLine: false,
		arrowParens: "avoid",
		proseWrap: "always",
		htmlWhitespaceSensitivity: "css",
		singleAttributePerLine: false,
		embeddedLanguageFormatting: "auto",
		objectWrap: "preserve",
		experimentalOperatorPosition: "end",
		endOfLine: "lf",
		sortPackageJson: false,
		ignorePatterns: ["node_modules/", "src/js/", "apm_modules/", ".agents/", ".claude/", ".codex/", "LICENSE", "pnpm-lock.yaml", "apm.lock.yaml"],
	},
	staged: {
		"*.{ts,mjs,cjs}": ["vp lint --fix", "vp fmt"],
		"*.{html,css,json,md,yml,yaml}": "vp fmt",
	},
})
