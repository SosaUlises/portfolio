import { Fragment } from "react"
import { projects } from "@/lib/projects"
import { reveal } from "@/lib/motion"
import { FeaturedProjectCard } from "@/components/portfolio/featured-project-card"

export function Projects() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <div className="border-t border-border/60 pt-10 sm:pt-14 lg:pt-16">
      {/* Section Header */}
      <div className="flex flex-col" {...reveal()}>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
          03 / PROYECTOS DESTACADOS
        </p>
        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-foreground leading-tight lg:leading-[1.2]">
          Software que construyo.
        </h2>
        <p className="mt-3 text-[15px] sm:text-base text-text-secondary max-w-2xl leading-relaxed">
          Una selección de proyectos donde aplico mis conocimientos para desarrollar soluciones tecnológicas a necesidades reales.
        </p>
      </div>

      {/* Featured Projects */}
      <div className="mt-12 sm:mt-16">
        {featuredProjects.map((project, index) => (
          <Fragment key={project.slug}>
            {index > 0 ? (
              <div
                className="border-t border-border/60 my-16 sm:my-20 lg:my-24"
                aria-hidden="true"
                {...reveal({ variant: "rule" })}
              />
            ) : null}
            <FeaturedProjectCard
              project={project}
              index={index}
              isPriority={index === 0}
            />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
