import {fmt, lint} from "@rohta/toolchain-config/vite"
import {defineConfig} from "vite-plus"

export default defineConfig({
	lint: {
		...lint,
		env: {
			...lint.env,
			browser: true,
		},
		ignorePatterns: [...lint.ignorePatterns, "src/js/**"],
	},
	fmt: {
		...fmt,
		ignorePatterns: [...fmt.ignorePatterns, "src/js/"],
	},
	staged: {
		"*.{ts,mjs,cjs}": ["vp lint --fix", "vp fmt"],
		"*.{html,css,json,md,yml,yaml}": "vp fmt",
	},
})
