export const docs = {
    name: 'NotificationCompass',
    slug: 'notificationcompass',
    url: 'https://notificationcompass.evanschleret.ch',
    description: 'Manage Laravel notification preferences by recipient, channel and team.',
    logo: '/mark.svg',
    source: 'EvanSchleret/notificationcompass.evanschleret.ch',
    branch: 'main',
    repositories: ['EvanSchleret/NotificationCompass'] as string[],
    author: {
        name: 'Evan Schleret',
        site: 'https://evanschleret.ch',
        github: 'https://github.com/EvanSchleret'
    },
    ecosystem: true,
    portfolio: 'https://evanschleret.ch/api/oss-packages',
    packages: [
        {
            name: 'Install NotificationCompass',
            icon: 'i-lucide-package',
            description: 'Add the package to a Laravel 12 or 13 application.',
            command: 'composer require evanschleret/notificationcompass',
            to: '/docs/getting-started'
        },
        {
            name: 'Create the preference tables',
            icon: 'i-lucide-monitor',
            description: 'Review pending migrations and apply them to your local database.',
            command: 'php artisan migrate',
            to: '/docs/getting-started/installation'
        }
    ],
    guides: [
        { label: 'Configure defaults', icon: 'i-lucide-settings', to: '/docs/reference/configuration', text: 'Choose how to handle unregistered notifications.' },
        { label: 'Test a weekly digest', icon: 'i-lucide-book-open', to: '/docs/getting-started/installation', text: 'Check delivery before and after a user opts in.' },
        { label: 'Connect an assistant', icon: 'i-lucide-bot', to: '/docs/mcp-ai', text: 'Read pages through Markdown or MCP.' },
        { label: 'Review releases', icon: 'i-lucide-git-branch', to: '/docs/community/releases', text: 'Read release notes from GitHub.' }
    ]
}
