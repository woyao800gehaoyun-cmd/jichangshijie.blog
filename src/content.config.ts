import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    category: z.enum([
      '核心推荐',
      '品牌测评',
      '场景专题',
      '客户端专题',
      '协议和线路',
      'AI和流媒体',
      '风险与教程',
    ]),
    priority: z.enum(['P0', 'P1', 'P2', 'P3']),
    intent: z.string(),
    answerFirst: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    keywords: z.array(z.string()),
    relatedSlugs: z.array(z.string()),
    faqs: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articles };
