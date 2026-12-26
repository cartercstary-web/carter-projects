import type { Project } from "@/data/projects"
import { cn } from "@/lib/utils"

/** A small shaded planet. Size it with `className`. */
export function Planet({
  planet,
  className,
}: {
  planet: Project["planet"]
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn("planet", planet.ringed && "planet-ringed", className)}
      style={{ "--planet": planet.color } as React.CSSProperties}
    />
  )
}
