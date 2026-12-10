import type { Event, Project, Update } from '../sanity.types'
import content from '../data/community.json'

type StaticImage = { url: string; alt?: string }
type UpdateRecord = Omit<Update, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }
type EventRecord = Omit<Event, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }
type ProjectRecord = Omit<Project, 'slug' | 'mainImage'> & { slug?: string; mainImage?: StaticImage }

const { homePage, updates, events, projects, informationPages, siteSettings } = content as {
	homePage: { heroHeading: string; heroDescription: string; introduction: string }
	updates: UpdateRecord[]
	events: EventRecord[]
	projects: ProjectRecord[]
	informationPages: Record<string, { _id: string; _type: 'informationPage'; title: string; summary: string; body?: InformationPageBody }>
	siteSettings: { siteName: string; tagline: string; contactEmail?: string; whatsappNumber?: string; socialLinks: { label: string; url: string }[] }
}

type InformationPageBody = NonNullable<import('../sanity.types').InformationPage['body']>

function publishedUpdates() {
	const now = Date.now()
	return updates
		.filter((update) => !update.publishedAt || new Date(update.publishedAt).getTime() <= now)
		.sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime())
}

function upcomingEvents() {
	const now = Date.now()
	return events
		.filter((event) => event.startsAt && new Date(event.startsAt).getTime() >= now)
		.sort((a, b) => new Date(a.startsAt ?? 0).getTime() - new Date(b.startsAt ?? 0).getTime())
}

function listedProjects() {
	return [...projects].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || (a.title ?? '').localeCompare(b.title ?? ''))
}

export async function getHomePage() {
	const currentUpdates = publishedUpdates()
	const currentEvents = upcomingEvents()
	const currentProjects = listedProjects()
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
	return publishedUpdates().map((update) => ({ ...update, slug: update.slug }))
}

export async function getUpdateSlugs() {
	return publishedUpdates().filter((update) => update.slug).map((update) => ({ slug: update.slug }))
}

export async function getUpdate(slug: string) {
	return publishedUpdates().find((update) => update.slug === slug)
}

export async function getEvents() {
	return upcomingEvents().map((event) => ({ ...event, slug: event.slug }))
}

export async function getEventSlugs() {
	return events.filter((event) => event.slug).map((event) => ({ slug: event.slug }))
}

export async function getEvent(slug: string) {
	return events.find((event) => event.slug === slug)
}

export async function getProjects() {
	return listedProjects().map((project) => ({ ...project, slug: project.slug }))
}

export async function getProjectSlugs() {
	return projects.filter((project) => project.slug).map((project) => ({ slug: project.slug }))
}

export async function getProject(slug: string) {
	return projects.find((project) => project.slug === slug)
}

export async function getInformationPage(pageType: keyof typeof informationPages) {
	return informationPages[pageType]
}

export async function getSiteSettings() {
	return siteSettings
}