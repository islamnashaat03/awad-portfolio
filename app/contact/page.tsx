import type { Metadata } from "next";
import { getPortfolio } from "../../lib/portfolio";
import { ContactPanel, SiteFooter, SiteHeader } from "../ui/editorial";

export const metadata: Metadata = { title: "Contact" };
export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { profile, demo } = await getPortfolio();
  return <div className="editorial ed-contact-page">
    <SiteHeader profile={profile} />
    <main id="main"><ContactPanel profile={profile} standalone /></main>
    <SiteFooter profile={profile} demo={demo} />
  </div>;
}
