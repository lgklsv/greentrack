import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [
		devtools(),
		tailwindcss(),
		tanstackStart({
			router: {
				entry: "app/router",
				routesDirectory: "app/routes",
				generatedRouteTree: "app/routeTree.gen.ts",
			},
			spa: { enabled: true, prerender: { outputPath: "/index" } },
		}),
		viteReact(),
	],
});

export default config;
