import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		category: z.enum(['projects', 'exhibitions', 'tech', 'members']),
		tags: z.array(z.string()).optional(),
		// 画像は文字列パスで指定（例: /images/xxx.jpg）
		heroImage: z.string().optional(),
		author: z.string().optional(),
		draft: z.boolean().optional().default(false),
	}),
});

export const collections = {
	posts,
};
