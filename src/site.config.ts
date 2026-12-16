interface SiteConfig {
  author: string;
  name: string;
  title: string;
  description: string;
  lang: string;
  ogLocale: string;
  themeColorLight: string;
  themeColorDark: string;
  date: {
    locale: string | string[] | undefined;
    options: Intl.DateTimeFormatOptions;
  };
}

export const siteConfig: SiteConfig = {
  // Used as both a meta property (src/components/BaseHead.astro L:31 + L:49) & the generated satori png (src/pages/og-image/[slug].png.ts)
  author: "Jayden",
  // Brand used in every page's <title> ("Page | Jayden Harrod") and og:site_name, found in src/components/BaseHead.astro
  name: "Jayden Harrod",
  // Domain shown on the generated satori png (src/pages/og-image/[slug].png.ts) and used as the RSS feed title
  title: "jaydenharrod.com",
  // Meta property used as a default description meta property
  description: "Fractional CTO for Aussie companies: hands-on engineering leadership for founders and executives",
  // HTML lang property, found in src/layouts/Base.astro L:18
  lang: "en-GB",
  // Meta property, found in src/components/BaseHead.astro L:42
  ogLocale: "en_GB",
  // Sets the meta data theme-color, found in src/components/BaseHead.astro L:34. Toggling the dark mode will update the meta content with either light/dark color, implementation in src/layouts/Base.astro L:41.
  themeColorLight: "#f7f4ee",
  themeColorDark: "#161513",
  // Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
  date: {
    locale: "en-GB",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  },
};
