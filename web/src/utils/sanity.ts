import { defineQuery } from 'groq'
import { sanityClient } from 'sanity:client'

const IMAGE_FIELDS = `mainImage{
  alt,
  asset->{_id, url, metadata{dimensions, lqip}}
}`

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage"][0]{
    heroHeading,
    heroDescription,
    "heroImage": heroImage{alt, asset->{_id, url, metadata{dimensions, lqip}}},
    introduction,
    actionLabel,
    actionUrl,
    "announcement": *[_type == "update" && isAnnouncement == true && publishedAt <= $now && (!defined(announcementEndsAt) || announcementEndsAt > $now)] | order(publishedAt desc)[0]{_id, title, slug, summary, publishedAt},
    "featuredUpdate": *[_type == "update" && isAnnouncement != true && defined(slug.current) && publishedAt <= $now] | order(publishedAt desc)[0]{_id, title, "slug": slug.current, summary, publishedAt, ${IMAGE_FIELDS}},
    "recentUpdates": *[_type == "update" && defined(slug.current) && publishedAt <= $now] | order(publishedAt desc)[0...8]{_id, title, "slug": slug.current, summary, publishedAt, ${IMAGE_FIELDS}},
    "upcomingEvents": *[_type == "event" && defined(slug.current) && startsAt >= $now] | order(startsAt asc)[0...5]{_id, title, "slug": slug.current, summary, startsAt, venue, ${IMAGE_FIELDS}},
    "recentProjects": *[_type == "project" && defined(slug.current)] | order(_updatedAt desc)[0...4]{_id, title, "slug": slug.current, summary, status, _updatedAt, ${IMAGE_FIELDS}},
    "featuredProject": *[_type == "project" && isFeatured == true][0]{_id, title, "slug": slug.current, summary, status, ${IMAGE_FIELDS}},
    "recordCounts": {
      "updates": count(*[_type == "update" && defined(slug.current) && publishedAt <= $now]),
      "events": count(*[_type == "event" && defined(slug.current) && startsAt >= $now]),
      "projects": count(*[_type == "project" && defined(slug.current)])
    }
  }
`)

export const UPDATE_LIST_QUERY = defineQuery(`
  *[_type == "update" && defined(slug.current) && publishedAt <= $now]
    | order(publishedAt desc)[0...50]{_id, title, "slug": slug.current, summary, publishedAt, ${IMAGE_FIELDS}}
`)

export const UPDATE_SLUGS_QUERY = defineQuery(`
  *[_type == "update" && defined(slug.current) && publishedAt <= $now]{"slug": slug.current}
`)

export const UPDATE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "update" && slug.current == $slug && publishedAt <= $now][0]{
    _id, title, summary, publishedAt, body, ${IMAGE_FIELDS}
  }
`)

export const EVENT_LIST_QUERY = defineQuery(`
  *[_type == "event" && defined(slug.current) && startsAt >= $now]
    | order(startsAt asc)[0...50]{_id, title, "slug": slug.current, summary, startsAt, endsAt, venue, participationDetails}
`)

export const EVENT_SLUGS_QUERY = defineQuery(`
  *[_type == "event" && defined(slug.current)]{"slug": slug.current}
`)

export const EVENT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "event" && slug.current == $slug][0]{
    _id, title, summary, startsAt, endsAt, venue, participationDetails, registrationUrl, body, ${IMAGE_FIELDS}
  }
`)

export const PROJECT_LIST_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(isFeatured desc, title asc)[0...50]{_id, title, "slug": slug.current, summary, status, ${IMAGE_FIELDS}}
`)

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{"slug": slug.current}
`)

export const PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    _id, title, summary, status, body, ${IMAGE_FIELDS}
  }
`)

export const INFORMATION_PAGE_QUERY = defineQuery(`
  *[_type == "informationPage" && pageType == $pageType][0]{_id, title, summary, body}
`)

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0]{siteName, tagline, contactEmail, whatsappNumber, socialLinks[]{_key, label, url}}
`)

function currentTime() {
  return new Date().toISOString()
}

export function getHomePage() {
  return sanityClient.fetch(HOME_PAGE_QUERY, { now: currentTime() })
}

export function getUpdates() {
  return sanityClient.fetch(UPDATE_LIST_QUERY, { now: currentTime() })
}

export function getUpdateSlugs() {
  return sanityClient.fetch(UPDATE_SLUGS_QUERY, { now: currentTime() })
}

export function getUpdate(slug: string) {
  return sanityClient.fetch(UPDATE_BY_SLUG_QUERY, { slug, now: currentTime() })
}

export function getEvents() {
  return sanityClient.fetch(EVENT_LIST_QUERY, { now: currentTime() })
}

export function getEventSlugs() {
  return sanityClient.fetch(EVENT_SLUGS_QUERY)
}

export function getEvent(slug: string) {
  return sanityClient.fetch(EVENT_BY_SLUG_QUERY, { slug })
}

export function getProjects() {
  return sanityClient.fetch(PROJECT_LIST_QUERY)
}

export function getProjectSlugs() {
  return sanityClient.fetch(PROJECT_SLUGS_QUERY)
}

export function getProject(slug: string) {
  return sanityClient.fetch(PROJECT_BY_SLUG_QUERY, { slug })
}

export function getInformationPage(pageType: string) {
  return sanityClient.fetch(INFORMATION_PAGE_QUERY, { pageType })
}

export function getSiteSettings() {
  return sanityClient.fetch(SITE_SETTINGS_QUERY)
}