import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Локализуемое поле: просто строка (одинакова для обоих языков) или { ru, en }. */
const text = z.union([z.string(), z.object({ ru: z.string(), en: z.string() })]);

/** Dev-проекты: один JSON-файл на проект в src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    title: text,
    description: text,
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
    title: text,
    summary: text,
    platform: text,
    period: text,
    placeholder: z.boolean().default(true),
    order: z.number().default(100),
    metrics: z
      .array(z.object({ label: text, before: z.string(), after: z.string() }))
      .default([]),
  }),
});

/** Блог: по файлу на язык и пост: src/content/blog/<ru|en>/<slug>.md (перевод связан одинаковым slug). draft: true — не попадает в список, RSS и sitemap. */
const blog = defineCollection({
  loader: glob({ pattern: '{ru,en}/*.md', base: './src/content/blog' }),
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

/** «Обо мне» на главной: по файлу на язык — src/content/about/<ru|en>.md. Нет файла для языка — сборка падает. */
const about = defineCollection({
  loader: glob({ pattern: '{ru,en}.md', base: './src/content/about' }),
  schema: z.object({
    subtitle: z.string(),
    quote: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects, cases, blog, about };
