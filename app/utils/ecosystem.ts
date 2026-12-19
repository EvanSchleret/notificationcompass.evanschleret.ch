export const packageGroups = [
    { id: 'laravel', label: 'Laravel packages' },
    { id: 'tools', label: 'Laravel utilities' },
    { id: 'nuxt', label: 'Nuxt & Vue' }
] as const

interface PackageEntry {
    name: string
    group: typeof packageGroups[number]['id']
    summary: string
    description: string
    docs?: string
}

const entries: PackageEntry[] = [
    {
        name: 'FormForge',
        group: 'laravel',
        summary: 'Form schemas and validation',
        description: 'Define, validate and version forms in Laravel. Share the same schema with a Nuxt interface.',
        docs: 'https://formforge.evanschleret.ch/docs/backend/overview'
    },
    {
        name: 'FormForgeClient',
        group: 'nuxt',
        summary: 'Form builder and renderer',
        description: 'Build, render and submit forms in Nuxt with typed components and composables.',
        docs: 'https://formforge.evanschleret.ch/docs/client/overview'
    },
    {
        name: 'nuxt-ui-calendar',
        group: 'nuxt',
        summary: 'Event calendar for Nuxt UI',
        description: 'Display events in a calendar built for Nuxt UI.'
    },
    {
        name: 'nuxt-typewriter',
        group: 'nuxt',
        summary: 'Text animations',
        description: 'Animate text in Nuxt by typing and erasing one character at a time.'
    },
    {
        name: 'laravel-cors-resolver',
        group: 'tools',
        summary: 'Request-based CORS policies',
        description: 'Resolve Laravel CORS policies for each incoming request.'
    },
    {
        name: 'NotificationCompass',
        group: 'laravel',
        summary: 'Notification preferences',
        description: 'Manage notification preferences across an application or within a specific context.',
        docs: 'https://notificationcompass.evanschleret.ch/'
    },
    {
        name: 'lara-mjml',
        group: 'laravel',
        summary: 'Responsive email templates',
        description: 'Render responsive MJML emails with Blade and Laravel mailables.'
    },
    {
        name: 'laravel-typebridge',
        group: 'tools',
        summary: 'API resources to TypeScript',
        description: 'Generate TypeScript types from Laravel API resources.'
    },
    {
        name: 'laravel-user-presence',
        group: 'laravel',
        summary: 'User availability',
        description: 'Track whether a user is online, idle or offline.'
    },
    {
        name: 'laravel-api-resource-tool',
        group: 'tools',
        summary: 'JSON resources and scopes',
        description: 'Standardize JSON resource responses and apply Eloquent query scopes from Laravel requests.'
    },
    {
        name: 'laravel-uuidable',
        group: 'tools',
        summary: 'UUIDs for Eloquent models',
        description: 'Generate UUIDs for Eloquent models and look them up by UUID in queries and routes.'
    }
]

export const ecosystemPackages = entries.map((item) => {
    const repository = `EvanSchleret/${item.name}`
    const github = `https://github.com/${repository}`
    return {
        ...item,
        repository,
        github,
        image: `/packages/${item.name.toLowerCase()}.svg`,
        framework: item.group === 'nuxt' ? 'nuxt' : 'laravel',
        to: item.docs ?? github
    }
})

export const ecosystemFilters = [
    { id: 'all', label: 'All packages', to: '/ecosystem' },
    { id: 'laravel', label: 'Laravel', to: '/ecosystem?framework=laravel' },
    { id: 'nuxt', label: 'Nuxt & Vue', to: '/ecosystem?framework=nuxt' }
]
