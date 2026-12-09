// Card colour accents shared across pages. Each is listed once, in an order
// that keeps similar hues apart in a 3-column grid. Class names are written in
// full so Tailwind can detect them.
export const accents = {
	sky: {
		card: "border-sky-200 border-t-sky-500 bg-sky-50 dark:border-sky-900 dark:border-t-sky-500 dark:bg-sky-950/30",
		badge: "bg-sky-100 dark:bg-sky-900/50",
		title: "text-sky-900 dark:text-sky-300",
	},
	orange: {
		card: "border-orange-200 border-t-orange-500 bg-orange-50 dark:border-orange-900 dark:border-t-orange-500 dark:bg-orange-950/30",
		badge: "bg-orange-100 dark:bg-orange-900/50",
		title: "text-orange-900 dark:text-orange-300",
	},
	emerald: {
		card: "border-emerald-200 border-t-emerald-500 bg-emerald-50 dark:border-emerald-900 dark:border-t-emerald-500 dark:bg-emerald-950/30",
		badge: "bg-emerald-100 dark:bg-emerald-900/50",
		title: "text-emerald-900 dark:text-emerald-300",
	},
	violet: {
		card: "border-violet-200 border-t-violet-500 bg-violet-50 dark:border-violet-900 dark:border-t-violet-500 dark:bg-violet-950/30",
		badge: "bg-violet-100 dark:bg-violet-900/50",
		title: "text-violet-900 dark:text-violet-300",
	},
	lime: {
		card: "border-lime-200 border-t-lime-500 bg-lime-50 dark:border-lime-900 dark:border-t-lime-500 dark:bg-lime-950/30",
		badge: "bg-lime-100 dark:bg-lime-900/50",
		title: "text-lime-900 dark:text-lime-300",
	},
	rose: {
		card: "border-rose-200 border-t-rose-500 bg-rose-50 dark:border-rose-900 dark:border-t-rose-500 dark:bg-rose-950/30",
		badge: "bg-rose-100 dark:bg-rose-900/50",
		title: "text-rose-900 dark:text-rose-300",
	},
	amber: {
		card: "border-amber-200 border-t-amber-500 bg-amber-50 dark:border-amber-900 dark:border-t-amber-500 dark:bg-amber-950/30",
		badge: "bg-amber-100 dark:bg-amber-900/50",
		title: "text-amber-900 dark:text-amber-300",
	},
	fuchsia: {
		card: "border-fuchsia-200 border-t-fuchsia-500 bg-fuchsia-50 dark:border-fuchsia-900 dark:border-t-fuchsia-500 dark:bg-fuchsia-950/30",
		badge: "bg-fuchsia-100 dark:bg-fuchsia-900/50",
		title: "text-fuchsia-900 dark:text-fuchsia-300",
	},
	teal: {
		card: "border-teal-200 border-t-teal-500 bg-teal-50 dark:border-teal-900 dark:border-t-teal-500 dark:bg-teal-950/30",
		badge: "bg-teal-100 dark:bg-teal-900/50",
		title: "text-teal-900 dark:text-teal-300",
	},
};
export const accentList = Object.values(accents);
