# Local content and development

The public website is generated as a static Astro site. It does not need a Sanity project, API, or token to build.

## Edit site content

Update `web/src/data/community.json`:

- `homePage` controls the homepage introduction.
- `updates`, `events`, and `projects` are arrays of records. Each record needs a unique `_id` and `slug` string. Dates use ISO 8601 strings. Optional images use `{ "url": "/images/example.jpg", "alt": "Description" }`.
- `informationPages` holds the About, Get involved, and Contact page text.
- `siteSettings` holds the site name, tagline, and optional public contact details.

Rich-text `body` fields use Sanity Portable Text blocks, which the existing page templates render. Add local images under `web/public/images/` and reference them with paths beginning `/images/`.

Every content change is included on the next static build. Detail pages are generated from records that have a `slug`.

## Run the apps

From the repository root:

```sh
npm run dev:web
npm run dev:studio
```

The web app is served by Astro. The Studio remains a separate Sanity app and uses its own project configuration and credentials when needed.

Build the static site with `npm run build`; the output is written to `web/dist/`.
