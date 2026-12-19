<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const { docs } = useAppConfig()
const { packages, guides } = docs

const { copy, copied, text } = useClipboard({ legacy: true })
const toast = useToast()

async function copyCommand(command: string) {
    try {
        await copy(command)
    } catch {
        toast.add({ title: 'Select and copy the command manually', color: 'error' })
    }
}
</script>

<template>
    <UContainer class="home-shell">
        <section class="home-hero">
            <div class="relative z-10">
                <NuxtLink
                    to="/docs/community/releases"
                    class="release-link"
                >
                    <UIcon
                        name="i-lucide-git-pull-request"
                        class="size-4"
                    />
                    {{ docs.name }}
                    <span class="text-toned font-normal">What’s new</span>
                    <UIcon
                        name="i-lucide-chevron-right"
                        class="size-3.5"
                    />
                </NuxtLink>
                <h1>
                    <slot
                        name="title"
                        mdc-unwrap="p"
                    />
                </h1>
                <p class="hero-intro">
                    <slot
                        name="description"
                        mdc-unwrap="p"
                    />
                </p>
                <div class="flex flex-wrap gap-3">
                    <UButton
                        to="/docs/getting-started"
                        size="xl"
                        trailing-icon="i-lucide-arrow-right"
                        class="hero-button bg-primary text-inverted"
                    >
                        Get started
                    </UButton>
                    <UButton
                        :to="`https://github.com/${docs.repositories[0] || docs.source}`"
                        color="neutral"
                        variant="outline"
                        icon="i-lucide-github"
                        size="xl"
                        class="hero-button"
                    >
                        View on GitHub
                    </UButton>
                </div>
            </div>
            <div class="diagram-stage">
                <PackageDiagram />
            </div>
        </section>

        <section
            aria-label="Quick start"
            class="package-grid"
        >
            <article
                v-for="pkg in packages"
                :key="pkg.name"
                class="package"
            >
                <NuxtLink
                    :to="pkg.to"
                    class="group flex items-center gap-3"
                >
                    <UIcon
                        :name="pkg.icon"
                        class="size-7 text-primary"
                    />
                    <h2 class="text-highlighted group-hover:text-primary">{{ pkg.name }}</h2>
                    <UIcon
                        name="i-lucide-arrow-up-right"
                        class="ms-auto size-5 text-muted group-hover:text-primary"
                    />
                </NuxtLink>
                <p class="text-toned">
                    {{ pkg.description }}
                </p>
                <div class="install-command">
                    <span
                        aria-hidden="true"
                        class="text-primary"
                    >$</span>
                    <code>{{ pkg.command }}</code>
                    <UButton
                        :icon="copied && text === pkg.command ? 'i-lucide-check' : 'i-lucide-copy'"
                        :aria-label="copied && text === pkg.command ? 'Copied' : 'Copy ' + pkg.name + ' command'"
                        color="neutral"
                        variant="ghost"
                        class="ms-auto shrink-0"
                        @click="copyCommand(pkg.command)"
                    />
                </div>
            </article>
        </section>

        <section class="guide-section">
            <h2>Explore the docs</h2>
            <div class="grid md:grid-cols-2 gap-x-14">
                <NuxtLink
                    v-for="guide in guides"
                    :key="guide.to"
                    :to="guide.to"
                    class="group flex items-center gap-4 py-5 border-t border-default"
                >
                    <UIcon
                        :name="guide.icon"
                        class="size-6 shrink-0 text-primary"
                    />
                    <div>
                        <h3 class="font-semibold text-highlighted group-hover:text-primary">{{ guide.label }}</h3>
                        <p class="mt-1 text-sm text-toned">{{ guide.text }}</p>
                    </div>
                    <UIcon
                        name="i-lucide-arrow-right"
                        class="ms-auto size-4 shrink-0 text-muted group-hover:text-primary"
                    />
                </NuxtLink>
            </div>
        </section>
    </UContainer>
</template>
