"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { externalProjectUrl, imageSource, previewProfile, previewProjects, type GalleryImage, type Profile, type Project, type ProjectDetails } from "../../lib/content";
import { createPortfolioClient } from "../../lib/supabase";

const db = typeof window === "undefined" ? null : createPortfolioClient();
const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
const blankProject: Project = {
  slug: "", title: "", category: "", summary: "", body: "", cover_url: "",
  cover_alt: "", position: 0, status: "draft",
};
const imageExtensions: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif",
};

function availableSlug(title: string, projects: Project[]) {
  const base = title.normalize("NFKD").toLowerCase().replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
  const taken = new Set(projects.map(({ slug }) => slug));
  let slug = base;
  for (let suffix = 2; taken.has(slug); suffix++) slug = `${base}-${suffix}`;
  return slug;
}

function byPosition(projects: Project[]) {
  return projects.toSorted((left, right) => left.position - right.position || left.slug.localeCompare(right.slug));
}

function AdminShell({ section, select, children, onSignOut }: {
  section: "projects" | "profile";
  select: (section: "projects" | "profile") => void;
  children: ReactNode;
  onSignOut?: () => void;
}) {
  return <div className="admin-shell">
    <aside className="admin-rail">
      <Link className="admin-monogram" href="/" aria-label="Portfolio home">MA<span>.</span></Link>
      <nav aria-label="Admin navigation">
        <button type="button" aria-current={section === "projects" ? "page" : undefined} onClick={() => select("projects")}>Projects</button>
        <button type="button" aria-current={section === "profile" ? "page" : undefined} onClick={() => select("profile")}>Profile</button>
        <Link href="/">Preview site ↗</Link>
        {onSignOut && <button type="button" onClick={onSignOut}>Sign out</button>}
      </nav>
    </aside>
    {children}
  </div>;
}

