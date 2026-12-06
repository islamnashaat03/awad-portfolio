# Muhamad Awad — Art Director

Public portfolio and private content editor.

[Client review on GitHub Pages](https://islamnashaat03.github.io/awad-portfolio/) · [Original Readdy design](https://readdy.cc/preview/272f2bd3-ed22-4e9e-99cb-cc00e053738d/16597704/).

The GitHub Pages workflow exports the public demo pages from the main branch. The admin and persistent database are available in the server deployment. The public site implements the Readdy editorial design with an ink-black canvas, condensed titles, bone-white type, and signal red. The editor uses the same palette with a paper background and readable serif headings.

## Project layout

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Public profile, selected work and contact |
| `app/work/[slug]/page.tsx` | Public case study for each published project |
| `app/admin/` | Sign-in, profile editor, and project editor |
| `lib/` | Shared content types, preview fixtures, and Supabase queries |
| `public/` | Generated concept images used in local preview |
| `supabase/migrations/001_portfolio.sql` | Profile, projects, admin membership, RLS, and cover storage |
| `design/` | Public website and dashboard design concepts |

## Local preview

From this folder, run `pnpm install` and then `pnpm dev`. Open `http://localhost:3000` for the site and `http://localhost:3000/admin` for the editor.

Without credentials, the homepage displays the four labeled concept studies from the Readdy draft and the editor works with session-only sample data. The public homepage uses the original sample data in this mode. Real client work, contact details, and a headshot were not supplied.

## Persistent editing

1. Create a Supabase project and apply the files under `supabase/migrations/` in order in the SQL Editor.
2. In Supabase Authentication, create a user for the editor. From the SQL Editor, add the user's UUID to the allowlist with `insert into public.portfolio_admins (user_id) values ('YOUR-AUTH-USER-UUID');`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key. The client uses signed-in user sessions and database policies. Keep service-role keys out of the browser and out of these variables.
4. Restart the dev server and sign in at `/admin`. Fill in the public profile and create projects. Use Preview project to review the current form. Save projects as drafts to keep their text private. Choose Published to expose them on the homepage and case study routes. A lower sort order appears first.
5. Cover uploads go to public media storage and can be viewed by anyone with the file URL, including covers attached to drafts. Upload images cleared for public use.

For Vercel, select the repository root, and add both environment variables before deploying. For a clean launch, add the real projects, copy, and contact information in the connected editor. The demo images are excluded from public project listings once the database is connected. The four demo case studies use locally hosted concept imagery based on the design direction of the Readdy prototype.

## Portfolio case study

Show the dashboard in a separate published project with screenshots and the workflow from editing a draft to publishing it. The live editor remains available only to approved users when Supabase is configured.
