import { z } from 'zod'
import { defineMcpPrompt } from '@nuxtjs/mcp-toolkit/server'

export default defineMcpPrompt({
    description: 'Reviews a NotificationCompass integration plan and identifies missing authorization, context, delivery, and observability decisions.',
    inputSchema: {
        stack: z.string().describe('Application stack, for example Laravel 12 + Eloquent + queued notifications'),
        contexts: z.string().describe('Business contexts and how the application resolves them, for example communities and teams'),
        authorization: z.string().describe('How recipients and administrators are authorized to access contexts'),
        delivery: z.string().describe('Notification channels, queueing, caching, and delivery requirements'),
        observability: z.string().describe('Audit, logging, Telescope, metrics, or real-time interface requirements')
    },
    handler: async ({ stack, contexts, authorization, delivery, observability }) => ({
        messages: [{
            role: 'user',
            content: {
                type: 'text',
                text: `Review this NotificationCompass integration using the available documentation.

Application stack: ${stack}
Contexts: ${contexts}
Authorization: ${authorization}
Delivery requirements: ${delivery}
Observability requirements: ${observability}

Return:
1. A recommended integration architecture.
2. The NotificationCompass definitions and context contracts to configure.
3. The authorization checks that must be implemented.
4. The relevant cache, queue, and event considerations.
5. A short implementation checklist.
6. Risks, ambiguities, and assumptions that the developer must verify.

Use exact documentation paths and API names whenever possible. Do not invent application models or assume access to application data.`
            }
        }]
    })
})
