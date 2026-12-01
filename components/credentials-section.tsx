import Image from "next/image"
import { getCredentialsInfo } from "@/lib/data"

function CredentialItem({ logo, alt, title, detail }: { logo: string; alt: string; title: string; detail: string }) {
  return (
    <li className="flex items-center gap-4 border-ink p-5 [border-width:var(--rule)]">
      <div className="relative h-16 w-16 shrink-0 bg-white">
        <Image src={logo || "/placeholder.svg"} alt={alt} fill className="object-contain p-1" />
      </div>
      <div>
        <p className="text-lg font-bold leading-tight">{title}</p>
        <p className="text-base">{detail}</p>
      </div>
    </li>
  )
}

export function CredentialsSection() {
  const credentials = getCredentialsInfo()

  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
      <div>
        <h3 className="mb-4 text-2xl">Certifications</h3>
        <ul className="grid gap-4">
          {credentials.certifications.map((cert) => (
            <CredentialItem
              key={cert.name}
              logo={cert.logo}
              alt={`${cert.name} logo`}
              title={cert.name}
              detail={`${cert.issuer}, ${cert.date}`}
            />
          ))}
        </ul>
      </div>

      <div className="md:col-span-2">
        <h3 className="mb-4 text-2xl">Education</h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {credentials.education.map((edu) => (
            <CredentialItem
              key={edu.degree}
              logo={edu.logo}
              alt={`${edu.institution} logo`}
              title={edu.degree}
              detail={edu.institution}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
