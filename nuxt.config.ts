export default defineNuxtConfig({
    modules: [
        '@nuxt/eslint',
        '@nuxt/image',
        '@nuxt/ui',
        '@nuxt/content',
        'nuxt-og-image',
        'nuxt-llms',
        '@nuxtjs/mcp-toolkit'
    ],

    css: ['~/assets/css/main.css'],

    content: {
        experimental: {
            sqliteConnector: 'bun'
        },
        build: {
            markdown: {
                toc: { searchDepth: 1 },
                highlight: { langs: ['markdown', 'typescript', 'php', 'vue', 'css', 'bash', 'json'] }
            }
        }
    },

    runtimeConfig: {
        githubToken: process.env.GITHUB_TOKEN,
        public: {
            siteUrl: process.env.SITE_URL || 'https://notificationcompass.evanschleret.ch',
            github: {
                profile: 'https://github.com/EvanSchleret',
                starRepositories: ['EvanSchleret/notificationcompass'],
                repositories: [
                    'EvanSchleret/FormForge',
                    'EvanSchleret/FormForgeClient',
                    'EvanSchleret/laravel-typebridge',
                    'EvanSchleret/lara-mjml',
                    'EvanSchleret/laravel-user-presence'
                ],
                releaseRepositories: ['EvanSchleret/notificationcompass']
            }
        }
    },

    routeRules: {
        '/docs/community': { redirect: '/docs/open-source' },
        '/docs/community/release-notes': { redirect: '/docs/open-source/releases' },
        '/docs/community/**': { redirect: '/docs/open-source' }
    },

    experimental: { asyncContext: true },

    compatibilityDate: '2025-07-15',

    nitro: {
        preset: 'bun',
        externals: { inline: ['minimark'] }
    },

    eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } },

    icon: { provider: 'iconify' },

    llms: {
        domain: process.env.SITE_URL || 'https://notificationcompass.evanschleret.ch',
        title: 'NotificationCompass Wiki',
        description: 'Official documentation for context-aware notification preferences in Laravel.',
        full: {
            title: 'NotificationCompass Wiki - Full Documentation',
            description: 'Complete reference for NotificationCompass configuration, resolution, and extension points.'
        },
        sections: [
            { title: 'Getting Started', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/getting-started%' }] },
            { title: 'Concepts', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/concepts%' }] },
            { title: 'How do I?', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/how-do-i%' }] },
            { title: 'Reference', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/reference%' }] },
            { title: 'MCP and AI', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/mcp-ai%' }] }
        ]
    },

    mcp: { name: 'notificationcompass', version: '1.0.0' }
})
