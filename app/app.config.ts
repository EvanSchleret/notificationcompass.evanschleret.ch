export default defineAppConfig({
    ui: { colors: { primary: 'green', neutral: 'slate' } },
    seo: { siteName: 'NotificationCompass Wiki' },
    header: {
        title: 'NotificationCompass Wiki', to: '/', logo: { alt: '', light: '', dark: '' }, search: true, colorMode: true,
        links: [{ 'label': 'GitHub', 'icon': 'i-lucide-github', 'to': 'https://github.com/EvanSchleret/notificationcompass', 'target': '_blank', 'aria-label': 'NotificationCompass repository' }]
    },
    footer: { credits: 'Evan Schleret · NotificationCompass', colorMode: false },
    toc: {
        title: 'On this page',
        bottom: {
            title: 'Resources',
            edit: 'https://github.com/EvanSchleret/notificationcompass.schleret.ch/edit/main/content',
            links: [
                { icon: 'i-lucide-box', label: 'Packagist', to: 'https://packagist.org/packages/evanschleret/notificationcompass', target: '_blank' },
                { icon: 'i-lucide-github', label: 'GitHub', to: 'https://github.com/EvanSchleret/notificationcompass', target: '_blank' }
            ]
        }
    }
})
