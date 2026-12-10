export function getImageUrl(source: unknown, width = 1200) {
	void width
	if (typeof source === 'string') return source
	if (source && typeof source === 'object' && 'url' in source && typeof source.url === 'string') return source.url
	return undefined
}