import type { Metadata } from "next";
import { getPortfolio } from "../../lib/portfolio";
import { ContactPanel, SelectedWork, SiteFooter, SiteHeader } from "../ui/editorial";

export const metadata: Metadata = { title: "Selected work" };
export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const { profile, projects, demo } = await getPortfolio();
  return <div className="editorial">
    <SiteHeader profile={profile} />
    <main id="main"><SelectedWork projects={projects} demo={demo} /><ContactPanel profile={profile} /></main>
    <SiteFooter profile={profile} demo={demo} />
  </div>;
}
