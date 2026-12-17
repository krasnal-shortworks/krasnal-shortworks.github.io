import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['released', 'in development', 'prototype']),
    cover: z.string().optional(),      // e.g. /covers/my-game.png
    link: z.string().url().optional(), // itch.io / Steam page
    linkLabel: z.string().default('Play it'),
    platforms: z.array(z.enum(['PC', 'Web', 'Android'])).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    cover: z.string().optional(),
    game: z.string().optional(),       // the file name of a game, to link them
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),      // e.g. /team/ania.png
    order: z.number().default(99),
  }),
});

export const collections = { games, posts, team };
