import Link from "next/link";

export default function NotFound() {
  return <main className="editorial ed-not-found">
    <p className="ed-label">404</p><h1 className="ed-display ed-page-title">Page not found</h1>
    <Link className="ed-button" href="/#work">← Back to selected work</Link>
  </main>;
}
