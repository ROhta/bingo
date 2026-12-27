import {fmt, lint, staged} from "@rohta/toolchain-config/vite"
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
	staged,
})
