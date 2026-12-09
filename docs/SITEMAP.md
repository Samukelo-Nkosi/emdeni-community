# Emdeni Community Website: Proposed Sitemap

This sitemap is the first-release information architecture for the Emdeni community hub. Confirm the content and section labels with community organizers as real content is prepared.

## Primary navigation

- Home (`/`)
- Updates (`/updates/`)
- Events (`/events/`)
- Projects (`/projects/`)
- About (`/about/`)
- Get involved (`/get-involved/`)

A persistent Contact action may link to `/contact/` or open the approved WhatsApp contact link.

## Page structure

### Home (`/`)

- Community identity and concise introduction
- Important current announcement, if one exists
- Upcoming events
- Latest community updates
- Featured project or initiative
- Clear get-involved/contact action

### Updates (`/updates/`)

- Reverse-chronological list of published community news and notices
- Each item links to its detail page

### Update detail (`/updates/[slug]/`)

- Title, publication date, summary, and article body
- Optional approved image and related links

### Events (`/events/`)

- Upcoming events first, with past events optionally archived
- Date, time, venue/area, and participation details visible in each listing

### Event detail (`/events/[slug]/`)

- Full event information, date/time, venue, organizer contact, and attendance instructions

### Projects (`/projects/`)

- Community initiatives and projects, with status and a short description

### Project detail (`/projects/[slug]/`)

- Project purpose, current status, updates, and ways to participate or support

### About (`/about/`)

- Community/site background and the people or organization responsible for publishing content, as approved

### Get involved (`/get-involved/`)

- Practical participation options and approved contact channels
- Any volunteer/submission process, once confirmed

### Contact (`/contact/`)

- Approved contact information and optional WhatsApp click-to-chat action
- Do not publish personal contact details without explicit permission

## Shared elements

- Header with clear primary navigation
- Footer with contact, social links (if supplied), and privacy information where required
- Accessible skip link and visible keyboard focus
- Publication dates and event dates in consistent, unambiguous formats

## Sanity content types

The standalone Studio now includes these content types:

- `homePage` for the homepage heading, introduction, action, and feature areas
- `update` for community news and current announcements
- `event` for scheduled activities
- `project` for initiatives and their status
- `informationPage` for About, Get involved, and Contact copy
- `siteSettings` for the site name, approved public contact details, and social links

Astro builds static listing and detail pages from published Sanity documents. Contact actions remain hidden until approved contact details are added to Site settings.

## Open questions

- Should Updates, Events, and Projects all be separate sections, or should some be combined?
- Which sections require a second language, and who will provide translations?
- Should events show only upcoming items or include an archive?
- Are there sensitive locations, people, or details that should not be published?
