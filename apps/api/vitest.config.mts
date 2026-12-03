import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		cloudflareTest({
			wrangler: { configPath: "./wrangler.jsonc" },
			miniflare: {
				// Fake key: tests mock every Pexels request.
				bindings: { PEXELS_API_KEY: "test-key" },
			},
		}),
	],
});
