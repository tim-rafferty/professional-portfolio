import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PortfolioHeader } from "@/components/portfolio-header"

export default function ProjectNotFound() {
  return (
    <>
      <PortfolioHeader />
      <main className="frame grid min-h-[70vh] place-items-center py-16">
        <div className="max-w-xl">
          <svg viewBox="0 0 150 40" className="mb-8 h-12 w-auto" aria-hidden="true">
            <rect width="40" height="40" className="fill-signal" />
            <circle cx="75" cy="20" r="20" className="fill-cobalt" />
            <path d="M110 40 130 0l20 40z" className="fill-sun" />
          </svg>
          <h1 className="text-[clamp(2.5rem,7vw,5rem)]">Project not found</h1>
          <p className="mt-6 text-xl">This project doesn't exist or has moved. The full list is on the home page.</p>
          <Link href="/#projects" className="btn btn-ink mt-8">
            <ArrowLeft className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
            All projects
          </Link>
        </div>
      </main>
    </>
  )
}
