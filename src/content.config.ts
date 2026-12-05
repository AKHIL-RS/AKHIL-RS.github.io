import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    order: z.number(),
    current: z.boolean().optional(),
    role: z.string(),
    context: z.string(),
    metric: z.string(),
    stack: z.array(z.string()),
    flow: z.array(z.string()).optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
  }),
});

export const collections = { projects };
