# My professional website

Designed this site to be easily customizable through a JSON data file, still working on making additional updates.

### JSON structure

1. **Meta**: Contains metadata about the website, such as the title and description.
2. **Personal**: Contains personal information like name, title, location, contact details, and social media links.
3. **About**: Contains information about yourself, including bio, professional focus, languages, and interests.
4. **Navigation**: Contains the navigation menu items.
5. **Experience**: Contains your work experience details.
6. **Credentials**: Contains your certifications, education, and skills.
7. **Technical Skills**: Contains your technical skills categorized by type.

**Core Technologies**
- React: All components and outputs are React-based
- Tailwind CSS: Used for styling
- TypeScript: Component code
- ShadCN UI: Design and UI
- Lucide Icons: Icons
- Jost (via @fontsource-variable/jost): the single typeface, self-hosted

**Design**

Bauhaus-inspired: paper and ink plus red, yellow and blue; red square, blue circle, yellow triangle; lowercase geometric headings; heavy rules, no radius, shadows or gradients. Colours and rules are tokens at the top of `app/globals.css` (`--paper`, `--ink`, `--signal`, `--sun`, `--cobalt`, `--rule`). The hero artwork is `components/hero-composition.tsx`.

The earlier p5js background (`components/sketch.tsx`, `components/p5-background.tsx`) is still in the repo but no longer mounted.
