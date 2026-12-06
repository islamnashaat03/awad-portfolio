import Link from "next/link";
import { getPortfolio } from "../lib/portfolio";
import { ContactPanel, focusAreas, SelectedWork, SiteFooter, SiteHeader } from "./ui/editorial";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, projects, demo } = await getPortfolio();
  const [first, ...rest] = profile.name.trim().split(/\s+/);
  return <div className="editorial">
    <SiteHeader profile={profile} />
    <main id="main">
      <section className="ed-hero" aria-labelledby="hero-title">
        <div className="ed-hero-top ed-label"><span>Independent art direction</span><span>Portfolio — {new Date().getFullYear()}</span></div>
        <div className="ed-hero-center">
          <h1 className="ed-display" id="hero-title">{first}{rest.length > 0 && <span>{rest.join(" ")}</span>}</h1>
          <p className="ed-label ed-hero-note"><span className="red-square"/>Visual identity, editorial<br />systems and image-led campaigns</p>
        </div>
        <div className="ed-hero-bottom">
          <div><p className="ed-label">Discipline</p><p>{profile.role}</p></div>
          <div><p className="ed-label">Experience</p><p>{profile.years_experience}+ years of experience</p></div>
          <a className="ed-button" href="#work">View selected work <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <div className="ed-ticker ed-label" aria-label="Practice areas">{["Selected work", ...focusAreas, ...(demo ? ["Concept imagery"] : [])].map(item => <span key={item}>{item}</span>)}</div>
      <SelectedWork projects={projects} demo={demo} />
      <section className="ed-about-strip" id="about">
        <div><p className="ed-label">02 — About</p><ul className="ed-focus ed-label">{focusAreas.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h2 className="ed-display">Image-led work for brands and editorial projects</h2>
          <p>{profile.bio}</p><Link className="ed-button" href="/about">More about Muhamad <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <ContactPanel profile={profile} />
    </main>
    <SiteFooter profile={profile} demo={demo} />
  </div>;
}
