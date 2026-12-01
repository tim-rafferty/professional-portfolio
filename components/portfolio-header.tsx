import Link from "next/link"

const NAV = [
  { label: "experience", href: "/#experience" },
  { label: "skills", href: "/#skills" },
  { label: "credentials", href: "/#credentials" },
  { label: "references", href: "/#references" },
  { label: "projects", href: "/#projects" },
  { label: "contact", href: "/#contact" },
]

export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-paper">
      <div className="frame flex h-14 items-stretch justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 text-lg font-extrabold lowercase tracking-tight">
          {/* red square, blue circle, yellow triangle */}
          <svg viewBox="0 0 54 16" className="h-4 w-auto" aria-hidden="true">
            <rect width="16" height="16" className="fill-signal" />
            <circle cx="27" cy="8" r="8" className="fill-cobalt" />
            <path d="M38 16 46 0l8 16z" className="fill-sun" />
          </svg>
          Timothy Rafferty
        </Link>
        <nav aria-label="Sections" className="-mr-5 flex items-stretch overflow-x-auto sm:mr-0">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center whitespace-nowrap px-3 text-base font-semibold hover:bg-ink hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
