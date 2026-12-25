import { ArrowUpRight, Code } from "lucide-react"

import { LinkButton } from "@/components/link-button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Project } from "@/data/projects"

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

export function ProjectCard({ project }: { project: Project }) {
  const badges = [project.language, ...(project.tags ?? [])].filter(
    (badge): badge is string => Boolean(badge)
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <h3>{project.name}</h3>
        </CardTitle>
        {project.updated && (
          <p className="text-xs text-muted-foreground">
            Updated{" "}
            <time dateTime={project.updated}>
              {dateFormat.format(new Date(project.updated))}
            </time>
          </p>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <CardDescription className="leading-relaxed">
          {project.description}
        </CardDescription>
        {badges.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5">
            {badges.map((badge) => (
              <Badge key={badge} variant="secondary">
                {badge}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      {(project.repo || project.live) && (
        <CardFooter className="gap-2">
          {project.live && (
            <LinkButton
              href={project.live}
              aria-label={`Visit ${project.name}`}
              size="sm"
            >
              Visit
              <ArrowUpRight />
            </LinkButton>
          )}
          {project.repo && (
            <LinkButton
              href={project.repo}
              aria-label={`View code for ${project.name}`}
              size="sm"
              variant="outline"
            >
              <Code />
              Code
            </LinkButton>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
