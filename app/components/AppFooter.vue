<script setup lang="ts">
const { docs } = useAppConfig()
const year = new Date().getFullYear()
const columns = [
    {
        title: 'Documentation',
        links: [
            { label: 'Getting started', to: '/docs/getting-started' },
            ...docs.guides.slice(0, 3)
        ]
    },
    {
        title: 'Community',
        links: [
            { label: 'Releases', to: '/docs/community/releases' },
            { label: 'Contributing', to: '/docs/community/contributing' },
            ...docs.repositories.map(repo => ({ label: 'Source code', to: 'https://github.com/' + repo }))
        ]
    },
    ...(docs.ecosystem ? [{ title: 'Ecosystem', links: ecosystemFilters }] : [])
]

const socials = [
    { label: 'GitHub', icon: 'i-simple-icons-github', to: docs.author.github },
    { label: 'Website', icon: 'i-lucide-globe', to: docs.author.site }
]
</script>

<template>
    <footer class="border-t border-default bg-muted">
        <UContainer class="home-shell">
            <div class="grid gap-y-10 gap-x-5 grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] py-12 lg:py-16">
                <div class="col-span-2 lg:col-span-1">
                    <NuxtLink
                        to="/"
                        class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-highlighted"
                    >
                        <img
                            :src="docs.logo"
                            width="32"
                            height="32"
                            alt=""
                        >
                        {{ docs.name }}
                    </NuxtLink>
                    <p class="text-sm mt-4 text-toned leading-relaxed">
                        {{ docs.description }}<br>
                        Built by <NuxtLink
                            :to="docs.author.site"
                            class="font-medium hover:underline text-highlighted"
                        >{{ docs.author.name }}</NuxtLink>.
                    </p>
                    <div class="mt-4 flex gap-1 -ms-2">
                        <UButton
                            v-for="social in socials"
                            :key="social.label"
                            :to="social.to"
                            :icon="social.icon"
                            :aria-label="social.label"
                            color="neutral"
                            variant="ghost"
                        />
                    </div>
                </div>
                <nav
                    v-for="column in columns"
                    :key="column.title"
                    :aria-label="column.title + ' links'"
                    class="flex flex-col items-start gap-3 text-sm"
                >
                    <h2 class="text-highlighted font-semibold mb-1">
                        {{ column.title }}
                    </h2>
                    <NuxtLink
                        v-for="link in column.links"
                        :key="link.to"
                        :to="link.to"
                        class="text-toned hover:text-primary inline-flex items-center gap-1"
                    >
                        {{ link.label }}
                        <UIcon
                            v-if="link.to.startsWith('https:')"
                            name="i-lucide-arrow-up-right"
                            class="size-3.5"
                        />
                    </NuxtLink>
                </nav>
            </div>
            <div class="border-t border-default flex items-center gap-4 flex-wrap py-5 text-sm text-muted">
                <span class="me-auto">© {{ year }} {{ docs.author.name }}</span>
                <NuxtLink
                    :to="`https://github.com/${docs.source}/blob/${docs.branch}/LICENSE`"
                    class="hover:text-primary"
                >MIT License</NuxtLink>
                <UColorModeButton />
            </div>
        </UContainer>
    </footer>
</template>
