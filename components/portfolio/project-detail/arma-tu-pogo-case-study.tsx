import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Database,
  ExternalLink,
  FileCheck2,
  Github,
  Handshake,
  Laptop,
  Music,
  Server,
  Star,
} from "lucide-react"
import type { Project } from "@/lib/projects"
import { Button } from "@/components/ui/button"
import { reveal, type RevealDelay } from "@/lib/motion"

interface ArmaTuPogoCaseStudyProps {
  project: Project
}

const CORE_CAPABILITIES = [
  {
    icon: Music,
    title: "Gestión de proyectos musicales",
    description:
      "Los músicos administran múltiples bandas o proyectos con perfil público, enlaces, imagen y baja lógica para conservar el historial.",
  },
  {
    icon: CalendarDays,
    title: "Publicación y descubrimiento de eventos",
    description:
      "Los organizadores publican fechas con horarios, cupos, flyers y entrada informativa, visibles también en una cartelera pública filtrable.",
  },
  {
    icon: FileCheck2,
    title: "Postulaciones y contrataciones",
    description:
      "Permite postular proyectos activos o iniciar contrataciones por invitación directa, acompañadas de notificaciones internas persistentes.",
  },
  {
    icon: Handshake,
    title: "Negociación de ofertas y contraofertas",
    description:
      "Ambas partes intercambian propuestas económicas con trazabilidad hasta confirmar el acuerdo y fijar el monto pactado.",
  },
  {
    icon: Clock,
    title: "Gestión de disponibilidad",
    description:
      "Controla automáticamente solapamientos horarios del músico y el cupo máximo de proyectos al confirmar cada contratación.",
  },
  {
    icon: Star,
    title: "Valoraciones y reputación",
    description:
      "Al finalizar el evento, organizador y músico emiten una única reseña que construye reputación visible dentro de la plataforma.",
  },
] as const

const QUALITY_PILLARS = [
  {
    num: "01",
    title: "Autenticación y autorización",
    description:
      "Supabase Auth, control de acceso por roles (Músico y Organizador) y verificación de permisos y pertenencia de recursos del lado servidor.",
  },
  {
    num: "02",
    title: "Integridad de datos",
    description:
      "Validaciones estrictas con Zod, restricciones relacionales en PostgreSQL, políticas RLS en almacenamiento y control de concurrencia mediante transacciones.",
  },
  {
    num: "03",
    title: "Testing automatizado",
    description:
      "Pruebas unitarias y de integración con Vitest sobre lógica de negocio, complementadas con pruebas End-to-End en Playwright.",
  },
  {
    num: "04",
    title: "Integración continua",
    description:
      "GitHub Actions para automatizar las verificaciones de tipado, linting y suites de pruebas en entornos aislados antes de integrar cambios.",
  },
] as const

const COLLABORATIVE_PRACTICES = [
  "Desarrollo colaborativo full stack sobre Next.js, Prisma y Supabase.",
  "Documentación funcional y técnica mantenida como referencia compartida.",
  "Organización del trabajo mediante ramas independientes y Pull Requests.",
  "Revisión de código por pares y validaciones automatizadas en CI.",
] as const

