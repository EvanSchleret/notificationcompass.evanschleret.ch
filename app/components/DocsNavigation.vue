<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const normalizedNavigation = computed(() => {
    const items = navigation?.value ?? []
    return items.find(item => item.path === '/docs' || item.path === '/docs/.navigation')?.children ?? items
})
</script>

<template>
    <nav
        aria-label="Documentation"
        class="docs-nav"
    >
        <UContentNavigation
            :key="route.path"
            :default-open="true"
            :navigation="normalizedNavigation"
            :ui="{ link: 'py-2 gap-2.5', linkLeadingIcon: 'size-4.5', linkTitle: 'whitespace-normal wrap-anywhere', listWithChildren: 'ms-2 border-s border-default' }"
            highlight
        >
            <template #link-title="{ link }">
                <template
                    v-for="(part, index) in link.title.split(/(?<=[a-z])(?=[A-Z])/)"
                    :key="index"
                >
                    <wbr v-if="index">{{ part }}
                </template>
            </template>
        </UContentNavigation>
    </nav>
</template>
