import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import { SkillTag } from "@/components/skill-tag"
import { getProjectBySlug } from "@/lib/data"
import { imageFit } from "@/lib/utils"
import { notFound } from "next/navigation"
import { EnhancedScrollIndicator } from "@/components/enhanced-scroll-indicator"
import { PortfolioHeader } from "@/components/portfolio-header"
import { SiteFooter } from "@/components/site-footer"

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <>
      <PortfolioHeader />

      <main>
        {/* Title block */}
        <section className="frame grid grid-cols-1 items-end gap-x-10 gap-y-8 py-10 sm:py-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/#projects" className="mb-8 inline-flex items-center gap-2 font-bold lowercase hover:text-signal">
              <ArrowLeft className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
              All projects
            </Link>
            <p className="mb-4">
              <span className="bg-ink px-3 py-1.5 font-bold lowercase leading-tight text-paper">{project.category}</span>
            </p>
            <h1 className="text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.04em]">{project.title}</h1>
            <p className="mt-6 max-w-[58ch] text-lg sm:text-xl">{project.shortDescription}</p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 bg-signal" aria-hidden="true" />
            <div className="relative aspect-[4/3] w-full overflow-hidden border-ink bg-white [border-width:var(--rule)]">
              <Image
                src={project.coverImage || "/placeholder.svg?height=320&width=800&text=Project+Cover"}
                alt=""
                fill
                priority
                className={imageFit(project.coverImage)}
              />
            </div>
          </div>
        </section>

        {/* Overview + details */}
        <section className="band">
          <div className="band-grid">
            <h2 className="band-title">Overview</h2>

            <div className="band-body grid grid-cols-1 gap-x-10 gap-y-10 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <div className="max-w-[68ch] space-y-4">
                  {project.description.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <h3 className="mb-4 mt-10 text-2xl">Key features</h3>
                <ul className="square-list max-w-[68ch] space-y-2">
                  {project.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>

                <h3 className="mb-4 mt-10 text-2xl">Technologies used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <SkillTag key={tech}>{tech}</SkillTag>
                  ))}
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-10 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        View live project
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View source code
                      </a>
                    )}
                  </div>
                )}
              </div>

              <aside className="self-start bg-sun p-6">
                <h3 className="mb-5 text-2xl">Project details</h3>
                <dl className="space-y-4">
                  <div className="border-t-4 border-ink pt-2">
                    <dt className="font-bold lowercase">Client</dt>
                    <dd>{project.client || "Personal Project"}</dd>
                  </div>
                  <div className="border-t-4 border-ink pt-2">
                    <dt className="font-bold lowercase">Timeline</dt>
                    <dd>{project.timeline}</dd>
                  </div>
                  <div className="border-t-4 border-ink pt-2">
                    <dt className="font-bold lowercase">Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="band">
            <div className="band-grid">
              <h2 className="band-title">Gallery</h2>
              <div className="band-body grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
                {project.gallery.map((image, index) => (
                  <figure key={index}>
                    <div className="relative aspect-[4/3] overflow-hidden border-ink bg-white [border-width:var(--rule)]">
                      <Image
                        src={image.url || `/placeholder.svg?height=192&width=300&text=Gallery+Image+${index + 1}`}
                        alt={image.caption || `Gallery image ${index + 1}`}
                        fill
                        className={`${imageFit(image.url)} object-top`}
                      />
                    </div>
                    {image.caption && <figcaption className="mt-3 text-base">{image.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* More projects */}
        {project.relatedProjects && project.relatedProjects.length > 0 && (
          <section className="band">
            <div className="band-grid">
              <h2 className="band-title">More projects</h2>
              <ul className="band-body grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.relatedProjects.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/projects/${related.slug}`}
                      className="flex h-full items-center gap-4 border-ink p-4 [border-width:var(--rule)] hover:bg-sun"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden border-2 border-ink bg-white">
                        <Image
                          src={related.image || "/placeholder.svg?height=64&width=64&text=Project"}
                          alt=""
                          fill
                          className={imageFit(related.image)}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{related.category}</p>
                        <h3 className="text-xl normal-case leading-tight tracking-tight">{related.title}</h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
      <EnhancedScrollIndicator />
    </>
  )
}
