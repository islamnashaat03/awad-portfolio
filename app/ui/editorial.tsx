import Link from "next/link";
import { externalProjectUrl, imageSource, projectHref, type Profile, type Project } from "../../lib/content";

export const focusAreas = ["Art Direction", "Visual Identity", "Editorial Design", "Campaign Imagery"];

export function SiteHeader({ profile }: { profile: Profile }) {
  return <header id="top" className="ed-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <Link href="/" className="ed-wordmark" aria-label={`${profile.name} — home`}>
      <strong>MA</strong><span className="red-square"/><span>{profile.name}</span>
    </Link>
    <nav aria-label="Main navigation">
      <Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
    </nav>
    <span className="ed-header-role"><span className="red-square"/>Art Direction</span>
  </header>;
}

export function ContactPanel({ profile, standalone = false }: { profile: Profile; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section id="contact" className="ed-contact" aria-labelledby="contact-title">
    <div>
      <p className="ed-label">Contact</p>
      <Heading className="ed-display" id="contact-title">{standalone ? "Get in touch" : "Let’s talk"}</Heading>
      <p>For art direction, visual identity and editorial enquiries.</p>
      <Link className="ed-button" href="/#work">Selected work <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="ed-contact-info">
      <p className="ed-label">Email</p>
      {profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a>
        : <p className="ed-label">Contact details to be supplied</p>}
    </div>
  </section>;
}

export function SiteFooter({ profile, demo }: { profile: Profile; demo: boolean }) {
  return <footer className="ed-footer ed-label">
    <span>© {new Date().getFullYear()} {profile.name}</span>
    {demo && <span>All projects are fictional studies. Artwork shown is concept imagery.</span>}
    <a href="#top">Back to top ↑</a>
  </footer>;
}

export function Media({ url, alt, demo, className = "", eager = false }: {
  url: string; alt: string; demo: boolean; className?: string; eager?: boolean;
}) {
  const src = imageSource(url);
  if (!src) return null;
  return <div className={`ed-media ${className}`}>
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    {demo && <span className="ed-concept ed-label">Concept imagery</span>}
  </div>;
}

const count = (value: number) => String(value).padStart(2, "0");

export function projectIndex(project: Project, projects: Project[]) {
  return `${count(projects.findIndex((item) => item.slug === project.slug) + 1)} / ${count(projects.length)}`;
}

function WorkCard({ project, index, demo, lead }: { project: Project; index: number; demo: boolean; lead?: boolean }) {
  const meta = [project.category, project.details?.year].filter(Boolean).join(" / ");
  return <Link className={`ed-card${lead ? " ed-card-lead" : ""}`} href={projectHref(project)}>
    <div className="ed-card-picture">
      <Media url={project.cover_url} alt={project.cover_alt} demo={demo} eager={lead} />
      <div className="ed-card-hover ed-label" aria-hidden="true">
        <div><strong>{externalProjectUrl(project.details?.externalUrl) ? "Visit project" : "Case study"}</strong><br />{meta}</div><span>↗</span>
      </div>
    </div>
    <div className="ed-card-text">
      <div><h3 className="ed-display">{project.title}</h3>
        {lead && project.details?.caption && <p>{project.details.caption}</p>}
        <p className="ed-label">{meta}</p>
      </div>
      <span className="ed-label">{count(index + 1)}</span>
    </div>
  </Link>;
}

export function SelectedWork({ projects, demo, standalone = false }: { projects: Project[]; demo: boolean; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const firstRow = projects.slice(0, 3);
  const rest = projects.slice(3);
  return <section id="work" className="ed-work" aria-labelledby="work-title">
    <div className="ed-work-title">
      <div><p className="ed-label">01 — Portfolio</p><Heading id="work-title" className="ed-display">Selected work</Heading></div>
      <span className="ed-label">({count(projects.length)}) Projects</span>
    </div>
    {firstRow.length > 0 ? <>
      <div className="ed-work-grid ed-work-grid-featured">
        {firstRow.map((project, index) => <WorkCard key={project.slug} project={project} index={index} demo={demo} lead={index === 0} />)}
      </div>
      {rest.length > 0 && <div className="ed-work-grid">
        {rest.map((project, index) => <WorkCard key={project.slug} project={project} index={index + 3} demo={demo} />)}
      </div>}
    </> : <p className="ed-empty">No projects have been published yet.</p>}
  </section>;
}
