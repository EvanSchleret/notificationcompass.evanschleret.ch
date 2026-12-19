import { docs } from '../docs.config'

export default defineAppConfig({
    ui: {
        colors: {
            primary: 'blue',
            neutral: 'zinc'
        },
        prose: {
            pre: {
                slots: {
                    header: 'bg-muted border-default rounded-t-xl font-mono',
                    base: 'bg-muted border-default rounded-xl py-4',
                    copy: 'lg:opacity-100'
                }
            }
        },
        footer: {
            slots: {
                root: 'border-t border-default',
                left: 'text-sm text-muted'
            }
        }
    },
    docs,
    seo: { siteName: docs.name },
    toc: {
        title: 'On this page',
        bottom: {
            title: 'Resources',
            edit: `https://github.com/${docs.source}/edit/${docs.branch}/content`,
            links: docs.repositories.map(repository => ({
                label: repository.split('/')[1] || repository,
                icon: 'i-lucide-github',
                to: `https://github.com/${repository}`,
                target: '_blank'
            }))
        }
    }
})
