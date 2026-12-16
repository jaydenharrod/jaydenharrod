type SiteMeta = {
	title: string;
	// Put the brand before the title ("Jayden Harrod | Title"). Use on the home page only.
	brandFirst?: boolean | undefined;
	description?: string;
	ogImage?: string | undefined;
	articleDate?: string | undefined;
};

export type { SiteMeta };
