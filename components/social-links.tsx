import * as LucideIcons from "lucide-react"

interface SocialLink {
  platform: string
  url: string
  icon: string
}

interface SocialLinksProps {
  socialLinks: SocialLink[]
}

export function SocialLinks({ socialLinks }: SocialLinksProps) {
  return (
    <ul className="flex flex-wrap gap-3">
      {socialLinks.map((link) => {
        const IconComponent = LucideIcons[link.icon as keyof typeof LucideIcons] as React.ComponentType<any>

        return (
          <li key={link.platform}>
            <a
              href={link.url}
              className="flex items-center gap-2 border-4 border-paper px-4 py-2.5 font-bold lowercase leading-none text-paper hover:bg-paper hover:text-ink"
            >
              {IconComponent && <IconComponent className="h-4 w-4" aria-hidden="true" />}
              {link.platform}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
