import { ecosystemPackages } from './app/utils/ecosystem'

import { docs } from './docs.config'

const siteUrl = process.env.SITE_URL || docs.url

export default defineNuxtConfig({
    modules: [
        '@nuxt/eslint',
        '@nuxt/image',
        '@nuxt/ui',
        '@nuxtjs/robots',
        '@nuxtjs/sitemap',
        '@nuxt/content',
        'nuxt-og-image',
        'nuxt-llms',
        '@nuxtjs/mcp-toolkit'
    ],

    devtools: {
        enabled: true
    },

    css: ['~/assets/css/main.css'],

    site: {
        url: siteUrl || undefined
    },

    content: {
        build: {
            markdown: {
                toc: {
                    searchDepth: 1
                },
                highlight: {
                    langs: [
                        'markdown',
                        'typescript',
                        'javascript',
                        'php',
                        'vue',
                        'css',
                        'bash',
                        'json'
                    ]
                }
            }
        },
        experimental: {
            sqliteConnector: process.env.NODE_ENV === 'development' && !process.versions.bun ? 'native' : 'bun'
        }
    },

    mdc: {
        highlight: {
            noApiRoute: false
        }
    },

    runtimeConfig: {
        githubToken: process.env.GITHUB_TOKEN || '',
        public: {
            github: {
                profile: docs.author.github,
                releaseRepositories: docs.repositories,
                repositories: docs.ecosystem ? ecosystemPackages.map(pkg => pkg.repository) : docs.repositories,
                portfolio: docs.ecosystem ? docs.portfolio : ''
            }
        }
    },

    experimental: {
        asyncContext: true
    },

    compatibilityDate: '2024-07-11',

    nitro: {
        preset: 'bun',
        externals: {
            inline: ['minimark']
        }
    },

    eslint: {
        config: {
            stylistic: {
                commaDangle: 'never',
                braceStyle: '1tbs'
            }
        }
    },

    icon: {
        provider: 'iconify'
    },

    llms: {
        domain: siteUrl || 'http://localhost:3000',
        title: docs.name,
        description: docs.description,
        sections: [{ title: 'Documentation', contentCollection: 'docs' }]
    },

    mcp: {
        name: docs.slug,
        version: '1.0.0'
    }
})
