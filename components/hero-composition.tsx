/**
 * Hero composition: Kandinsky's three form-colour pairs — red square,
 * blue circle, yellow triangle — built around the portrait.
 * Children of the .assemble group animate in once on load (see globals.css).
 */
export function HeroComposition({ portrait, name }: { portrait: string; name: string }) {
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label={`Portrait of ${name}`} className="h-auto w-full">
      <defs>
        <clipPath id="portrait-clip">
          <circle cx="330" cy="270" r="190" />
        </clipPath>
      </defs>
      <g className="assemble">
        <rect x="30" y="150" width="330" height="330" className="fill-signal" />
        <circle cx="455" cy="455" r="145" className="fill-cobalt" />
        <g>
          <circle cx="330" cy="270" r="190" className="fill-ink" />
          <image
            href={portrait}
            x="130"
            y="70"
            width="400"
            height="400"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#portrait-clip)"
            style={{ filter: "grayscale(1) contrast(1.1)" }}
          />
        </g>
        <path d="M400 0h200v200z" className="fill-sun" />
        <rect x="0" y="540" width="270" height="26" className="fill-ink" />
        <rect x="0" y="580" width="270" height="6" className="fill-ink" />
      </g>
    </svg>
  )
}
