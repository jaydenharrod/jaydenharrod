interface SiteConfig {
  author: string;
  name: string;
  description: string;
  lang: string;
  ogLocale: string;
  themeColorLight: string;
  themeColorDark: string;
}

export const siteConfig: SiteConfig = {
  // Meta author, found in src/components/BaseHead.astro
  author: "Jayden",
  // Brand used in every page's <title> ("Page | Jayden Harrod") and og:site_name, found in src/components/BaseHead.astro
  name: "Jayden Harrod",
  // Meta property used as a default description meta property
  description: "Fractional CTO for Aussie companies: hands-on engineering leadership for founders and executives",
  // HTML lang property, found in src/layouts/Base.astro L:18
  lang: "en-GB",
  // Meta property, found in src/components/BaseHead.astro L:42
  ogLocale: "en_GB",
  // Sets the meta data theme-color, found in src/components/BaseHead.astro L:34. Toggling the dark mode will update the meta content with either light/dark color, implementation in src/layouts/Base.astro L:41.
  themeColorLight: "#f7f4ee",
  themeColorDark: "#161513",
};
