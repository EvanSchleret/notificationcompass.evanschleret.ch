import { defineContentConfig, defineCollection } from '@nuxt/content'
import { defineSitemapSchema } from '@nuxtjs/sitemap/content'
import { z } from 'zod'

export default defineContentConfig({
    collections: {
        landing: defineCollection({
            type: 'page',
            source: 'index.md',
            schema: z.object({
                sitemap: defineSitemapSchema()
            })
        }),
        docs: defineCollection({
            type: 'page',
            source: {
                include: 'docs/**'
            },
            schema: z.object({
                sitemap: defineSitemapSchema(),
                links: z.array(z.object({
                    label: z.string(),
                    icon: z.string(),
                    to: z.string(),
                    target: z.string().optional()
                })).optional()
            })
        })
    }
})
