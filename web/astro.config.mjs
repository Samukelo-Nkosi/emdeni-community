// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({
	integrations: [
		sanity({
			projectId: 'e1ch96va',
			dataset: 'production',
			apiVersion: '2025-02-19',
			useCdn: false,
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
