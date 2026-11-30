import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import type { Project } from "@/lib/projects"
import { Button } from "@/components/ui/button"
import { reveal } from "@/lib/motion"

interface FeaturedProjectCardProps {
  project: Project
  index: number
  isPriority?: boolean
}

function getWindowLabel(project: Project): string {
  if (project.liveUrl) {
    return project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
  }
  if (project.previewLabel) {
    return project.previewLabel
  }
  return project.slug
}

export function FeaturedProjectCard({
  project,
  index,
  isPriority = false,
}: FeaturedProjectCardProps) {
  const isReversed = index % 2 === 1
  const projectNumber = String(index + 1).padStart(2, "0")
  const windowLabel = getWindowLabel(project)
  const isLightFrame = project.previewTheme === "light"
  const objectPositionClass =
    project.imagePosition === "top" ? "object-top" : "object-center"

  const mediaReveal = isReversed
    ? reveal({ variant: "media", delayLg: 2 })
    : reveal({ variant: "media" })

  const stepReveal = (delay: 1 | 2 | 3 | 4 | 5) =>
    isReversed
      ? reveal({ delay, delayLg: (delay - 1) as 0 | 1 | 2 | 3 | 4 })
      : reveal({ delay })

  const hasSplitRepos = Boolean(project.frontendRepoUrl || project.backendRepoUrl)

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Visual Frame (7 cols desktop) */}
      <div
        className={isReversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}
        {...mediaReveal}
      >
        <div className="group relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-[#141923] via-[#0F131A] to-[#0A0D13] shadow-xl transition-[border-color,box-shadow] duration-300 ease-out hover:border-primary/40 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)] flex flex-col justify-between">
          {/* Mockup Window Header */}
          <div className="z-10 flex items-center justify-between border-b border-border/60 bg-[#121620]/90 px-4 py-2.5 backdrop-blur">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </div>
            <span className="font-mono text-[11px] text-text-muted/80 truncate max-w-[70%]">
              {windowLabel}
            </span>
            <div className="w-8" />
          </div>

          {/* Real Screenshot Preview */}
          <div
            className={[
              "relative flex-1 w-full h-full overflow-hidden",
              isLightFrame ? "bg-white" : "bg-[#0e0e0e]",
            ].join(" ")}
          >
            {project.imageUrl ? (
              <Image
                src={project.imageUrl}
                alt={project.imageAlt || `Vista previa de ${project.title}`}
                fill
                className={[
                  "object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                  objectPositionClass,
                ].join(" ")}
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority={isPriority}
              />
            ) : null}
            {/* Subtle dark gradient overlay at bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0A0D13] via-[#0A0D13]/60 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Editorial Content (5 cols desktop) */}
      <div
        className={[
          "lg:col-span-5 flex flex-col space-y-5",
          isReversed ? "lg:order-1" : "",
        ].join(" ")}
      >
        {/* Index & Badges */}
        <div className="flex flex-wrap items-center gap-2.5" {...stepReveal(1)}>
          <span className="font-mono text-xs font-bold text-primary tracking-wider">
            {projectNumber}
          </span>
          <span className="font-mono text-xs text-text-muted">/</span>
          <span className="font-mono text-xs font-semibold text-text-muted uppercase tracking-wider">
            {project.category}
          </span>
          {project.status ? (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
              {project.status}
            </span>
          ) : null}
        </div>

        {/* Title & Type */}
        <div {...stepReveal(2)}>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {project.title}
          </h3>
          {project.type ? (
            <p className="mt-1 font-mono text-xs text-text-muted">
              {project.type}
            </p>
          ) : null}
        </div>

        {/* Description */}
        <p
          className="text-[15px] sm:text-base leading-[1.7] text-text-secondary text-left"
          {...stepReveal(3)}
        >
          {project.summary}
        </p>

        {/* Technologies (Max 4-5) */}
        {project.primaryTags && project.primaryTags.length > 0 ? (
          <div className="space-y-2 pt-1" {...stepReveal(4)}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              Tecnologías principales:
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.primaryTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/70 bg-surface/80 px-2.5 py-1 font-mono text-xs text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-3" {...stepReveal(5)}>
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm"
          >
            <Link
              href={`/proyectos/${project.slug}`}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <span>Ver caso de estudio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          {project.liveUrl ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                <span>Demo</span>
              </a>
            </Button>
          ) : null}

          {hasSplitRepos ? (
            <>
              {project.frontendRepoUrl ? (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border"
                >
                  <a
                    href={project.frontendRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Frontend</span>
                  </a>
                </Button>
              ) : null}

              {project.backendRepoUrl ? (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border"
                >
                  <a
                    href={project.backendRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Backend</span>
                  </a>
                </Button>
              ) : null}
            </>
          ) : project.repoUrl ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border"
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </Button>
          ) : null}

          {project.docsUrl ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border"
            >
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                <span>Swagger</span>
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  )
}
