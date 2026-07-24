import { z } from 'zod'
import { getRequestURL } from 'h3'
import { queryCollection } from '@nuxt/content/server'
import { defineMcpTool } from '@nuxtjs/mcp-toolkit/server'
import { useEvent } from 'nitropack/runtime/internal/context'
import type {} from '../../../.nuxt/content/types'

export default defineMcpTool({
    description: 'Retrieves the complete Markdown source and metadata for one exact NotificationCompass documentation path. Use list-pages first when the path is unknown.',
    inputSchema: {
        path: z.string().describe('An exact documentation path such as /docs/getting-started/installation')
    },
    cache: '1h',
    handler: async ({ path }) => {
        const event = useEvent()
        const url = getRequestURL(event)
        const siteUrl = import.meta.dev ? `${url.protocol}//${url.hostname}:${url.port}` : url.origin
        const page = await queryCollection(event, 'docs').where('path', '=', path).select('title', 'path', 'description').first()

        if (!page) {
            return { content: [{ type: 'text', text: 'Page not found' }], isError: true }
        }

        try {
            const content = await $fetch<string>(`/raw${path}.md`, { baseURL: siteUrl })
            return {
                content: [{ type: 'text', text: JSON.stringify({ ...page, content, url: `${siteUrl}${page.path}` }, null, 2) }]
            }
        } catch {
            return { content: [{ type: 'text', text: 'Failed to get page' }], isError: true }
        }
    }
})
