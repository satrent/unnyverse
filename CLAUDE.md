@AGENTS.md

# Unny's website (unnyverse.org)

Personal website for Unny Nambudiripad. Unny maintains it with Claude, so keep things simple: content is plain
files, and most changes should only touch `content/` and `public/`.

## How it's built

- Next.js (App Router) with `output: "export"`: `npm run build` writes a plain static site to `out/`.
  Render hosts `out/` as a Static Site (see `render.yaml`), redeploying on every push to `main`.
- No database, no CMS, no server code. Everything is read from files at build time by `lib/content.ts`.

## Where things are

| What | Where |
| --- | --- |
| Blog posts | `content/posts/<slug>.html` → `/blog/<slug>/` (HTML with a front matter header) |
| Pages | `content/pages/<path>.html` → `/<path>/`, e.g. `content/pages/resources/cashew-queso.html` |
| Home page text | `content/pages/about.html` (shown on `/` under the hero, and on `/about/`) |
| Home hero (photo, "Hello, my name is Unny", buttons) | `app/page.tsx` |
| Events | `content/events.json` |
| Kidney donation page | `app/kidney/page.tsx` (lists posts tagged `kidney`) |
| Menu (header + footer) | `app/layout.tsx` |
| Images and files | `public/images/...`, `public/files/...` |
| Look and feel | `app/globals.css` |
| Old-URL redirects | `render.yaml` (`routes`) |

## Common tasks

- New blog post: use the `add-blog-post` skill.
- New or changed event: use the `add-event` skill.
- New page: create `content/pages/<name>.html` with a `title` in the front matter; it appears at `/<name>/`.
  Link to it from the footer (`app/layout.tsx`) or another page if people need to find it.
- Edit text: edit the matching file in `content/`.

## Rules

- Content HTML is plain: no `class`/`style` attributes, every `img` has meaningful `alt` text.
- Use trailing slashes in internal links (`/blog/`, `/events/`) to match the static export.
- Shrink photos to about 1600px wide before adding them (see the add-blog-post skill).
- Before committing, run `npm run build` and `npm run lint`; both must pass.
- Content in `content/` was migrated from the old sites (unnypn.org on WordPress, unnyverse.org on Squarespace)
  in November 2026. `originalUrl` in front matter records where each piece came from.