export function Dashboard() {
  const [gate, setGate] = useState<"loading" | "login" | "ready">(() => configured ? "loading" : "ready");
  const [section, setSection] = useState<"projects" | "profile">("projects");
  const [projects, setProjects] = useState<Project[]>(configured ? [] : previewProjects);
  const [profile, setProfile] = useState<Profile>(previewProfile);
  const [editor, setEditor] = useState<Project | null>(configured ? null : previewProjects[0]);
  const [originalSlug, setOriginalSlug] = useState(configured ? "" : previewProjects[0].slug);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const client = db;
    if (!client) return;

    let active = true;
    async function load(client: NonNullable<typeof db>) {
      const { data: { user } } = await client.auth.getUser();
      if (!active) return;
      if (!user) { setGate("login"); return; }
      const membership = await client.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
      if (!active) return;
      if (!membership.data) {
        await client.auth.signOut();
        if (active) {
          setMessage(membership.error ? "Could not verify admin access." : "This account does not have admin access.");
          setGate("login");
        }
        return;
      }
      const [work, site] = await Promise.all([
        client.from("portfolio_projects").select().order("position").order("id"),
        client.from("portfolio_profile").select().eq("id", true).single(),
      ]);
      if (!active) return;
      if (work.error || site.error) {
        setMessage("Could not load content. Confirm the database migration was applied, then sign in again.");
        setGate("login");
        return;
      }
      setProjects(work.data as Project[]);
      setProfile(site.data as Profile);
      setGate("ready");
    }
    void load(client);
    return () => { active = false; };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      const { error } = await db.auth.signInWithPassword({
        email: String(form.get("email")), password: String(form.get("password")),
      });
      if (error) throw error;
      window.location.reload();
    } catch {
      setMessage("Sign-in failed. Check your credentials and try again.");
    } finally { setBusy(false); }
  }

  async function signOut() {
    const result = await db?.auth.signOut();
    if (result?.error) { setMessage(result.error.message); return; }
    setGate("login");
    setProjects([]);
    setEditor(null);
    setProfile(previewProfile);
    setMessage("");
  }

  function editProject(project?: Project) {
    setEditor(project ?? blankProject);
    setOriginalSlug(project?.slug ?? "");
    setMessage("");
    requestAnimationFrame(() => document.getElementById("project-editor")?.scrollIntoView({ block: "nearest" }));
  }

  function editDetails(fields: Partial<ProjectDetails>) {
    setEditor(current => current && { ...current, details: { ...current.details, ...fields } });
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;
    const project = { ...editor, title: editor.title.trim(), category: editor.category.trim(),
      slug: originalSlug || availableSlug(editor.title, projects) };
    if (!project.title || !project.category) {
      setMessage("Enter a title and category.");
      return;
    }
    const externalUrl = project.details?.externalUrl?.trim() ?? "";
    if (externalUrl && !externalProjectUrl(externalUrl)) {
      setMessage("Enter a valid HTTPS project link.");
      return;
    }
    if (project.details) project.details = { ...project.details, externalUrl };
    if (project.cover_url && (!imageSource(project.cover_url) || !project.cover_alt.trim())) {
      setMessage("Add a valid cover image and describe it in the alt text.");
      return;
    }
    if (project.details?.gallery?.some(({ url, alt }) => !imageSource(url) || !alt.trim())) {
      setMessage("Each gallery image needs a valid URL and alt text.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      let saved = project;
      if (db) {
        const { id, ...fields } = project;
        const mutation = id ? db.from("portfolio_projects").update(fields).eq("id", id)
          : db.from("portfolio_projects").insert(fields);
        const { data, error } = await mutation.select().single();
        if (error) throw error;
        saved = data as Project;
      }
      setProjects((current) => byPosition([...current.filter((item) => item.slug !== originalSlug), saved]));
      setEditor(saved);
      setOriginalSlug(saved.slug);
      setMessage(db ? "Project saved." : "Project saved for this preview session.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the project.");
    } finally { setBusy(false); }
  }

  async function uploadImages(files: File[], target: "cover" | "gallery") {
    if (!db || !files.length) return;
    if (files.some(file => !imageExtensions[file.type] || file.size > 5 * 1024 * 1024)) {
      setMessage("Choose JPG, PNG, WebP, or AVIF images up to 5 MB each.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const bucket = db.storage.from("portfolio-media");
      const results = await Promise.allSettled(files.map(async file => {
        const { data, error } = await bucket.upload(
          `${crypto.randomUUID()}.${imageExtensions[file.type]}`, file, { contentType: file.type },
        );
        if (error) throw error;
        return { url: bucket.getPublicUrl(data.path).data.publicUrl, alt: "" };
      }));
      const uploaded = results.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
      if (uploaded.length) {
        setEditor(current => {
          if (!current) return current;
          if (target === "cover") return { ...current, cover_url: uploaded[0].url };
          return { ...current, details: { ...current.details, gallery: [...(current.details?.gallery ?? []), ...uploaded] } };
        });
      }
      const failed = results.length - uploaded.length;
      setMessage(failed
        ? `${failed} image(s) could not be uploaded. Retry those files. ${uploaded.length ? "Add alt text to the uploaded images and save." : ""}`
        : "Upload complete. Add alt text and save the project.");
    } finally { setBusy(false); }
  }

  function editGalleryImage(index: number, fields: Partial<GalleryImage>) {
    editDetails({ gallery: editor?.details?.gallery?.map((image, position) =>
      position === index ? { ...image, ...fields } : image) });
  }

  async function deleteProject() {
    if (!editor || !originalSlug || !window.confirm(`Delete “${editor.title}”?`)) return;
    setBusy(true);
    setMessage("");
    try {
      if (db) {
        const { error } = await db.from("portfolio_projects").delete().eq("id", editor.id).select("id").single();
        if (error) throw error;
      }
      setProjects((current) => current.filter((item) => item.slug !== originalSlug));
      setEditor(null);
      setOriginalSlug("");
      setMessage(db ? "Project deleted." : "Project deleted from this preview session.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete the project.");
    } finally { setBusy(false); }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile.name.trim() || !profile.role.trim()) { setMessage("Enter a name and role."); return; }
    setBusy(true);
    setMessage("");
    try {
      if (db) {
        const { id, ...fields } = profile;
        const { error } = await db.from("portfolio_profile").update(fields).eq("id", id).select("id").single();
        if (error) throw error;
      }
      setMessage(db ? "Profile saved." : "Profile saved for this preview session.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the profile.");
    } finally { setBusy(false); }
  }

  if (gate === "loading") return <main className="admin-login"><p role="status">Checking sign-in…</p></main>;
  if (gate === "login") return <main className="admin-login">
    <Link href="/">← Portfolio</Link>
    <h1>Sign in</h1>
    <form onSubmit={signIn}>
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <button className="admin-button" disabled={busy}>Sign in</button>
    </form>
    {message && <p role="status">{message}</p>}
  </main>;

  const cover = editor ? imageSource(editor.cover_url) : "";
  const gallery = editor?.details?.gallery ?? [];
  return <AdminShell section={section} select={(next) => { setSection(next); setMessage(""); }} onSignOut={configured ? signOut : undefined}>
    <main className={`admin-main${section === "projects" && editor ? " has-editor" : ""}`}>
      <div className="admin-content">
        {!configured && <p className="demo-notice">Demo mode. Edits stay in this session and do not change the public site.</p>}
        <div className="admin-heading">
          <h1>{section === "projects" ? "Projects" : "Profile"}</h1>
          {section === "projects" && <button type="button" className="admin-button" disabled={busy} onClick={() => editProject()}>＋ New project</button>}
        </div>
        <p className="admin-message" aria-live="polite">{message}</p>
        {section === "projects" ? (
          projects.length ? <table className="projects-table">
            <thead><tr><th scope="col">Title</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>{projects.map((project) => {
              const thumbnail = imageSource(project.cover_url);
              return <tr key={project.slug} className={originalSlug === project.slug && editor ? "selected" : ""}>
                <th scope="row"><div className="project-title">
                  {thumbnail && <img src={thumbnail} alt="" width="64" height="55" />}
                  <div>{project.title}{!configured && <small>Concept work</small>}</div>
                </div></th>
                <td>{project.category}</td>
                <td><span className={`project-status ${project.status}`}>{project.status}</span></td>
                <td><button type="button" className="text-button" disabled={busy} aria-label={`Edit ${project.title}`} onClick={() => editProject(project)}>Edit <span aria-hidden="true">→</span></button></td>
              </tr>;
            })}</tbody>
          </table> : <p>No projects yet.</p>
        ) : <form className="profile-form" onSubmit={saveProfile}>
          <fieldset disabled={busy}>
            <label>Name<input value={profile.name} required onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label>
            <label>Role<input value={profile.role} required onChange={(event) => setProfile({ ...profile, role: event.target.value })} /></label>
            <label>Years of experience<input type="number" min="0" max="100" value={profile.years_experience} required onChange={(event) => setProfile({ ...profile, years_experience: Number(event.target.value) })} /></label>
            <label>About<textarea rows={4} value={profile.bio} onChange={(event) => setProfile({ ...profile, bio: event.target.value })} /></label>
            <label>Public email<input type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></label>
            <button className="admin-button save">Save profile</button>
          </fieldset>
        </form>}
      </div>
      {section === "projects" && editor && <section id="project-editor" className="project-editor" aria-labelledby="editor-title">
        <button type="button" className="text-button" disabled={busy} onClick={() => setEditor(null)}>← Back to projects</button>
        <h2 id="editor-title">{originalSlug ? "Edit project" : "New project"}</h2>
        <form onSubmit={saveProject}>
          <fieldset disabled={busy}>
            <label>Title<input required value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value })} /></label>
            <label>External project link <small>Optional. Leave blank to use the project’s own page.</small><input type="url" placeholder="https://" value={editor.details?.externalUrl ?? ""} onChange={event => editDetails({ externalUrl: event.target.value })} /></label>
            {!editor.details?.externalUrl?.trim() && editor.title.trim() && <p><small>Page URL /work/{originalSlug || availableSlug(editor.title, projects)}</small></p>}
            <label>Category<input required value={editor.category} onChange={(event) => setEditor({ ...editor, category: event.target.value })} /></label>
            <label>Summary<textarea rows={3} value={editor.summary} onChange={(event) => setEditor({ ...editor, summary: event.target.value })} /></label>
            <label>Case study<textarea rows={5} value={editor.body} onChange={(event) => setEditor({ ...editor, body: event.target.value })} /></label>
            {cover && <img className="cover-preview" src={cover} alt={editor.cover_alt} width="600" height="400" />}
            {configured && <label>Upload public cover image <small>JPG, PNG, WebP, or AVIF, up to 5 MB.</small><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void uploadImages(files, "cover");
            }} /></label>}
            <label>Cover image URL<input value={editor.cover_url} onChange={(event) => setEditor({ ...editor, cover_url: event.target.value })} /></label>
            <label>Cover alt text<input value={editor.cover_alt} onChange={(event) => setEditor({ ...editor, cover_alt: event.target.value })} /></label>
            <details className="draft-preview">
              <summary>Case study sections and gallery</summary>
              <div className="editor-pair">
                <label>Year<input inputMode="numeric" maxLength={4} value={editor.details?.year ?? ""} onChange={event => editDetails({ year: event.target.value })} /></label>
                <label>Discipline<input value={editor.details?.discipline ?? ""} onChange={event => editDetails({ discipline: event.target.value })} /></label>
              </div>
              <label>Cover caption<input value={editor.details?.caption ?? ""} onChange={event => editDetails({ caption: event.target.value })} /></label>
              <label>The brief<textarea rows={3} value={editor.details?.brief ?? ""} onChange={event => editDetails({ brief: event.target.value })} /></label>
              <label>My role <small>One responsibility per line.</small><textarea rows={3} value={editor.details?.role ?? ""} onChange={event => editDetails({ role: event.target.value })} /></label>
              <label>Creative direction<textarea rows={3} value={editor.details?.direction ?? ""} onChange={event => editDetails({ direction: event.target.value })} /></label>
              {configured && <label>Upload gallery images <small>Select multiple JPG, PNG, WebP, or AVIF files, up to 5 MB each. Uploaded files have public URLs.</small><input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => {
                const files = Array.from(event.currentTarget.files ?? []);
                event.currentTarget.value = "";
                void uploadImages(files, "gallery");
              }} /></label>}
              {gallery.map((image, index) => <div key={index}>
                {imageSource(image.url) && <img className="cover-preview" src={imageSource(image.url)} alt={image.alt} width="600" height="400" />}
                <label>Image {index + 1} URL<input required value={image.url} onChange={event => editGalleryImage(index, { url: event.target.value.trim() })} /></label>
                <label>Image {index + 1} alt text<input required value={image.alt} onChange={event => editGalleryImage(index, { alt: event.target.value })} /></label>
                <button type="button" className="text-button" onClick={() => editDetails({ gallery: gallery.filter((_, position) => position !== index) })}>Remove image {index + 1}</button>
              </div>)}
              <button type="button" className="text-button" onClick={() => editDetails({ gallery: [...gallery, { url: "", alt: "" }] })}>Add image by URL</button>
            </details>
            <div className="editor-pair">
              <label>Status<select value={editor.status} onChange={(event) => setEditor({ ...editor, status: event.target.value === "published" ? "published" : "draft" })}><option value="draft">Draft</option><option value="published">Published</option></select></label>
              <label>Sort order<input type="number" value={editor.position} onChange={(event) => setEditor({ ...editor, position: Number(event.target.value) })} /></label>
            </div>
            <details className="draft-preview">
              <summary>Preview project</summary>
              <div className="draft-preview-body">
                <p>{editor.category}</p>
                <h3>{editor.title || "Untitled project"}</h3>
                <p>{editor.summary}</p>
                {cover && <img src={cover} alt={editor.cover_alt} width="600" height="400" />}
                <p>{editor.body}</p>
                {gallery.map((image, index) => imageSource(image.url) && <img key={index} src={imageSource(image.url)} alt={image.alt} width="600" height="400" />)}
              </div>
            </details>
            <button className="admin-button save">Save project</button>
            {originalSlug && <button type="button" className="text-button delete" onClick={deleteProject}>Delete project</button>}
          </fieldset>
        </form>
      </section>}
    </main>
  </AdminShell>;
}
