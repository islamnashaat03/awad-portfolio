export type Profile = {
  id: true;
  name: string;
  role: string;
  years_experience: number;
  bio: string;
  email: string;
};

export type Project = {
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
  bio: "Muhamad Awad is an art director with over seven years of experience.",
  email: "",
};

export const previewProjects: Project[] = [
  {
    slug: "the-fold", title: "The Fold", category: "Form study",
    summary: "A study in how directional light reveals the edges and volume of folded paper.",
    body: "Red paper and directional light turn a flat material into a sculptural composition. This sample was created to demonstrate how a project can be presented in the portfolio.",
    cover_url: "/the-fold.webp", cover_alt: "Scarlet paper folded into angular planes",
    position: 0, status: "published",
  },
  {
    slug: "frame-by-frame", title: "Frame by Frame", category: "Typography study",
    summary: "An exercise in scale, cropping, and negative space using abstract letterforms.",
    body: "Oversized ink shapes and rough print texture move the emphasis from reading to composition. This sample was created to demonstrate the portfolio’s case study layout.",
    cover_url: "/frame-by-frame.webp", cover_alt: "Black abstract letterforms printed on white paper",
    position: 1, status: "published",
  },
];

export function imageSource(value: string) {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}
