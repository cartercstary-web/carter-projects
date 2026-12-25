import { ArrowDown, ArrowUpRight } from "lucide-react"

import { LinkButton } from "@/components/link-button"
import { ProjectList } from "@/components/project-list"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile, projects } from "@/data/projects"

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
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

      <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="flex flex-col items-start gap-6 py-20 sm:py-28">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {profile.name}&rsquo;s Projects
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            All of my development projects in one place, with links to the code
            and anything that&rsquo;s live.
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
