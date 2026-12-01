interface ExperienceCardProps {
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
  /** Show the achievements expanded on first render. */
  defaultOpen?: boolean
}

export function ExperienceCard({
  title,
  company,
  period,
  description,
  achievements,
  technologies,
  defaultOpen = false,
}: ExperienceCardProps) {
  return (
    <article className="grid grid-cols-1 gap-x-8 gap-y-3 border-t-2 border-ink py-8 first:border-t-0 first:pt-0 md:grid-cols-9">
      <p className="text-lg font-extrabold tabular-nums leading-tight md:col-span-2">{period}</p>

      <div className="md:col-span-7">
        <h3 className="text-2xl sm:text-3xl">{title}</h3>
        <p className="mt-2 flex items-center gap-2 text-lg font-semibold">
          <span className="inline-block h-3 w-3 bg-signal" aria-hidden="true" />
          {company}
        </p>

        <p className="mt-4 max-w-[68ch]">{description}</p>

        {achievements && achievements.length > 0 && (
          <details className="group mt-5" open={defaultOpen}>
            <summary className="inline-flex cursor-pointer list-none items-center gap-3 font-bold lowercase [&::-webkit-details-marker]:hidden">
              <span
                className="grid h-7 w-7 place-items-center bg-ink text-lg leading-none text-paper group-open:bg-signal"
                aria-hidden="true"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
              Key achievements ({achievements.length})
            </summary>
            <ul className="square-list mt-4 max-w-[68ch] space-y-3">
              {achievements.map((achievement, index) => (
                <li key={index}>{achievement}</li>
              ))}
            </ul>
          </details>
        )}

        {technologies && technologies.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies and skills">
            {technologies.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
