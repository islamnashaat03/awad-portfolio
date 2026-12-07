import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getPortfolio, getProject } from "../../../lib/portfolio";
import { externalProjectUrl, previewProjects, projectHref } from "../../../lib/content";
import { ContactPanel, Media, projectIndex, SiteFooter, SiteHeader } from "../../ui/editorial";

export function generateStaticParams() {
  return process.env.PORTFOLIO_STATIC_REVIEW === "1"
    ? previewProjects.map(({ slug }) => ({ slug }))
    : [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { project } = await getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { profile, projects, demo } = await getPortfolio();
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const externalUrl = externalProjectUrl(project.details?.externalUrl);
  if (externalUrl) redirect(externalUrl);
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const details = project.details;
  const gallery = details?.gallery ?? [];

  return <div className="editorial">
    <SiteHeader profile={profile} />
    <main id="main">
      <article className="ed-study">
        <div className="ed-hero-top ed-label"><Link href="/#work">← Selected work</Link><span>{projectIndex(project, projects)}</span></div>
        <div className="ed-study-title">
          <p className="ed-label">{project.category}</p>
          <h1 className="ed-display ed-page-title">{project.title}</h1>
          <div className="ed-study-meta">
            <div><p className="ed-label">Discipline</p><p>{details?.discipline || project.category}</p></div>
            {details?.year && <div><p className="ed-label">Year</p><p>{details.year}</p></div>}
            <p>{project.summary}</p>
          </div>
        </div>
        <Media url={project.cover_url} alt={project.cover_alt} demo={demo} className="ed-study-cover" eager />
        {details?.caption && <p className="ed-label ed-study-caption">{details.caption}</p>}
        {details?.brief && <section className="ed-study-row"><h2 className="ed-label">01 — The brief</h2><p>{details.brief}</p></section>}
        {details?.role && <section className="ed-study-row"><h2 className="ed-label">02 — My role</h2><ul>{details.role.split(/\n/).filter(Boolean).map((role, i) => <li key={i}>{role}</li>)}</ul></section>}
        {details?.direction && <section className="ed-study-row"><h2 className="ed-label">03 — Creative direction</h2><p>{details.direction}</p></section>}
        {project.body && <section className="ed-study-row"><h2 className="ed-label">Case study</h2><div>{project.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div></section>}
        {gallery.length > 0 && <section className="ed-gallery"><h2 className="ed-label">04 — Gallery</h2><div>
          {gallery.map(({ url, alt }, i) => <Media key={`${url}-${i}`} url={url} alt={alt} demo={demo} className={i === 0 ? "ed-gallery-wide" : ""} />)}
        </div></section>}
        {next && <Link className="ed-next" href={projectHref(next)}><span className="ed-label">Next project</span><strong className="ed-display">{next.title}</strong><span aria-hidden="true">↗</span></Link>}
        <Link className="ed-button" href="/#work">← Back to selected work</Link>
      </article>
      <ContactPanel profile={profile} />
    </main>
    <SiteFooter profile={profile} demo={demo} />
  </div>;
}
