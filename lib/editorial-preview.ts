import type { Project, ProjectDetails } from "./content";

const image = (query: string, seq: string, width: number, height: number) =>
  `https://readdy.ai/api/search-image?query=${encodeURIComponent(query)}&width=${width}&height=${height}&seq=ma-${seq}&orientation=${width > height ? "landscape" : "portrait"}`;

export const profilePreview = {
  bio: "Muhamad Awad is an art director working across visual identity, editorial design and campaign imagery. His practice sits between photography, typography and layout — building visual systems that hold together across print, screen and motion.",
  portrait: image("Editorial studio portrait of a person in a dark shirt against a near black backdrop, face turned out of frame, warm rim light along the shoulder, deep soft shadows, fine film grain, muted bone and terracotta palette, analog photography, minimal set", "portrait-studio-01", 1000, 1250),
};

type Study = {
  slug: string; key: string; title: string; category: string; year: string; discipline: string;
  summary: string; caption: string; brief: string; role: string[]; direction: string;
  shots: [string, string][]; portrait?: boolean;
};

const studies: Study[] = [
  {
    slug: "nocturne", key: "nocturne", title: "Nocturne", category: "Editorial Direction", year: "2025",
    discipline: "Editorial art direction, photography direction",
    summary: "A study in restraint: a journal identity built around darkness, paper weight and a single recurring red mark. Conceived as a fictional editorial project to explore how a quiet cover can still hold a newsstand.",
    caption: "An editorial system for a fictional journal about night culture.",
    brief: "Build the visual language for a fictional independent journal covering night culture. The identity had to survive a small print run, black-heavy photography and a cover system that changes with every issue while still being recognisable on a shelf.",
    role: ["Art direction end to end", "Cover and grid system", "Photography direction and casting", "Print specification and paper selection"],
    direction: "I treated the dark as the material. Covers are built on near-black paper with a single warm light source, letting the image carry the page rather than the typography. A slim red rule ties every issue together and reappears as a full-bleed mark in the interior. The grid is rigid, the crops are generous, and the only ornament is a heavy condensed typeface used sparingly.",
    shots: [
      ["Stacked blank journal spreads on a dark stone table", "Overhead editorial still life of stacked blank journal spreads on a dark stone table with a single warm light streak crossing the paper, deep soft shadows, fine film grain, muted bone and terracotta palette, analog photography, minimal set, no readable text"],
      ["Open journal spread lit by a window", "Wide editorial shot of an open blank magazine spread lying on a raw concrete floor, hard directional light from a side window, dust in the air, deep shadows, fine analog film grain, muted bone and terracotta palette, minimal set, no readable text"],
      ["Folded cotton paper with a red ink mark", "Close up of folded heavy cotton paper with a single red ink stamp mark, raking side light, warm shadows, fine analog film grain, muted bone and terracotta palette, minimal editorial set, no readable text"],
      ["Anonymous backlit silhouette", "Silhouette of a person standing behind a translucent paper screen lit by warm red light, abstract and anonymous, backlit, fine analog film grain, deep shadows, muted palette, minimal editorial set"],
    ],
  },
  {
    slug: "saltform", key: "saltform", title: "Saltform", category: "Brand Identity", year: "2024", portrait: true,
    discipline: "Identity system, packaging, art direction",
    summary: "An identity study for a fictional studio working in ceramic and stone. The system lives on quiet materials: bone paper, blind embossing and one repeated structural mark.",
    caption: "A fictional identity for a maker of mineral objects.",
    brief: "Create a complete identity for a fictional mineral object studio: mark, type system, packaging and a photographic language. It needed to feel handmade without becoming rustic, and hold up across a business card and a shipping crate.",
    role: ["Identity concept and mark", "Type and layout system", "Packaging direction", "Product and still-life photography"],
    direction: "The mark is built from two shapes meeting at a seam, echoing the way the objects are cast in halves. Everything else stays quiet: one sans, one set of rules, generous margins. Photography uses a single soft light and an unchanging sand backdrop so the range of objects reads as one collection rather than a catalogue of individual pieces.",
    shots: [
      ["Ceramic bottle and stone plinth on a sand backdrop", "Minimal brand identity still life with a bone white ceramic bottle and a small stone plinth on a sand coloured backdrop, soft directional daylight, long quiet shadows, fine film grain, warm neutral palette, analog photography, no visible logos"],
      ["Packaging boxes and blank cards on linen", "Top down flat lay of minimal uncoated packaging boxes and blank cards arranged on raw linen fabric, soft morning light, subtle shadows, fine analog film grain, warm bone and sand palette, no readable text"],
      ["Blind embossed mark on cotton paper", "Extreme close up of a blind embossed abstract monogram on thick cotton paper, raking side light revealing paper texture, warm shadows, fine analog film grain, minimal palette, no readable text"],
      ["Stacked print samples with a red edge", "Stack of minimal print samples with a painted red edge on a concrete surface, soft warm side light, deep shadow, fine analog film grain, muted bone palette, no readable text"],
    ],
  },
  {
    slug: "after-hours", key: "afterhours", title: "After Hours", category: "Campaign Art Direction", year: "2024",
    discipline: "Campaign concept, photography direction, motion",
    summary: "A campaign study about the city after midnight. Every frame is lit by a single source, and the palette never leaves black, bone and signal red.",
    caption: "A fictional night campaign built on one red light source.",
    brief: "Direct a fictional seasonal campaign for a night-time retail concept. The ask was atmosphere over product: images that feel like the walk home rather than a lookbook, working equally as a printed poster and a vertical screen asset.",
    role: ["Campaign concept and treatment", "Location and lighting direction", "Image selection and crop system", "Motion and social cutdowns"],
    direction: "I built the campaign on a rule the crew could hold onto: one light, one colour, one subject. Concrete, wet ground and empty structures carry the frame. Nothing is centred and nothing is explained, so the images stay open and let the viewer finish the story. Type is held to a single condensed line at the edge, never over the subject.",
    shots: [
      ["Wet asphalt reflecting red light at night", "Cinematic night image of wet asphalt reflecting a red neon glow, empty quiet street corner, warm film grain, deep shadows, muted palette, analog photography, moody and restrained, no readable signs"],
      ["Empty parking structure lit by red light", "Wide cinematic night scene of an empty concrete parking structure lit by a single warm red light source, long shadows, fine film grain, restrained palette, analog photography, no people"],
      ["Red light box edge against concrete", "Close up of the red illuminated edge of a light box against a dark concrete wall, abstract geometry, cinematic film grain, deep shadows, warm neutral palette, no readable text"],
      ["Silhouette walking through a lit corridor", "Backlit silhouette of a figure in a long coat walking through a dark corridor with warm light behind, anonymous, fine analog film grain, deep shadows, muted palette"],
    ],
  },
  {
    slug: "paper-tiger", key: "papertiger", title: "Paper Tiger", category: "Packaging", year: "2023", portrait: true,
    discipline: "Packaging design, typography, production",
    summary: "A packaging study for a fictional small-batch goods label. The range is separated by nothing more than a foil hairline and the position of the fold.",
    caption: "A fictional packaging range built on one hairline stripe.",
    brief: "Design a fictional packaging range that could be produced in small quantities without looking improvised. A tight budget meant one stock, one print pass and a single finishing detail had to carry the whole system.",
    role: ["Packaging structure and dielines", "Typography and information hierarchy", "Material and finish specification", "Production oversight"],
    direction: "Everything sits on uncoated board so the material does the work. A single red foil stripe moves with the fold, which means each format looks different while sharing the same rule. Type is set flush left in one condensed weight, scaled to the panel, with the mark deliberately small.",
    shots: [
      ["Paper bags and kraft tubes on a plaster ledge", "Minimal packaging still life with matte paper bags and kraft tubes arranged on a warm plaster ledge, soft daylight, quiet shadows, fine analog film grain, bone and sand palette, no readable text"],
      ["Uncoated packaging boxes flat lay", "Top down flat lay of uncoated packaging boxes with blind embossed details on a warm beige surface, soft directional light, subtle shadows, fine film grain, minimal palette, no readable text"],
      ["Red foil hairline on matte paper", "Macro detail of matte paper packaging texture with a single red foil hairline stripe, raking light across the surface, fine film grain, warm neutral palette, no readable text"],
      ["Kraft tubes with long soft shadows", "Stacked minimal kraft packaging tubes casting long soft shadows on a warm sand coloured backdrop, soft daylight, analog film grain, restrained palette, no readable text"],
    ],
  },
];

export const editorialProjects: Project[] = studies.map((study, position) => {
  const sizes = [study.portrait ? [1200, 1400] : [1400, 1050], [1600, 900], [900, 1200], [900, 1200]];
  const names = ["cover-01", "full-01", "pair-a", "pair-b"];
  const [cover, ...gallery] = study.shots.map(([alt, query], index) => ({
    alt, url: image(query, `${study.key}-${names[index]}`, sizes[index][0], sizes[index][1]),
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
