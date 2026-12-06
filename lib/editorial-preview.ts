import type { Project, ProjectDetails } from "./content";

export const profilePreview = {
  bio: "Muhamad Awad is an art director working across visual identity, editorial design and campaign imagery. His practice sits between photography, typography and layout — building visual systems that hold together across print, screen and motion.",
  portrait: "/editorial/studio.webp",
};

type Study = {
  slug: string; title: string; category: string; year: string; discipline: string;
  summary: string; caption: string; brief: string; role: string[]; direction: string;
  shots: string[];
};

const studies: Study[] = [
  {
    slug: "nocturne", title: "Nocturne", category: "Editorial Direction", year: "2025",
    discipline: "Editorial art direction, photography direction",
    summary: "A study in restraint: a journal identity built around darkness, paper weight and a single recurring red mark. Conceived as a fictional editorial project to explore how a quiet cover can still hold a newsstand.",
    caption: "An editorial system for a fictional journal about night culture.",
    brief: "Build the visual language for a fictional independent journal covering night culture. The identity had to survive a small print run, black-heavy photography and a cover system that changes with every issue while still being recognisable on a shelf.",
    role: ["Art direction end to end", "Cover and grid system", "Photography direction and casting", "Print specification and paper selection"],
    direction: "I treated the dark as the material. Covers are built on near-black paper with a single warm light source, letting the image carry the page rather than the typography. A slim red rule ties every issue together and reappears as a full-bleed mark in the interior. The grid is rigid, the crops are generous, and the only ornament is a heavy condensed typeface used sparingly.",
    shots: [
      "Stacked blank journal spreads on a dark stone table",
      "Open journal spread lit by a window",
      "Folded cotton paper with a red ink mark",
      "Anonymous backlit silhouette",
    ],
  },
  {
    slug: "saltform", title: "Saltform", category: "Brand Identity", year: "2024",
    discipline: "Identity system, packaging, art direction",
    summary: "An identity study for a fictional studio working in ceramic and stone. The system lives on quiet materials: bone paper, blind embossing and one repeated structural mark.",
    caption: "A fictional identity for a maker of mineral objects.",
    brief: "Create a complete identity for a fictional mineral object studio: mark, type system, packaging and a photographic language. It needed to feel handmade without becoming rustic, and hold up across a business card and a shipping crate.",
    role: ["Identity concept and mark", "Type and layout system", "Packaging direction", "Product and still-life photography"],
    direction: "The mark is built from two shapes meeting at a seam, echoing the way the objects are cast in halves. Everything else stays quiet: one sans, one set of rules, generous margins. Photography uses a single soft light and an unchanging sand backdrop so the range of objects reads as one collection rather than a catalogue of individual pieces.",
    shots: [
      "Ceramic bottle and stone plinth on a sand backdrop",
      "Packaging boxes and blank cards on linen",
      "Blind embossed mark on cotton paper",
      "Stacked print samples with a red edge",
    ],
  },
  {
    slug: "after-hours", title: "After Hours", category: "Campaign Art Direction", year: "2024",
    discipline: "Campaign concept, photography direction, motion",
    summary: "A campaign study about the city after midnight. Every frame is lit by a single source, and the palette never leaves black, bone and signal red.",
    caption: "A fictional night campaign built on one red light source.",
    brief: "Direct a fictional seasonal campaign for a night-time retail concept. The ask was atmosphere over product: images that feel like the walk home rather than a lookbook, working equally as a printed poster and a vertical screen asset.",
    role: ["Campaign concept and treatment", "Location and lighting direction", "Image selection and crop system", "Motion and social cutdowns"],
    direction: "I built the campaign on a rule the crew could hold onto: one light, one colour, one subject. Concrete, wet ground and empty structures carry the frame. Nothing is centred and nothing is explained, so the images stay open and let the viewer finish the story. Type is held to a single condensed line at the edge, never over the subject.",
    shots: [
      "Wet asphalt reflecting red light at night",
      "Empty parking structure lit by red light",
      "Red light box edge against concrete",
      "Silhouette walking through a lit corridor",
    ],
  },
  {
    slug: "paper-tiger", title: "Paper Tiger", category: "Packaging", year: "2023",
    discipline: "Packaging design, typography, production",
    summary: "A packaging study for a fictional small-batch goods label. The range is separated by nothing more than a foil hairline and the position of the fold.",
    caption: "A fictional packaging range built on one hairline stripe.",
    brief: "Design a fictional packaging range that could be produced in small quantities without looking improvised. A tight budget meant one stock, one print pass and a single finishing detail had to carry the whole system.",
    role: ["Packaging structure and dielines", "Typography and information hierarchy", "Material and finish specification", "Production oversight"],
    direction: "Everything sits on uncoated board so the material does the work. A single red foil stripe moves with the fold, which means each format looks different while sharing the same rule. Type is set flush left in one condensed weight, scaled to the panel, with the mark deliberately small.",
    shots: [
      "Paper bags and kraft tubes on a plaster ledge",
      "Uncoated packaging boxes flat lay",
      "Red foil hairline on matte paper",
      "Kraft tubes with long soft shadows",
    ],
  },
];

export const editorialProjects: Project[] = studies.map((study, position) => {
  const names = ["cover", "spread", "detail", "study"];
  const [cover, ...gallery] = study.shots.map((alt, index) => ({
    alt, url: `/editorial/${study.slug}-${names[index]}.webp`,
  }));
  const details: ProjectDetails = {
    year: study.year, discipline: study.discipline, caption: study.caption, brief: study.brief,
    role: study.role.join("\n"), direction: study.direction, gallery,
  };
  return {
    slug: study.slug, title: study.title, category: study.category, summary: study.summary,
    body: "", cover_url: cover.url, cover_alt: cover.alt, position, status: "published", details,
  };
});
