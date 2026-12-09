import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from 'sanity:client'

const builder = createImageUrlBuilder(sanityClient)

export function getImageUrl(source: unknown, width = 1200) {
	return builder
		.image(source as Parameters<typeof builder.image>[0])
		.width(width)
	.fit('max')
	.auto('format')
	.url()
}