import type { Config } from "tailwindcss";

const config: Config = {
	content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				forest: "#12241a",
				"forest-2": "#1b3325",
				moss: "#2f5d3c",
				leaf: "#6fb37a",
				"leaf-d": "#3f8a52",
				cream: "#f4eee1",
				paper: "#fbf8f1",
				sand: "#ece3d0",
				ink: "#1c2a21",
				muted: "#636d5f",
				copper: "#b9793b",
				wa: "#25d366",
			},
			fontFamily: {
				display: ["var(--font-fraunces)", "Georgia", "serif"],
				sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
			},
			borderRadius: { xl: "16px" },
			maxWidth: { wrap: "1120px" },
		},
	},
	plugins: [],
};
export default config;
