import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.string(),
    updated: z.string().optional(),
    category: z.string().default("guides"),
    image: z.string().optional(),
    imageAlt: z.string().default(""),
    author: z.string().optional(),
    relatedServices: z.array(z.string()).default([]),
    draft: z.boolean().default(false)
  })
});

const legal = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().max(170)
  })
});

export const collections = { blog, legal };
