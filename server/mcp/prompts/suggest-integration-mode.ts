import { z } from 'zod'
import { defineMcpPrompt } from '@nuxtjs/mcp-toolkit/server'

export default defineMcpPrompt({
    description: 'Suggests a safe NotificationCompass integration path based on project constraints.',
    inputSchema: {
        stack: z.string().describe('Project stack, for example Laravel 12 + Eloquent + queued notifications'),
        needs: z.string().describe('Short description of the notification preference requirements')
    },
    handler: async ({ stack, needs }) => ({
        messages: [{
            role: 'user',
            content: {
                type: 'text',
                text: `Given this project stack: ${stack}. Constraints: ${needs}. Suggest a safe NotificationCompass integration path, explain trade-offs, and propose concrete first implementation steps grounded in the available documentation.`
            }
        }]
    })
})
