import { connection } from "next/server";
import { previewProfile, previewProjects, type Profile, type Project } from "./content";
import { createPortfolioClient } from "./supabase";

export async function getPortfolio() {
  const db = createPortfolioClient();
  if (!db) return { profile: previewProfile, projects: previewProjects, demo: true };
  await connection();

  const [profile, projects] = await Promise.all([
    db.from("portfolio_profile").select().eq("id", true).single(),
    db.from("portfolio_projects").select().eq("status", "published").order("position").order("id"),
  ]);
  if (profile.error || projects.error) throw new Error("Could not load the portfolio.");
  return { profile: profile.data as Profile, projects: projects.data as Project[], demo: false };
}

export async function getProject(slug: string) {
  const db = createPortfolioClient();
  if (!db) return { project: previewProjects.find((item) => item.slug === slug), demo: true };
  await connection();

  const { data, error } = await db.from("portfolio_projects").select()
    .eq("slug", slug).eq("status", "published").maybeSingle();
  if (error) throw new Error("Could not load this project.");
  return { project: data as Project | null, demo: false };
}
