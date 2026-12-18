import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Dr. Cummings Teaching Hub",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "lanceelyot-kairos.github.io/teaching-hub",
    // The vault is the content folder. Only Home.md, Shared/, the course folders and
    // Reference Library/ belong on the site; everything below is left out.
    ignorePatterns: [
      // vault plumbing and private top-level material
      ".obsidian/**",
      ".github/**",
      ".gitignore",
      ".opencode/**",
      "publish.css",
      "AGENTS.md",
      "Tasks.md",
      "Log/**",
      "Skills/**",
      "Unpublished/**",
      "references/**",
      "Templates/**",
      "**/*.base",
      "**/*.canvas",
      // private working material inside course folders (decided 2026-12-18)
      "**/Fall 2026 Syllabus.md",
      "**/Welcome Email Template.md",
      "**/Guest Speakers/* Transcript.md",
      "**/Business Partner Interviews/* Transcript.md",
      "ENG 498 - Teamship/Teamship coach deck - raw slide text.md",
      "ENG 498 - Teamship/How to complete design process introduction in 75 minutes.md",
      "ENG 498 - Teamship/ENG 498 Tool Adoption Notes.md",
      "**/ENG 498 Krakow Budget.md",
      "**/Ethos Collective - AEO Pilot Proposal.*",
    ],
    defaultDateType: "modified",
    theme: {
      // Obsidian Publish uses the system sans-serif stack; match it with local fonts
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        // real stacks are set in quartz/styles/custom.scss (Quartz quotes these names)
        header: "Inter",
        body: "Inter",
        code: "Menlo",
      },
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#e5e5e5",
          gray: "#ababab",
          darkgray: "#222222",
          dark: "#222222",
          secondary: "#8a5cf5",
          tertiary: "#14213D",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#161618",
          lightgray: "#393639",
          gray: "#646464",
          darkgray: "#d4d4d4",
          dark: "#ebebec",
          secondary: "#7b97aa",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
