import Link from "next/link";
import { notFound } from "next/navigation";
import { imageSource } from "../../../lib/content";
import { getProject } from "../../../lib/portfolio";

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { project, demo } = await getProject(slug);
  if (!project) notFound();
  const cover = imageSource(project.cover_url);

  return (
    <main className="portfolio page-width case-study">
      <header className="site-bar display">
        <Link className="monogram" href="/" aria-label="Home">MA</Link><Link href="/#work">← Selected work</Link>
      </header>
      <div className="case-header">
        <p>{project.category}{demo && " / Concept imagery"}</p>
        <h1 className="display">{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
      </div>
      {cover && <img className="case-cover" src={cover} alt={project.cover_alt} width="1200" height="800" />}
      <div className="case-body">
        {project.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <footer className="site-footer display"><Link href="/#work">← Back to work</Link></footer>
    </main>
  );
}
