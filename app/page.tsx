import Link from "next/link";
import { imageSource, type Project } from "../lib/content";
import { getPortfolio } from "../lib/portfolio";

export const dynamic = "force-dynamic";

function WorkTile({ project, demo }: { project: Project; demo: boolean }) {
  const cover = imageSource(project.cover_url);
  return (
    <Link className="work-link" href={`/work/${project.slug}`}>
      <figure>
        <div className="work-image">
          {cover && <img src={cover} alt={project.cover_alt} width="900" height="600" />}
          {demo && <span className="concept-label">Concept imagery</span>}
        </div>
        <figcaption><strong>{project.title}</strong><span>{project.category} <span aria-hidden="true">↗</span></span></figcaption>
      </figure>
    </Link>
  );
}

export default async function HomePage() {
  const { profile, projects, demo } = await getPortfolio();
  const [first, ...rest] = profile.name.trim().split(/\s+/);

  return (
    <div className="portfolio page-width" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-bar display">
        <a className="monogram" href="#top" aria-label="Home">MA</a>
        <nav aria-label="Main navigation">
          <a className="current" href="#top">Home</a><a href="#work">Work</a><a href="#about">About</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-name">
          <div className="hero-main">
            <h1 id="hero-name" className="display">{first}{rest.length > 0 && <span>{rest.join(" ")}</span>}</h1>
            <a className="work-jump display" href="#work"><span aria-hidden="true">↓</span> Selected work</a>
          </div>
          <div className="hero-facts display">
            <p>{profile.role}</p>
            <p>{profile.years_experience}+ years of experience</p>
          </div>
        </section>
        <section id="work" className="work-section" aria-labelledby="work-heading">
          <h2 id="work-heading" className="display">Selected work</h2>
          {projects.length ? <div className="work-grid">
            {projects.map((project) => <WorkTile key={project.slug} project={project} demo={demo} />)}
          </div> : <p className="empty-work">No projects have been published yet.</p>}
        </section>
        <section id="about" className="about-section" aria-labelledby="about-heading">
          <h2 id="about-heading" className="display">About</h2>
          <p>{profile.bio}</p>
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>}
        </section>
      </main>
      <footer className="site-footer display"><span>{profile.name}</span><a href="#top">Back to top <span aria-hidden="true">↑</span></a></footer>
    </div>
  );
}
