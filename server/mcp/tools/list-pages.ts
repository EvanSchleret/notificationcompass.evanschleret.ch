import { getRequestURL } from 'h3'
import { queryCollection } from '@nuxt/content/server'
import { defineMcpTool } from '@nuxtjs/mcp-toolkit/server'
import { useEvent } from 'nitropack/runtime/internal/context'
import type {} from '../../../.nuxt/content/types'

export default defineMcpTool({
    description: 'Lists NotificationCompass documentation pages with their exact paths, descriptions, and URLs. Use this when exploring the documentation or when the exact page path is unknown.',
    cache: '1h',
    handler: async () => {
        const event = useEvent()
        const url = getRequestURL(event)
        const siteUrl = import.meta.dev ? `${url.protocol}//${url.hostname}:${url.port}` : url.origin
        const pages = await queryCollection(event, 'docs').select('title', 'path', 'description').all()

        return {
            content: [{
                type: 'text',
                text: JSON.stringify(pages.map(page => ({
                    title: page.title,
                    path: page.path,
                    description: page.description,
                    url: `${siteUrl}${page.path}`
                })), null, 2)
            }]
        }
    }
})
