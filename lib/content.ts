export type Profile = {
  id: true;
  name: string;
  role: string;
  years_experience: number;
  bio: string;
  email: string;
};

export type GalleryImage = { url: string; alt: string };

export type ProjectDetails = {
  externalUrl?: string;
  year?: string;
  discipline?: string;
  caption?: string;
  brief?: string;
  role?: string;
  direction?: string;
  gallery?: GalleryImage[];
};

export type Project = {
  details?: ProjectDetails;
  id?: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  cover_url: string;
  cover_alt: string;
  position: number;
  status: "draft" | "published";
};

export const previewProfile: Profile = {
  id: true,
  name: "Muhamad Awad",
  role: "Art Director",
  years_experience: 7,
  bio: "Muhamad Awad is an art director working across visual identity, editorial design and campaign imagery. His practice sits between photography, typography and layout — building visual systems that hold together across print, screen and motion.",
  email: "",
};

export { editorialProjects as previewProjects } from "./editorial-preview";

export function externalProjectUrl(value?: string) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function projectHref(project: Project) {
  return externalProjectUrl(project.details?.externalUrl) || `/work/${project.slug}`;
}

export function imageSource(value: string) {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return `${process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || ""}${value}`;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}