export function ArmaTuPogoCaseStudy({ project }: ArmaTuPogoCaseStudyProps) {
  return (
    <article className="mx-auto max-w-[1200px] px-6 pt-8 pb-12 sm:py-16 md:py-20 text-left">
      {/* Back Navigation */}
      <nav aria-label="Navegación de retorno" className="mb-6 sm:mb-10 hero-enter-fade">
        <Link
          href="/#proyectos"
          className="group inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Volver a proyectos</span>
        </Link>
      </nav>

      {/* Hero Editorial */}
      <header>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 font-mono text-xs hero-enter hero-step-1">
          <span className="font-semibold uppercase tracking-wider text-primary">
            03 / CASO DE ESTUDIO
          </span>
          <span className="text-text-muted" aria-hidden="true">
            ·
          </span>
          <span className="text-text-muted uppercase tracking-wider">
            {project.category.toUpperCase()} · {(project.status ?? "En desarrollo").toUpperCase()}
          </span>
        </div>

        <div className="mt-4 sm:mt-5 hero-enter hero-step-2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Arma tu Pogo<span className="text-primary">.</span>
          </h1>
          <p className="mt-3 text-lg sm:text-2xl font-semibold tracking-tight text-foreground/90 max-w-3xl leading-snug">
            Marketplace de contratación musical para la escena independiente.
          </p>
        </div>

        <p className="mt-5 text-[15px] sm:text-lg leading-[1.7] sm:leading-[1.75] text-text-secondary max-w-3xl hero-enter hero-step-3">
          Plataforma web desarrollada en equipo que centraliza la gestión de eventos, proyectos musicales, postulaciones y negociaciones. Construida sobre Next.js, Prisma y Supabase, con especial atención a las reglas de negocio, la integridad de datos y la calidad del software.
        </p>

        {/* Metadata Strip & Actions */}
        <div className="mt-6 sm:mt-7 pt-5 border-t border-border/60 max-w-2xl hero-enter hero-step-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                Contexto
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                Proyecto académico colaborativo · Desarrollo Full Stack
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                Estado
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                <span className="text-sm font-medium text-amber-300">
                  {project.status ?? "En desarrollo"}
                </span>
              </div>
            </div>
          </div>

          {project.primaryTags && project.primaryTags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {project.primaryTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/70 bg-surface/80 px-2.5 py-1 font-mono text-xs text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
            {project.liveUrl ? (
              <Button
                asChild
                size="default"
                className="bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm h-9 sm:h-10 px-3.5 sm:px-4"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Ver aplicación</span>
                </a>
              </Button>
            ) : null}

            {project.repoUrl ? (
              <Button
                asChild
                variant={project.liveUrl ? "outline" : "default"}
                size="default"
                className={
                  project.liveUrl
                    ? "border-border/80 bg-surface/50 text-foreground hover:bg-surface hover:border-border transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm h-9 sm:h-10 px-3.5 sm:px-4"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm h-9 sm:h-10 px-3.5 sm:px-4"
                }
              >
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 font-mono"
                >
                  <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Repositorio en GitHub</span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        {/* Protagonist Screenshot inside Editorial Browser Window Frame */}
        <div className="mt-6 sm:mt-8 hero-enter-media hero-step-5">
          <div className="group relative w-full overflow-hidden rounded-2xl border border-border/70 bg-[#0F131A] shadow-2xl transition-[border-color,box-shadow] duration-300 ease-out [@media(hover:hover)]:hover:border-primary/40 [@media(hover:hover)]:hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#121620]/90 px-4 py-3 backdrop-blur">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="font-mono text-xs text-text-muted truncate max-w-[70%]">
                armatupogo.vercel.app
              </span>
              <div className="w-8" />
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e0e0e]">
              {project.imageUrl ? (
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt || "Pantalla principal de Arma tu Pogo"}
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                />
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <div className="mt-14 sm:mt-20 space-y-14 sm:space-y-20">
        {/* 01 / CONTEXTO Y SOLUCIÓN */}
        <section className="border-t border-border/60 pt-10 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start" {...reveal()}>
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                01 / CONTEXTO Y SOLUCIÓN
              </p>
              <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                Ordenar la contratación en la escena independiente.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15px] sm:text-base leading-[1.7] sm:leading-[1.75] text-text-secondary">
              <p>
                En el circuito independiente, músicos y organizadores suelen coordinar fechas mediante redes sociales y mensajes informales. La información sobre disponibilidad, cachés, negociaciones y antecedentes queda dispersa y sin trazabilidad.
              </p>
              <p>
                Arma tu Pogo centraliza ese proceso en una plataforma única que conecta perfiles artísticos, eventos, postulaciones, acuerdos económicos y reputación, registrando el monto acordado de cada fecha sin procesar pagos reales dentro del alcance del MVP.
              </p>
            </div>
          </div>
        </section>

        {/* 02 / FUNCIONALIDADES PRINCIPALES */}
        <section className="border-t border-border/60 pt-10 sm:pt-12">
          <div className="flex flex-col" {...reveal()}>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              02 / FUNCIONALIDADES PRINCIPALES
            </p>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
              El ciclo completo de contratación en un solo lugar.
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-text-secondary max-w-2xl leading-relaxed">
              Integra las experiencias de músicos, organizadores y público desde la publicación del recital hasta la valoración final.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {CORE_CAPABILITIES.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border/70 bg-surface/50 p-5 transition-[border-color,background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/40 hover:bg-surface/80 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
                  {...reveal({ delay: ((index % 3) + 1) as RevealDelay })}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 03 / ARQUITECTURA DEL SISTEMA */}
        <section className="border-t border-border/60 pt-10 sm:pt-12">
          <div className="flex flex-col" {...reveal()}>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              03 / ARQUITECTURA DEL SISTEMA
            </p>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
              Full stack integrado sobre Next.js App Router.
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-text-secondary max-w-2xl leading-relaxed">
              Arquitectura organizada en tres capas claras que separan la interfaz, la lógica de aplicación y la persistencia junto a los servicios de Supabase.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-border/70 bg-surface/40 p-5 sm:p-7" {...reveal({ delay: 1 })}>
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-5">
              {/* Tier 1: Interfaz */}
              <div
                className="flex-1 rounded-xl border border-border/80 bg-surface/70 p-4 sm:p-5 transition-[border-color,background-color] duration-200 hover:border-primary/40 hover:bg-surface/90"
                {...reveal({ delay: 1 })}
              >
                <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
                  <Laptop className="h-4 w-4" />
                  <span>Interfaz</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-foreground">
                  Next.js &amp; React
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs">
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    App Router
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Server Components
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Tailwind CSS
                  </span>
                </div>
              </div>

              {/* Connector 1 */}
              <div
                className="flex items-center justify-center py-1 lg:py-0 text-text-muted"
                {...reveal({ variant: "connector", delay: 2 })}
              >
                <div className="flex lg:flex-col items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  <span>Actions / REST</span>
                  <span className="text-primary hidden lg:inline">→</span>
                  <span className="text-primary lg:hidden">↓</span>
                </div>
              </div>

              {/* Tier 2: Aplicación */}
              <div
                className="flex-[1.3] rounded-xl border border-primary/40 bg-surface/90 p-4 sm:p-5 shadow-sm transition-[border-color,background-color] duration-200 hover:border-primary/60"
                {...reveal({ delay: 3 })}
              >
                <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
                  <Server className="h-4 w-4" />
                  <span>Aplicación</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-foreground">
                  Server Actions &amp; Route Handlers
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs">
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Zod
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Reglas de negocio
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Autorización por roles
                  </span>
                </div>
              </div>

              {/* Connector 2 */}
              <div
                className="flex items-center justify-center py-1 lg:py-0 text-text-muted"
                {...reveal({ variant: "connector", delay: 4 })}
              >
                <div className="flex lg:flex-col items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  <span>Prisma / SDK</span>
                  <span className="text-primary hidden lg:inline">→</span>
                  <span className="text-primary lg:hidden">↓</span>
                </div>
              </div>

              {/* Tier 3: Datos y servicios */}
              <div
                className="flex-1 rounded-xl border border-border/80 bg-surface/70 p-4 sm:p-5 transition-[border-color,background-color] duration-200 hover:border-primary/40 hover:bg-surface/90"
                {...reveal({ delay: 5 })}
              >
                <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
                  <Database className="h-4 w-4" />
                  <span>Datos y servicios</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-foreground">
                  PostgreSQL &amp; Supabase
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs">
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Prisma ORM
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Supabase Auth
                  </span>
                  <span className="rounded bg-background-elevated border border-border/40 px-2 py-0.5 text-text-secondary">
                    Supabase Storage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / CALIDAD Y SEGURIDAD */}
        <section className="border-t border-border/60 pt-10 sm:pt-12">
          <div className="flex flex-col" {...reveal()}>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              04 / CALIDAD Y SEGURIDAD
            </p>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
              Criterios de ingeniería y verificación continua.
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-text-secondary max-w-2xl leading-relaxed">
              Seguridad aplicada del lado servidor, consistencia relacional y pruebas automatizadas integradas al flujo de trabajo del repositorio.
            </p>
          </div>

          <div className="mt-8 border-t border-border/60 divide-y divide-border/60">
            {QUALITY_PILLARS.map((item, index) => (
              <div
                key={item.num}
                className="py-5 first:pt-5 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 items-start"
                {...reveal({ delay: (index + 1) as RevealDelay })}
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.num}
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="md:col-span-8 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 / DESARROLLO COLABORATIVO */}
        <section className="border-t border-border/60 pt-10 sm:pt-12 pb-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start" {...reveal()}>
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                05 / DESARROLLO COLABORATIVO
              </p>
              <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                Trabajo en equipo con prácticas profesionales.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15px] sm:text-base leading-[1.7] text-text-secondary">
              <p>
                Proyecto desarrollado en equipo para la materia <strong className="text-foreground font-semibold">Metodologías de Desarrollo Web</strong>, participando en la construcción colaborativa de la plataforma bajo una especificación compartida y estándares comunes de calidad.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary pt-1">
                {COLLABORATIVE_PRACTICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Navigation */}
      <footer
        className="mt-14 pt-10 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4"
        {...reveal({ variant: "fade" })}
      >
        <Link
          href="/#proyectos"
          className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Volver al catálogo de proyectos</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Ver aplicación</span>
            </a>
          ) : null}

          <Link
            href="/proyectos/entrenate"
            className="group inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-foreground transition-colors font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
          >
            <span>Caso de estudio: Entrenate</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </footer>
    </article>
  )
}
