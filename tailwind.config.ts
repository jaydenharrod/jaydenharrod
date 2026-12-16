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
				fg: {
					DEFAULT: "var(--fg)",
					2: "var(--fg-2)",
					3: "var(--fg-3)",
				},
				raised: "var(--raised)",
				hairline: "var(--hairline)",
				bgColor: "var(--theme-bg)",
				textColor: "var(--theme-text)",
				link: "var(--theme-link)",
				accent: "var(--theme-accent)",
				"accent-2": "var(--theme-accent-2)",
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
		},
	},
	plugins: [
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
			});
		}),
	],
} satisfies Config;
