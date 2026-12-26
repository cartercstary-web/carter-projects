"use client"

import { Search } from "lucide-react"
import { useState } from "react"

import { ProjectCard } from "@/components/project-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Project } from "@/data/projects"

export function ProjectList({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState<string | null>(null)

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-dashed px-6 py-16 text-center text-sm text-muted-foreground">
        No projects here yet. Check back soon.
      </p>
    )
  }

  const languages = [
    ...new Set(projects.flatMap((project) => project.language ?? [])),
  ].sort()
  const search = query.trim().toLowerCase()
  const visible = projects.filter(
    (project) =>
      (!language || project.language === language) &&
      [
        project.name,
        project.description,
        project.language,
        ...(project.tags ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            className="pl-8"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        {languages.length > 1 && (
          <div
            role="group"
            aria-label="Filter by language"
            className="flex flex-wrap gap-1"
          >
            {[null, ...languages].map((option) => (
              <Button
                key={option ?? "all"}
                size="sm"
                variant={language === option ? "secondary" : "ghost"}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
              >
                {option ?? "All"}
              </Button>
            ))}
          </div>
        )}
      </div>
      {visible.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.id} id={project.id} className="project">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-sm text-muted-foreground">
          No projects match your search.
        </p>
      )}
    </div>
  )
}
