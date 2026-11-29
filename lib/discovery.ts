/**
 * Shared discovery registry for public routes and machine-readable surfaces.
 *
 * Content pages still come from `content/`; this file is the smaller source of
 * truth for route families, static pages, and machine endpoints that otherwise
 * tend to drift across llms.txt, sitemaps, /api, middleware, and docs.
 *
 * Keep this registry independent of filesystem-backed content loaders.
 */

export const PUBLIC_PAGES = [
  { path: "/", title: "Studio" },
  { path: "/privacy", title: "Privacy" },
  { path: "/terms", title: "Terms" },
] as const;

/** Public sections are independent of the formats retained at existing URLs. */
export const CONTENT_GROUPS = [
  {
    key: "projects",
    title: "Projects",
    icon: "projects",
    href: "/browse?type=projects",
    desc: "Things I’m learning to make, from software to experiments with sound and images. The work, the story behind it, and ways to explore further.",
    linkText: "Browse all projects →",
  },
  {
    key: "notes",
    title: "Notes",
    icon: "notes",
    href: "/browse?type=notes",
    desc: "What I’m trying, what changes my mind, and the questions I want to keep following. Observations and write-ups from the experiments.",
    linkText: "Browse all notes →",
  },
] as const;
export type ContentGroup = (typeof CONTENT_GROUPS)[number]["key"];

export const CONTENT_COLLECTION = {
  projects: {
    key: "projects",
    group: "projects",
    segment: "projects",
    searchType: "project",
    label: "Projects",
    singularLabel: "Project",
    description: "Software, tools, and experiments",
    routeDescription: "Projects",
    basePath: "/projects",
    indexPath: "/browse?type=projects",
    htmlPattern: "/projects/:slug",
    markdownPattern: "/projects/:slug.md",
  },
  notes: {
    key: "notes",
    group: "notes",
    segment: "notes",
    searchType: "note",
    label: "Notes",
    singularLabel: "Note",
    description: "Observations, experiments, and write-ups",
    routeDescription: "Notes (observations, experiments, and write-ups)",
    basePath: "/notes",
    indexPath: "/browse?type=notes",
    htmlPattern: "/notes/:slug",
    markdownPattern: "/notes/:slug.md",
  },
} as const;

export const CONTENT_COLLECTIONS = Object.values(CONTENT_COLLECTION);

export type ContentCollection = (typeof CONTENT_COLLECTIONS)[number];
export type SearchResultType = ContentCollection["searchType"];
export type ContentFormat = ContentCollection["key"];

export function contentGroup(format: ContentFormat): ContentGroup {
  return CONTENT_COLLECTION[format].group;
}

export function isContentFormat(value: string): value is ContentFormat {
  return Object.hasOwn(CONTENT_COLLECTION, value);
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl}${path}`;
}
