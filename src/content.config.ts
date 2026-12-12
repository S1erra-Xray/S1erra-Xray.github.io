import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Dev-проекты: один JSON-файл на проект в src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    repo: z.url().optional(),
    demo: z.url().optional(),
    order: z.number().default(100),
    featured: z.boolean().default(false),
  }),
});

/** Кейсы аренды. Метрики — плейсхолдеры (placeholder: true → бейдж «Пример»). */
const cases = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    platform: z.string(),
    period: z.string(),
    placeholder: z.boolean().default(true),
    order: z.number().default(100),
    metrics: z
      .array(z.object({ label: z.string(), before: z.string(), after: z.string() }))
      .default([]),
  }),
});

/** Блог: один Markdown-файл на пост в src/content/blog/. draft: true — не попадает в список, RSS и sitemap. */
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: z.url().optional(),
  }),
});

export const collections = { projects, cases, blog };
