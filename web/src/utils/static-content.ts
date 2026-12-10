import type { Event, Project, Update } from '../sanity.types'
import { createClient } from '@sanity/client'
import content from '../data/community.json'

type StaticImage = { url: string; alt?: string }
type UpdateRecord = Omit<Update, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }
type EventRecord = Omit<Event, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }
type ProjectRecord = Omit<Project, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }

type ContentData = {
	homePage: { heroHeading: string; heroDescription: string; introduction: string }
	updates: UpdateRecord[]
	events: EventRecord[]
	projects: ProjectRecord[]
	informationPages: Record<string, { _id: string; _type: 'informationPage'; title: string; summary: string; body?: InformationPageBody }>
	siteSettings: { siteName: string; tagline: string; contactEmail?: string; whatsappNumber?: string; socialLinks: { label: string; url: string }[] }
}

type InformationPageBody = NonNullable<import('../sanity.types').InformationPage['body']>
type InformationPageRecord = ContentData['informationPages'][string] & { pageType: string }
type RemoteContent = Omit<ContentData, 'informationPages'> & { informationPages?: InformationPageRecord[] }

const fallbackContent = content as ContentData
const sanityClient = createClient({
	projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'e1ch96va',
	dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
	apiVersion: '2025-02-19',
	useCdn: false,
})

const CONTENT_QUERY = `{
	"homePage": *[_id == "homePage"][0]{heroHeading, heroDescription, introduction, actionLabel, actionUrl, "heroImage": heroImage{alt, "url": asset->url}},
	"updates": *[_type == "update" && defined(slug.current)] | order(publishedAt desc){_id, _type, title, "slug": slug.current, summary, publishedAt, isAnnouncement, announcementEndsAt, "mainImage": mainImage{alt, "url": asset->url}, body},
	"events": *[_type == "event" && defined(slug.current)] | order(startsAt asc){_id, _type, title, "slug": slug.current, summary, startsAt, endsAt, venue, participationDetails, registrationUrl, "mainImage": mainImage{alt, "url": asset->url}, body},
	"projects": *[_type == "project" && defined(slug.current)] | order(isFeatured desc, title asc){_id, _type, _updatedAt, title, "slug": slug.current, summary, status, isFeatured, "mainImage": mainImage{alt, "url": asset->url}, body},
	"informationPages": *[_type == "informationPage"]{_id, _type, pageType, title, summary, body},
	"siteSettings": *[_id == "siteSettings"][0]{siteName, tagline, contactEmail, whatsappNumber, socialLinks[]{_key, label, url}}
}`

let contentPromise: Promise<ContentData> | undefined

function loadContent() {
	contentPromise ??= sanityClient.fetch<RemoteContent>(CONTENT_QUERY)
		.then((remoteContent) => {
			const remotePages = Object.fromEntries((remoteContent.informationPages ?? []).map((page) => [page.pageType, page]))
			return {
				...fallbackContent,
				...remoteContent,
				homePage: remoteContent.homePage ?? fallbackContent.homePage,
				updates: remoteContent.updates ?? fallbackContent.updates,
				events: remoteContent.events ?? fallbackContent.events,
				projects: remoteContent.projects ?? fallbackContent.projects,
				informationPages: { ...fallbackContent.informationPages, ...remotePages },
				siteSettings: remoteContent.siteSettings ?? fallbackContent.siteSettings,
			} as ContentData
		})
		.catch((error: unknown) => {
			console.warn('Sanity content fetch failed; using local community.json fallback.', error)
			return fallbackContent
		})
	return contentPromise
}

function publishedUpdates(records: UpdateRecord[]) {
	const now = Date.now()
	return records
		.filter((update) => !update.publishedAt || new Date(update.publishedAt).getTime() <= now)
		.sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime())
}

function upcomingEvents(records: EventRecord[]) {
	const now = Date.now()
	return records
		.filter((event) => event.startsAt && new Date(event.startsAt).getTime() >= now)
		.sort((a, b) => new Date(a.startsAt ?? 0).getTime() - new Date(b.startsAt ?? 0).getTime())
}

function listedProjects(records: ProjectRecord[]) {
	return [...records].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || (a.title ?? '').localeCompare(b.title ?? ''))
}

export async function getHomePage() {
	const { homePage, updates, events, projects } = await loadContent()
	const currentUpdates = publishedUpdates(updates)
	const currentEvents = upcomingEvents(events)
	const currentProjects = listedProjects(projects)
	const featuredUpdate = currentUpdates.find((update) => !update.isAnnouncement)
	const featuredProject = currentProjects.find((project) => project.isFeatured)

	return {
		...homePage,
		announcement: currentUpdates.find((update) => update.isAnnouncement),
		featuredUpdate: featuredUpdate ? { ...featuredUpdate, slug: featuredUpdate.slug } : undefined,
		recentUpdates: currentUpdates.slice(0, 8).map((update) => ({ ...update, slug: update.slug })),
		upcomingEvents: currentEvents.slice(0, 5).map((event) => ({ ...event, slug: event.slug })),
		recentProjects: currentProjects.slice(0, 4).map((project) => ({ ...project, slug: project.slug })),
		featuredProject: featuredProject ? { ...featuredProject, slug: featuredProject.slug } : undefined,
		recordCounts: {
			updates: currentUpdates.length,
			events: currentEvents.length,
			projects: currentProjects.length,
		},
	}
}

export async function getUpdates() {
	const { updates } = await loadContent()
	return publishedUpdates(updates).map((update) => ({ ...update, slug: update.slug }))
}

export async function getUpdateSlugs() {
	const { updates } = await loadContent()
	return publishedUpdates(updates).filter((update) => update.slug).map((update) => ({ slug: update.slug }))
}

export async function getUpdate(slug: string) {
	const { updates } = await loadContent()
	return publishedUpdates(updates).find((update) => update.slug === slug)
}

export async function getEvents() {
	const { events } = await loadContent()
	return upcomingEvents(events).map((event) => ({ ...event, slug: event.slug }))
}

export async function getEventSlugs() {
	const { events } = await loadContent()
	return events.filter((event) => event.slug).map((event) => ({ slug: event.slug }))
}

export async function getEvent(slug: string) {
	const { events } = await loadContent()
	return events.find((event) => event.slug === slug)
}

export async function getProjects() {
	const { projects } = await loadContent()
	return listedProjects(projects).map((project) => ({ ...project, slug: project.slug }))
}

export async function getProjectSlugs() {
	const { projects } = await loadContent()
	return projects.filter((project) => project.slug).map((project) => ({ slug: project.slug }))
}

export async function getProject(slug: string) {
	const { projects } = await loadContent()
	return projects.find((project) => project.slug === slug)
}

export async function getInformationPage(pageType: keyof ContentData['informationPages']) {
	const { informationPages } = await loadContent()
	return informationPages[pageType]
}

export async function getSiteSettings() {
	const { siteSettings } = await loadContent()
	return siteSettings
}