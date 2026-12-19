<script setup lang="ts">
const { docs } = useAppConfig()
const emit = defineEmits<{ navigate: [] }>()
const current = useRuntimeConfig().public.github.releaseRepositories
const groups = packageGroups.map(group => ({
    ...group,
    items: ecosystemPackages.filter(pkg => pkg.group === group.id)
}))
</script>

<template>
    <nav aria-label="Package ecosystem">
        <div class="grid gap-5 lg:grid-cols-3 lg:p-5">
            <section
                v-for="group in groups"
                :key="group.id"
            >
                <h2 class="mb-2 px-2 text-sm font-semibold text-toned">
                    {{ group.label }}
                </h2>
                <NuxtLink
                    v-for="pkg in group.items"
                    :key="pkg.name"
                    :to="pkg.to"
                    class="flex items-center gap-3 rounded-lg p-2 lg:py-3 hover:bg-muted focus-visible:outline-primary group"
                    @click="emit('navigate')"
                >
                    <img
                        :src="pkg.image"
                        alt=""
                        width="48"
                        height="42"
                        class="rounded-md object-cover size-11 shrink-0"
                    >
                    <span class="min-w-0">
                        <span class="block text-sm font-semibold text-highlighted group-hover:text-primary wrap-anywhere">{{ pkg.name }}
                            <UIcon
                                v-if="current.includes(pkg.repository)"
                                name="i-lucide-book-open"
                                class="inline-block size-3.5 ms-1 text-primary"
                                aria-label="In these docs"
                            />
                        </span>
                        <span class="block text-xs text-muted mt-1">{{ pkg.summary }}</span>
                    </span>
                </NuxtLink>
            </section>
        </div>
        <div class="flex flex-wrap justify-between items-center gap-2 border-t border-default mt-4 pt-3 lg:mt-0 lg:bg-muted lg:px-6 lg:py-3">
            <UButton
                to="/ecosystem"
                variant="link"
                trailing-icon="i-lucide-arrow-right"
                @click="emit('navigate')"
            >
                View all {{ ecosystemPackages.length }} packages
            </UButton>
            <UButton
                :to="docs.author.site"
                color="neutral"
                variant="link"
                trailing-icon="i-lucide-arrow-up-right"
                @click="emit('navigate')"
            >
                {{ docs.author.name }}
            </UButton>
        </div>
    </nav>
</template>
