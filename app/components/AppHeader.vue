<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

interface GithubStarsResponse {
    total: number
}

interface GithubConfig {
    profile: string
    repositories: string[]
}

const runtimeConfig = useRuntimeConfig()
const route = useRoute()
const githubConfig = runtimeConfig.public.github as GithubConfig

const repositoryLabels: Record<string, string> = {
    'EvanSchleret/notificationcompass': 'NotificationCompass',
    'EvanSchleret/FormForge': 'FormForge Backend',
    'EvanSchleret/FormForgeClient': 'FormForge Client',
    'EvanSchleret/laravel-typebridge': 'Laravel Typebridge',
    'EvanSchleret/lara-mjml': 'Lara MJML',
    'EvanSchleret/laravel-user-presence': 'Laravel User Presence'
}

function formatRepositoryLabel(repository: string): string {
    return repositoryLabels[repository] ?? repository
}

const ossItems = computed<NavigationMenuItem[]>(() => githubConfig.repositories.map(repository => ({
    label: formatRepositoryLabel(repository),
    icon: 'i-lucide-package',
    to: `https://github.com/${repository}`,
    target: '_blank'
})))

const navigationItems = computed<NavigationMenuItem[]>(() => [
    {
        label: 'Docs',
        icon: 'i-lucide-book-open',
        to: '/docs/getting-started',
        active: route.path.startsWith('/docs')
    },
    {
        label: 'AI',
        icon: 'i-lucide-bot',
        to: '/docs/mcp-ai',
        active: route.path.startsWith('/docs/mcp-ai')
    },
    {
        label: 'OSS',
        icon: 'i-lucide-box',
        children: ossItems.value
    }
])

const { data: githubStars } = await useAsyncData<GithubStarsResponse>('github-stars', () => {
    return $fetch<GithubStarsResponse>('/api/github-stars')
}, {
    default: () => ({ total: 0 })
})

const formattedStars = computed<string>(() => new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1
}).format(githubStars.value?.total ?? 0))
</script>

<template>
    <UHeader
        :ui="{
            root: 'border-b border-default bg-default/90 backdrop-blur',
            left: 'min-w-0 lg:flex-1',
            center: 'hidden lg:flex min-w-0',
            right: 'items-center gap-1.5 lg:flex-1 lg:justify-end',
            body: 'fixed'
        }"
    >
        <template #left>
            <NuxtLink
                to="/"
                class="flex items-center gap-2"
            >
                <UIcon
                    name="i-lucide-compass"
                    class="size-5 text-primary"
                />
                <span class="text-base font-semibold tracking-tight text-highlighted">NotificationCompass</span>
            </NuxtLink>
        </template>
        <template #default>
            <UNavigationMenu
                color="neutral"
                variant="link"
                :items="navigationItems"
                class="hidden lg:flex"
            />
        </template>
        <template #right>
            <UContentSearchButton
                :collapsed="true"
                color="neutral"
                variant="ghost"
            />
            <UColorModeButton />
            <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-github"
                :to="githubConfig.profile"
                target="_blank"
                :label="formattedStars"
            />
        </template>
        <template #body>
            <UNavigationMenu
                color="neutral"
                variant="link"
                :items="navigationItems"
                highlight
                orientation="vertical"
                class="-mx-2.5 lg:hidden"
            />
        </template>
    </UHeader>
</template>
