import { SocialLinks } from "@/components/social-links"
import { getPersonalInfo } from "@/lib/data"

export function SiteFooter() {
  const personal = getPersonalInfo()

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="frame grid grid-cols-1 gap-x-10 gap-y-10 py-14 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 className="text-[clamp(2.25rem,4vw,3.25rem)]">Contact</h2>
          <svg viewBox="0 0 150 40" className="mt-6 h-10 w-auto" aria-hidden="true">
            <rect width="40" height="40" className="fill-signal" />
            <circle cx="75" cy="20" r="20" className="fill-cobalt" />
            <path d="M110 40 130 0l20 40z" className="fill-sun" />
          </svg>
        </div>

        <div className="lg:col-span-9">
          <a
            href={`mailto:${personal.email}`}
            className="block break-all text-[clamp(1.5rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-tight underline decoration-4 underline-offset-8 hover:decoration-sun"
          >
            {personal.email}
          </a>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3">
            <div className="border-t-4 border-paper pt-3">
              <dt className="font-bold lowercase">Phone</dt>
              <dd>
                <a href={`tel:${personal.phone}`} className="link">
                  {personal.phone}
                </a>
              </dd>
            </div>
            <div className="border-t-4 border-paper pt-3">
              <dt className="font-bold lowercase">Location</dt>
              <dd>{personal.location}</dd>
            </div>
            <div className="border-t-4 border-paper pt-3">
              <dt className="font-bold lowercase">Working hours</dt>
              <dd>Monday to Friday, 9am to 5pm CST</dd>
            </div>
          </dl>

          <div className="mt-10">
            <SocialLinks socialLinks={personal.social} />
          </div>

          <p className="mt-12 text-sm">© {new Date().getFullYear()} Timothy Rafferty</p>
        </div>
      </div>
    </footer>
  )
}
