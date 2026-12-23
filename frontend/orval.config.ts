import { defineConfig } from "orval";

export default defineConfig({
	greentrack: {
		input: {
			target: "../backend/api/openapi.yaml",
			override: {
				// Huma marks files with contentEncoding: binary, which Orval types as string.
				transformer: (spec) =>
					JSON.parse(
						JSON.stringify(spec, (key, value) =>
							key === "contentEncoding" && value === "binary"
								? undefined
								: value,
						),
					),
			},
		},
		output: {
			target: "src/shared/api/generated/greentrack.ts",
			mode: "split",
			client: "react-query",
			httpClient: "fetch",
			clean: true,
			formatter: "biome",
			override: {
				mutator: {
					path: "src/shared/api/http-client.ts",
					name: "httpClient",
				},
				operations: {
					summary: { query: { useSuspenseQuery: true } },
				},
				fetch: { includeHttpResponseReturnType: false },
			},
		},
	},
});
