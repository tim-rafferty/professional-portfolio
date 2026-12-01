import { ProjectCard } from "@/components/project-card"
import { ExperienceCard } from "@/components/experience-card"
import { EnhancedScrollIndicator } from "@/components/enhanced-scroll-indicator"
import { CredentialsSection } from "@/components/credentials-section"
import { PortfolioHeader } from "@/components/portfolio-header"
import { HeroComposition } from "@/components/hero-composition"
import { SiteFooter } from "@/components/site-footer"
import {
  getAllProjects,
  getAboutInfo,
  getExperienceInfo,
  getPersonalInfo,
  getReferencesInfo,
  getTechnicalSkillsInfo,
} from "@/lib/data"

type TechnicalSkills = Record<string, string[]>

const SKILL_SECTION_LABELS: Record<string, string> = {
  observability: "Observability & Monitoring",
  programmingLanguages: "Programming Languages",
  scriptingAndMarkup: "Scripting & Markup",
  devOpsAndInfrastructure: "DevOps & Infrastructure",
  apiAndIntegration: "API & Integration",
  toolsAndPlatforms: "Tools & Platforms",
  securityAndIdentity: "Security & Identity",
  softSkills: "Leadership & Soft Skills",
}

function titleFromKey(key: string) {
  if (SKILL_SECTION_LABELS[key]) return SKILL_SECTION_LABELS[key]
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

/* The three Bauhaus forms, plus a half circle, used as markers in the focus band. */
const FOCUS_SHAPES = [
  <rect key="square" width="28" height="28" className="fill-signal" />,
  <circle key="circle" cx="14" cy="14" r="14" className="fill-cobalt" />,
  <path key="triangle" d="M0 28 14 0l14 28z" className="fill-sun" />,
  <path key="half" d="M0 28a14 14 0 0 1 28 0z" className="fill-paper" />,
]

/* Reference blocks alternate between blue and yellow. */
const REFERENCE_TONES = ["bg-cobalt text-white", "bg-sun text-ink"]

export default function Home() {
  const personal = getPersonalInfo()
  const about = getAboutInfo()
  const projects = getAllProjects()
  const experience = getExperienceInfo()
  const technicalSkills = getTechnicalSkillsInfo() as TechnicalSkills
  const references = getReferencesInfo()

  const [firstName, ...restOfName] = personal.name.split(" ")
  const currentRole = experience[0]

  return (
    <>
      <PortfolioHeader />

      <main>
        {/* Hero */}
        <section className="frame grid grid-cols-1 items-center gap-x-10 gap-y-10 py-10 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3.5rem,11vw,10rem)] leading-[0.88] tracking-[-0.05em]">
              {firstName}
              <br />
              {restOfName.join(" ")}
            </h1>

            {currentRole && (
              <p className="mt-8 inline-block bg-ink px-3 py-1.5 text-lg font-bold lowercase leading-tight text-paper sm:text-xl">
                {currentRole.title} at {currentRole.company}
              </p>
            )}

            <p className="mt-6 max-w-[58ch] text-lg sm:text-xl">{about.bio}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${personal.email}`} className="btn btn-ink">
                Email Tim
              </a>
              <a href="#projects" className="btn btn-paper">
                See projects
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[420px]">
            <HeroComposition portrait={personal.avatar} name={personal.name} />
          </div>
        </section>

        {/* Professional focus */}
        <section aria-labelledby="focus-title" className="bg-ink text-paper">
          <div className="frame py-12 sm:py-14">
            <h2 id="focus-title" className="sr-only">
              Professional focus
            </h2>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {about.focus.map((item, index) => (
                <li key={index}>
                  <svg viewBox="0 0 28 28" className="mb-4 h-7 w-7" aria-hidden="true">
                    {FOCUS_SHAPES[index % FOCUS_SHAPES.length]}
                  </svg>
                  <p className="text-xl font-semibold leading-snug">{item}</p>
                </li>
              ))}
            </ul>

            <ul
              className="mt-10 flex flex-wrap gap-2 border-t-2 border-paper/40 pt-6"
              aria-label="Areas of expertise"
            >
              {personal.badges.map((badge) => (
                <li key={badge} className="border-2 border-paper px-2 py-0.5 text-sm font-medium leading-snug">
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="band border-t-0">
          <div className="band-grid">
            <h2 className="band-title">Experience</h2>
            <div className="band-body">
              {experience.map((job, index) => (
                <ExperienceCard
                  key={`${job.company}-${job.period}`}
                  title={job.title}
                  company={job.company}
                  period={job.period}
                  description={job.description}
                  achievements={job.achievements}
                  technologies={job.technologies}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="band">
          <div className="band-grid">
            <h2 className="band-title">Technical skills</h2>
            <div className="band-body">
              <div className="grid grid-cols-1 border-l-4 border-t-4 border-ink sm:grid-cols-2 xl:grid-cols-4">
                {Object.entries(technicalSkills ?? {}).map(([categoryKey, skills]) => {
                  if (!Array.isArray(skills) || skills.length === 0) return null

                  return (
                    <div key={categoryKey} className="border-b-4 border-r-4 border-ink p-5">
                      <h3 className="mb-3 text-xl normal-case leading-tight tracking-tight">
                        {titleFromKey(categoryKey)}
                      </h3>
                      <ul className="space-y-1">
                        {skills.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section id="credentials" className="band">
          <div className="band-grid">
            <h2 className="band-title">Credentials</h2>
            <div className="band-body">
              <CredentialsSection />
            </div>
          </div>
        </section>

        {/* References */}
        <section id="references" className="band">
          <div className="band-grid">
            <h2 className="band-title">References</h2>
            <div className="band-body grid grid-cols-1 gap-6 md:grid-cols-2">
              {references.map((reference, index) => (
                <figure
                  key={reference.name}
                  className={`flex flex-col justify-between gap-8 p-6 sm:p-8 ${REFERENCE_TONES[index % REFERENCE_TONES.length]}`}
                >
                  <blockquote className="text-xl font-medium leading-snug">“{reference.quote}”</blockquote>
                  <figcaption className="border-t-4 border-current pt-4">
                    <p className="text-xl font-extrabold leading-tight">{reference.name}</p>
                    <p>
                      {reference.title}, {reference.company}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="band">
          <div className="band-grid">
            <h2 className="band-title">Recent projects</h2>
            <div className="band-body grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  category={project.category}
                  image={project.thumbnailImage}
                  slug={project.slug}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <EnhancedScrollIndicator />
    </>
  )
}
