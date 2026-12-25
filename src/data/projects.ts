export type Project = {
  name: string
  description: string
  /** Main language or framework, used by the filter buttons. */
  language?: string
  tags?: string[]
  /** Source code link. */
  repo?: string
  /** Live site link. */
  live?: string
  /** Date of the last update, as YYYY-MM-DD. */
  updated?: string
}

export const profile = {
  name: "Carter",
  github: "https://github.com/cartercstary-web",
}

// Add a project by adding an entry here. They show in this order.
export const projects: Project[] = [
  {
    name: "Carter’s Projects",
    description:
      "This website: a simple home for my development projects, with search, language filters and dark mode.",
    language: "TypeScript",
    tags: ["Next.js", "shadcn/ui"],
    repo: "https://github.com/cartercstary-web/carter-projects",
    updated: "2026-12-25",
  },
]
