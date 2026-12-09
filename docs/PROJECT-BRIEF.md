# Emdeni Community Website: Project Brief

## Purpose

Create a fast, mobile-first community website for Emdeni, Soweto. Residents should be able to find current community information and updates with minimal data use, while community editors can update public content without changing code.

## Primary audiences

- Emdeni residents, especially people browsing on mobile phones or slower connections
- Community organizers publishing news, events, and initiatives
- Visitors looking for reliable information about the community

These audiences are a starting assumption and should be confirmed with local organizers.

## Goals

- Make essential community information easy to find and read on a phone.
- Publish timely news, events, and community project updates.
- Make it clear how residents can participate or contact organizers.
- Keep pages lightweight, accessible, and quick to load.
- Keep the ongoing hosting and editing workflow low-cost.

## Proposed technology

- **Frontend:** Astro, generating a static site
- **Styling:** Tailwind CSS, with responsive and accessible components
- **Content management:** Sanity Studio, standalone in `studio/`; Astro frontend in `web/`
- **Hosting:** Cloudflare Pages, subject to confirming current free-plan limits and project needs
- **Contact:** A WhatsApp click-to-chat link or a no-backend form service, depending on the preferred contact method
- **Domain:** Start with the Cloudflare Pages subdomain; consider a `.org.za` or `.co.za` domain when budget is confirmed

Markdown/Pages CMS is an alternative to Sanity, not an additional CMS in this plan. Sanity is the working choice because the project is already connected to it and it offers a browser-based editing interface.

## Content workflow

1. Editors create and publish content in the standalone Sanity Studio.
2. Astro reads published content from Sanity and generates static pages.
3. A content update appears on the public site after the site is rebuilt and deployed. A deployment webhook can automate this later if supported by the selected hosting setup.
4. Public frontend reads use only public project and dataset identifiers. No private Sanity token belongs in browser-visible code.

## Experience principles

- Mobile-first layouts and clear, plain language
- Keep JavaScript and page weight low
- Optimize and provide meaningful alternative text for images
- Use accessible contrast, headings, focus states, and keyboard navigation
- Show publication dates and event dates clearly
- Make contact and participation actions easy to find

## Initial scope

The proposed first release includes a homepage, community updates, events, projects or initiatives, an about page, and a contact/get-involved path. Final sections and content fields should be confirmed before implementing more page types.

## Success measures

- Residents can find upcoming events, recent updates, and contact information from a phone.
- Editors can publish or update routine content through Sanity without editing source files.
- The site builds as a static Astro site and can be deployed from the repository.
- Key pages are readable at narrow mobile widths and remain useful with images disabled or slow connections.

## Decisions to confirm

- Which languages should the site support?
- Which sections are essential for the first release?
- Who will edit content and who approves publication?
- What public WhatsApp number, email, or other contact channel should be used?
- Are there existing logos, colors, photos, and image consent permissions?
- Is the Cloudflare Pages subdomain sufficient initially, or should a paid custom domain be budgeted?
- Should published Sanity changes trigger automatic redeploys, or is a manual rebuild acceptable initially?
- What privacy, consent, moderation, or safeguarding requirements apply to submissions and community photos?

## Cost note

The goal is to stay within free service tiers where practical, but "zero-cost" cannot be guaranteed indefinitely. Hosting, CMS, form, bandwidth, and domain providers can change their limits or pricing. A custom domain normally has a recurring registration cost.
