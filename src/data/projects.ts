export type Project = {
  /** Short name used in links, such as #mega-sports. */
  id: string
  name: string
  description: string
  /** Main language or framework, used by the filter buttons. */
  language?: string
  tags?: string[]
  /** Source code link. */
  repo?: string
  /** Live site link. */
  live?: string
  /** Shown when there is no public link yet. */
  status?: string
  /** Date of the last update, as YYYY-MM-DD. */
  updated?: string
  /** How the project looks as a planet, on its card and in the solar system. */
  planet: { color: string; ringed?: boolean }
}

export const profile = {
  name: "Carter",
  github: "https://github.com/cartercstary-web",
}

// Add a project by adding an entry here. They show in this order, and the
// first one orbits closest to the sun.
export const projects: Project[] = [
  {
    id: "mega-sports",
    name: "Mega Sports",
    description:
      "Free three-on-three basketball, football, baseball and hockey. Play solo, against random players or with a friend.",
    language: "JavaScript",
    tags: ["Game", "Three.js"],
    live: "https://rimlight-smoky.vercel.app",
    repo: "https://github.com/cartercstary-web/rimlight",
    updated: "2026-12-25",
    planet: { color: "#e8794a" },
  },
  {
    id: "high-on-life",
    name: "High on Life",
    description: "An original 3D sci-fi comedy shooter with talking alien guns.",
    language: "JavaScript",
    tags: ["Game", "Three.js"],
    live: "https://high-on-life-carter.vercel.app",
    updated: "2026-12-26",
    planet: { color: "#8fcf6a", ringed: true },
  },
  {
    id: "warlands",
    name: "Warlands",
    description:
      "A third-person 3D war survival shooter. Gather supplies, craft gear, then sail to other countries and capture their flags.",
    language: "JavaScript",
    tags: ["Game", "Three.js"],
    status: "Not public yet",
    updated: "2026-12-25",
    planet: { color: "#d9566b" },
  },
  {
    id: "world-war-conquest",
    name: "World war conquest",
    description:
      "A turn-based strategy game on a real world map. Pick any country, deploy troops and try to take over the rest.",
    language: "JavaScript",
    tags: ["Game"],
    status: "Not public yet",
    updated: "2026-12-25",
    planet: { color: "#4fa9b8" },
  },
  {
    id: "low-tide",
    name: "Low Tide",
    description:
      "Play as Wren, a courier with no car, taking jobs around the city of Port Marrow on foot and behind the wheel.",
    language: "JavaScript",
    tags: ["Game"],
    status: "Not public yet",
    updated: "2026-12-25",
    planet: { color: "#6f8fe8", ringed: true },
  },
  {
    id: "carters-projects",
    name: "Carter’s Projects",
    description:
      "This website: a simple home for my development projects, with search, language filters and dark mode.",
    language: "TypeScript",
    tags: ["Next.js", "shadcn/ui"],
    repo: "https://github.com/cartercstary-web/carter-projects",
    updated: "2026-12-26",
    planet: { color: "#c3b5d6" },
  },
]
