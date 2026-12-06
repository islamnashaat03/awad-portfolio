import type { Metadata } from "next";
import { profilePreview } from "../../lib/editorial-preview";
import { getPortfolio } from "../../lib/portfolio";
import { ContactPanel, focusAreas, Media, SiteFooter, SiteHeader } from "../ui/editorial";

export const metadata: Metadata = { title: "About" };
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { profile, demo } = await getPortfolio();
  const [first, ...rest] = profile.name.trim().split(/\s+/);
  return <div className="editorial">
    <SiteHeader profile={profile} />
    <main id="main">
      <section className="ed-about-page">
        <div className="ed-hero-top ed-label"><span>About</span><span>Profile — {new Date().getFullYear()}</span></div>
        <h1 className="ed-display ed-page-title">{first}{rest.length > 0 && <span>{rest.join(" ")}</span>}</h1>
        <div className="ed-about-meta"><div><p className="ed-label">Role</p><p>{profile.role}</p></div><div><p className="ed-label">Experience</p><p>{profile.years_experience}+ years of experience</p></div></div>
        <div className={`ed-bio${demo ? " ed-bio-portrait" : ""}`}>
          {demo && <Media url={profilePreview.portrait} alt="Anonymous studio portrait used as a placeholder" demo className="ed-portrait" />}
          <div>
            <h2 className="ed-label">Biography</h2>
            <p>{profile.bio}</p>
            {demo && <p>He works closely with photographers, designers and writers from the first reference to the final file, treating art direction as a single continuous decision.</p>}
            <h2 className="ed-label">Focus</h2>
            <ul className="ed-focus ed-label">{focusAreas.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
      <ContactPanel profile={profile} />
    </main>
    <SiteFooter profile={profile} demo={demo} />
  </div>;
}
