import { ArrowDown, ArrowUpRight } from "lucide-react"

import { LinkButton } from "@/components/link-button"
import { ProjectList } from "@/components/project-list"
import { SolarSystem } from "@/components/solar-system"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile, projects } from "@/data/projects"

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b bg-background/90">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
          <a href="#top" className="text-sm font-semibold">
            {profile.name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-1">
            <LinkButton href="#projects" variant="ghost">
              Projects
            </LinkButton>
            {profile.github && (
              <LinkButton href={profile.github} variant="ghost">
                GitHub
              </LinkButton>
            )}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-5xl flex-1 overflow-x-clip px-6">
        <section className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-8">
          <div className="hero flex flex-col items-start gap-6">
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {profile.name}&rsquo;s Projects
            </h1>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground">
              All of my development projects in one place, with links to the
              code and anything that&rsquo;s live.
            </p>
            <div className="flex flex-wrap gap-2">
              <LinkButton href="#projects" size="lg">
                View projects
                <ArrowDown />
              </LinkButton>
              {profile.github && (
                <LinkButton href={profile.github} size="lg" variant="outline">
                  GitHub
                  <ArrowUpRight />
                </LinkButton>
              )}
            </div>
          </div>
          <SolarSystem projects={projects} />
        </section>

        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-20 pb-24"
        >
          <h2
            id="projects-heading"
            className="mb-6 text-2xl font-semibold tracking-tight"
          >
            Projects
          </h2>
          <ProjectList projects={projects} />
        </section>
      </main>

      <footer className="border-t">
        <p className="mx-auto w-full max-w-5xl px-6 py-6 text-sm text-muted-foreground">
          Built with Next.js and shadcn/ui.
        </p>
      </footer>
    </>
  )
}
