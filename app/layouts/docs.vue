<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

interface SectionLink {
    label: string
    to: string
    icon?: string
    active?: boolean
}

const route = useRoute()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const defaultSectionIcons: Record<string, string> = {
    'getting-started': 'i-lucide-rocket',
    'concepts': 'i-lucide-layers-3',
    'how-do-i': 'i-lucide-circle-help',
    'reference': 'i-lucide-code-2',
    'mcp-ai': 'i-lucide-bot',
    'open-source': 'i-lucide-git-pull-request'
}

const sectionOrder = ['getting-started', 'concepts', 'how-do-i', 'reference', 'mcp-ai', 'open-source']

const sectionChildOrder: Record<string, string[]> = {
    'getting-started': ['', 'installation'],
    'concepts': ['', 'resolution', 'contexts'],
    'how-do-i': ['', 'define-notification-types', 'build-settings-screen', 'use-contextual-preferences', 'check-a-notification', 'replace-a-resolver'],
    'reference': ['', 'configuration', 'api', '3-storage'],
    'mcp-ai': ['', 'connect-your-client', 'tools-prompts-resources'],
    'open-source': ['', 'roadmap', 'releases', 'contributing', 'getting-help', 'security']
}

function hasPath(item: ContentNavigationItem): item is ContentNavigationItem & { path: string } {
    return typeof item.path === 'string' && item.path.length > 0 && item.path !== '/'
}

function sectionKeyFromPath(path: string | undefined): string {
    const segments = typeof path === 'string' ? path.split('/').filter(Boolean) : []
    return segments[0] === 'docs' ? (segments[1] ?? '') : (segments[0] ?? '')
}

function sectionChildKeyFromPath(path: string | undefined): string {
    const segments = typeof path === 'string' ? path.split('/').filter(Boolean) : []
    return segments[0] === 'docs' ? (segments[2] ?? '') : (segments[1] ?? '')
}

function normalizeItem(item: ContentNavigationItem, isSection: boolean = false): ContentNavigationItem | null {
    const children = (item.children ?? [])
        .map(child => normalizeItem(child))
        .filter((child): child is ContentNavigationItem => child !== null)
    const currentPath = hasPath(item) ? item.path : undefined
    const resolvedPath = typeof currentPath === 'string' && !currentPath.endsWith('/.navigation')
        ? currentPath
        : (children.find(hasPath)?.path ?? undefined)

    if (typeof resolvedPath !== 'string' || resolvedPath.length === 0) {
        return null
    }

    const sectionKey = sectionKeyFromPath(resolvedPath)
    const sectionPath = isSection ? `/docs/${sectionKey}` : resolvedPath

    return {
        ...item,
        ...(isSection ? { icon: defaultSectionIcons[sectionKey] } : {}),
        path: sectionPath,
        children
    }
}

const normalizedNavigation = computed<ContentNavigationItem[]>(() => {
    const docsRoot = (navigation?.value ?? []).find(item => hasPath(item) && (item.path === '/docs' || item.path === '/docs/.navigation'))
    const source = docsRoot?.children ?? navigation?.value ?? []

    return source
        .map(item => normalizeItem(item, true))
        .filter((item): item is ContentNavigationItem => item !== null)
        .sort((a, b) => {
            const aIndex = sectionOrder.indexOf(sectionKeyFromPath(a.path))
            const bIndex = sectionOrder.indexOf(sectionKeyFromPath(b.path))
            return (aIndex === -1 ? Number.POSITIVE_INFINITY : aIndex) - (bIndex === -1 ? Number.POSITIVE_INFINITY : bIndex)
        })
})

const currentSectionKey = computed(() => sectionKeyFromPath(route.path))

const sectionLinks = computed<SectionLink[]>(() => normalizedNavigation.value
    .filter(hasPath)
    .map(item => ({
        label: item.title,
        to: item.path,
        icon: typeof item.icon === 'string' ? item.icon : defaultSectionIcons[sectionKeyFromPath(item.path)],
        active: sectionKeyFromPath(item.path) === currentSectionKey.value
    })))

const currentSectionNavigation = computed<ContentNavigationItem[]>(() => {
    const currentSection = normalizedNavigation.value.find(item => hasPath(item) && sectionKeyFromPath(item.path) === currentSectionKey.value)
    if (!currentSection) {
        return normalizedNavigation.value
    }

    const children = currentSection.children ?? []
    const order = sectionChildOrder[currentSectionKey.value] ?? []
    if (children.length === 0 || order.length === 0) {
        return children.length > 0 ? children : [currentSection]
    }

    return [...children].sort((a, b) => {
        const aIndex = order.indexOf(sectionChildKeyFromPath(a.path))
        const bIndex = order.indexOf(sectionChildKeyFromPath(b.path))
        return (aIndex === -1 ? Number.POSITIVE_INFINITY : aIndex) - (bIndex === -1 ? Number.POSITIVE_INFINITY : bIndex)
    })
})
</script>

<template>
    <div>
        <div
            v-if="sectionLinks.length > 0"
            class="w-full border-y border-default bg-elevated/40"
        >
            <UContainer>
                <UNavigationMenu
                    color="neutral"
                    variant="link"
                    :items="sectionLinks"
                    class="w-full"
                    highlight
                />
            </UContainer>
        </div>

        <UContainer class="py-4">
            <UPage>
                <template #left>
                    <UPageAside>
                        <UContentNavigation
                            highlight
                            :navigation="currentSectionNavigation"
                        />
                    </UPageAside>
                </template>

                <slot />
            </UPage>
        </UContainer>
    </div>
</template>
