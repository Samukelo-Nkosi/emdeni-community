# Local content and development

The public website is generated as a static Astro site. At build time, Astro reads published documents from the Sanity project configured in `studio/sanity.config.ts`. The dataset is public, so the website build does not need a Sanity token. If Sanity cannot be reached during a build, the local JSON file is used as a fallback.

## Publish site content

Create and publish updates, events, projects, and information pages in the Sanity Studio. Configure the homepage and site details there as well. Only published documents are included in the public site.

After publishing, rebuild the static site with `npm run build` and deploy the new `web/dist/` output. When Cloudflare Pages is connected to GitHub, pushing the change that triggers a deployment will fetch the current published Sanity content during that build. Publishing in Studio alone does not immediately change the already-deployed static website.

The website's Studio dataset is `production`. The Astro build queries published documents directly from Sanity; no browser-side Sanity credentials are used.

`web/src/data/community.json` remains available as a local fallback for development or when the Sanity API is unavailable. Content entered there is not written back to Studio.

## Run the apps

From the repository root:

```sh
npm run dev:web
npm run dev:studio
```

The web app is served by Astro. The Studio remains a separate Sanity app and uses its own project configuration and credentials when needed.

Build the static site with `npm run build`; the output is written to `web/dist/`.
