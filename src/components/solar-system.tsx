import { Planet } from "@/components/planet"
import type { Project } from "@/data/projects"

/** Smallest and largest orbit, as a share of the drawing's width. */
const INNER = 33
const OUTER = 94

/**
 * Every project as a planet circling a sun. Planets jump to their card.
 * Hidden from screen readers and the keyboard, since the cards hold the same
 * content.
 */
export function SolarSystem({ projects }: { projects: Project[] }) {
  const gap = (OUTER - INNER) / Math.max(projects.length - 1, 1)

  return (
    <div aria-hidden className="solar-system">
      <span className="sun" />
      {projects.map((project, index) => (
        <div
          key={project.id}
          className="orbit"
          style={
            {
              width: `${INNER + gap * index}%`,
              "--start": `${(index * 137 + 40) % 360}deg`,
              "--lap": `${50 + index * 26}s`,
            } as React.CSSProperties
          }
        >
          <a href={`#${project.id}`} tabIndex={-1} className="orbit-planet">
            <Planet planet={project.planet} className="size-full" />
            <span className="orbit-label">{project.name}</span>
          </a>
        </div>
      ))}
    </div>
  )
}
