import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

// One warm neutral ramp for the whole site, tinted toward the dry bush in the
// site's paintings. It replaces Tailwind's neutral, gray and zinc so every
// existing class lands on the same ramp. The light steps (surfaces) carry the
// warmth; the dark steps (text, primary button) are kept close to charcoal so
// they don't read as brown.
// Light: page #f7f4ee, primary 900, secondary 600, muted 500
// Dark: page #161513, primary 100, secondary 400, muted 500
const warm = {
	50: "#fdfbf7",
	100: "#f4efe6",
	200: "#e8e1d5",
	300: "#d6cdbf",
	400: "#a39e96",
	500: "#716d67",
	600: "#58544f",
	700: "#413e3a",
	800: "#2a2826",
	900: "#1c1b19",
	950: "#121110",
};

export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,svelte,ts,tsx,vue}"],
	darkMode: "class",
	corePlugins: {
		aspectRatio: false,
		touchAction: false,
		ringOffsetWidth: false,
		ringOffsetColor: false,
		scrollSnapType: false,
		borderOpacity: false,
		textOpacity: false,
		fontVariantNumeric: false,
	},
	theme: {
		extend: {
			colors: {
				neutral: warm,
				gray: warm,
				zinc: warm,
				bgColor: "var(--theme-bg)",
				textColor: "var(--theme-text)",
				link: "var(--theme-link)",
				accent: "var(--theme-accent)",
				"accent-2": "var(--theme-accent-2)",
				quote: "hsl(var(--theme-quote) / <alpha-value>)",
			},
			fontFamily: {
				sans: ["Instrument Sans Variable", "ui-sans-serif", "system-ui", ...fontFamily.sans],
				// Display headlines only, never labels or buttons
				serif: ["Instrument Serif", ...fontFamily.serif],
			},
			// One easing curve and a short default duration for every transition
			transitionTimingFunction: {
				DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)",
			},
			transitionDuration: {
				DEFAULT: "150ms",
			},
			typography: (theme: (arg: string) => unknown[]) => ({
				cactus: {
					css: {
						"--tw-prose-body": "var(--theme-text)",
						"--tw-prose-headings": "var(--theme-accent-2)",
						"--tw-prose-links": "var(--theme-text)",
						"--tw-prose-bold": "var(--theme-text)",
						"--tw-prose-bullets": "var(--theme-text)",
						"--tw-prose-quotes": "var(--theme-quote)",
						"--tw-prose-code": "var(--theme-text)",
						"--tw-prose-hr": "0.5px dashed #666",
						"--tw-prose-th-borders": "#666",
					},
				},
				DEFAULT: {
					css: {
						a: {
							"@apply cactus-link no-underline": "",
						},
						strong: {
							fontWeight: "600",
						},
						code: {
							border: "1px dotted #666",
							borderRadius: "2px",
						},
						blockquote: {
							borderLeftWidth: "none",
						},
						hr: {
							borderTopStyle: "dashed",
						},
						thead: {
							borderBottomWidth: "none",
						},
						"thead th": {
							fontWeight: "600",
							borderBottom: "1px dashed #666",
						},
						"tbody tr": {
							borderBottomWidth: "none",
						},
						tfoot: {
							borderTop: "1px dashed #666",
						},
					},
				},
				sm: {
					css: {
						code: {
							fontSize: theme("fontSize.sm")[0],
							fontWeight: "400",
						},
					},
				},
			}),
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		require("@tailwindcss/aspect-ratio"),
		plugin(({ addComponents }) => {
			addComponents({
				".cactus-link": {
					"@apply bg-[size:100%_6px] bg-bottom bg-repeat-x": {},
					backgroundImage:
						"linear-gradient(transparent,transparent 5px,var(--theme-text) 5px,var(--theme-text))",
					"&:hover": {
						backgroundImage:
							"linear-gradient(transparent,transparent 4px,var(--theme-link) 4px,var(--theme-link))",
					},
				},
				".title": {
					"@apply text-3xl font-medium text-accent-2 mb-1": {},
				},
				".text": {
					"@apply mb-8 text-lg": {},
				},

			});
		}),
	],
} satisfies Config;
