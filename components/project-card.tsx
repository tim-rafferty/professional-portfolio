import Image from "next/image"
import Link from "next/link"
import { imageFit } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  category: string
  image: string
  slug: string
}

export function ProjectCard({ title, category, image, slug }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group flex h-full flex-col border-ink bg-paper transition-transform [border-width:var(--rule)] hover:-translate-x-1 hover:-translate-y-1 hover:[box-shadow:8px_8px_0_hsl(var(--ink))] motion-reduce:transform-none"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b-4 border-ink bg-white">
        <Image
          src={image || "/placeholder.svg?height=192&width=300&text=Project+Image"}
          alt=""
          fill
          className={imageFit(image)}
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 group-hover:bg-sun">
        <p className="text-sm font-semibold">{category}</p>
        <h3 className="text-xl normal-case leading-tight tracking-tight">{title}</h3>
      </div>
    </Link>
  )
}
