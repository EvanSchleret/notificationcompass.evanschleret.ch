<script setup lang="ts">
useSeoMeta({
    title: 'Open source ecosystem',
    description: 'Explore Laravel and Nuxt packages, with documentation, source code and release links.'
})

const { docs } = useAppConfig()
if (!docs.ecosystem) throw createError({ statusCode: 404, statusMessage: 'Page not found' })
const route = useRoute()
const { data, status } = useLazyFetch('/api/github-stars', { server: false, key: 'ecosystem-metadata' })
const active = computed(() => ecosystemFilters.find(filter => filter.id === route.query.framework) ?? ecosystemFilters[0]!)
const visible = computed(() => ecosystemPackages
    .filter(pkg => active.value.id === 'all' || pkg.framework === active.value.id)
    .map(pkg => ({
        ...pkg,
        meta: data.value?.repositories.find(item => item.repository === pkg.repository)
    })))
const current = useRuntimeConfig().public.github.releaseRepositories
</script>

<template>
    <UContainer class="home-shell py-10 lg:py-14">
        <header class="mb-8 lg:mb-10">
            <h1 class="text-5xl lg:text-7xl font-bold text-highlighted tracking-[-0.055em] leading-[1.06] text-balance">
                Open source ecosystem
            </h1>
            <p class="text-lg sm:text-xl text-toned mt-5 leading-relaxed">
                Laravel and Nuxt packages built and maintained by
                <NuxtLink
                    :to="docs.author.site"
                    class="font-medium text-primary hover:underline"
                >{{ docs.author.name }}</NuxtLink>.
            </p>
        </header>

        <div class="flex flex-wrap gap-3 justify-between items-center border-b border-default pb-5 mb-8">
            <nav
                class="flex gap-1 flex-wrap"
                aria-label="Filter packages"
            >
                <UButton
                    v-for="filter in ecosystemFilters"
                    :key="filter.id"
                    :to="filter.to"
                    :active="active.id === filter.id"
                    :aria-current="active.id === filter.id ? 'page' : undefined"
                    color="neutral"
                    variant="ghost"
                    active-color="primary"
                    active-variant="soft"
                    active-class="font-semibold"
                    class="rounded-full px-3.5 py-2"
                >
                    {{ filter.label }}
                </UButton>
            </nav>
            <p
                role="status"
                class="text-sm text-muted"
            >
                {{ visible.length }} packages
            </p>
        </div>

        <p
            v-if="status === 'error'"
            class="text-sm text-muted mb-6"
        >
            Some GitHub statistics are temporarily unavailable.
        </p>
        <div class="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <article
                v-for="pkg in visible"
                :key="pkg.name"
                class="flex flex-col min-w-0"
            >
                <NuxtLink
                    :to="pkg.to"
                    class="group rounded-xl focus-visible:outline-primary"
                >
                    <div class="overflow-hidden rounded-xl bg-muted">
                        <img
                            :src="pkg.image"
                            width="360"
                            height="224"
                            alt=""
                            class="w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                        >
                    </div>
                    <div class="flex items-center justify-between gap-2 mt-5">
                        <h2 class="text-highlighted text-xl xl:text-2xl tracking-tight font-semibold group-hover:text-primary wrap-anywhere">
                            {{ pkg.name }}
                        </h2>
                        <UIcon
                            :name="pkg.to.startsWith('/') ? 'i-lucide-arrow-right' : 'i-lucide-arrow-up-right'"
                            class="size-5 shrink-0 text-muted group-hover:text-primary"
                        />
                    </div>
                </NuxtLink>
                <p class="text-toned mt-2 leading-relaxed">
                    {{ pkg.description }}
                </p>
                <div class="flex flex-wrap gap-2 items-center mt-4 mb-6">
                    <UBadge
                        variant="subtle"
                        color="neutral"
                        :icon="pkg.framework === 'nuxt' ? 'i-simple-icons-nuxt' : 'i-simple-icons-laravel'"
                    >
                        {{ pkg.framework === 'nuxt' ? 'Nuxt & Vue' : 'Laravel' }}
                    </UBadge>
                    <UBadge
                        v-if="current.includes(pkg.repository)"
                        variant="soft"
                    >
                        In these docs
                    </UBadge>
                </div>
                <div class="mt-auto pt-4 border-t border-default flex items-center gap-3 text-sm text-muted">
                    <template v-if="pkg.meta">
                        <span
                            v-if="pkg.meta.stars !== null"
                            class="inline-flex items-center gap-1.5"
                        >
                            <UIcon
                                name="i-lucide-star"
                                class="size-4"
                            />
                            {{ pkg.meta.stars }}<span class="sr-only"> GitHub stars</span>
                        </span>
                        <span v-if="pkg.meta.license">{{ pkg.meta.license }}</span>
                        <NuxtLink
                            v-if="pkg.meta.stars === null && !pkg.meta.version"
                            :to="pkg.github + '/releases'"
                            class="text-primary hover:underline"
                        >
                            View releases
                        </NuxtLink>
                        <NuxtLink
                            v-if="pkg.meta.version"
                            :to="pkg.github + '/releases/tag/' + encodeURIComponent(pkg.meta.version)"
                            class="text-primary hover:underline"
                        >
                            {{ pkg.meta.version }}
                        </NuxtLink>
                    </template>
                    <USkeleton
                        v-else-if="status === 'idle' || status === 'pending'"
                        class="h-4 w-24"
                    />
                    <div class="ms-auto flex items-center">
                        <UButton
                            v-if="pkg.docs"
                            :to="pkg.docs"
                            icon="i-lucide-book-open"
                            color="neutral"
                            variant="ghost"
                            :aria-label="pkg.name + ' documentation'"
                        />
                        <UButton
                            :to="pkg.github"
                            icon="i-simple-icons-github"
                            variant="ghost"
                            color="neutral"
                            :aria-label="pkg.name + ' on GitHub'"
                        />
                    </div>
                </div>
            </article>
        </div>
    </UContainer>
</template>
