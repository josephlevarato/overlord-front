import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
	loader: glob({
		base: './src/content/articles',
		pattern: '**/*.{md,mdx}',
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			image: image(),
			readTime: z.number(),
			category: z.string(),
			tags: z.array(z.string()),
			draft: z.boolean().optional(),
		})
})

const about = defineCollection({
	loader: glob({ base: './src/content/about', pattern: '**/*.md' }),
	schema: () => z.object({
		title: z.string(),
	})
})

const projects = defineCollection({
	loader: glob({
		base: './src/content/projects',
		pattern: '**/*.md',
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
	schema: ({ image }) => z.object({
		title: z.string(),
		description: z.string(),
		category: z.string(),
		image: image(),
		color: z.enum(['green', 'blue', 'amber', 'mint', 'teal', 'indigo']).optional(),
		tags: z.array(z.string()),
		date: z.coerce.date(),
		draft: z.boolean().optional(),
	})
})

export const collections = {
	about,
	projects,
	articles,
};
