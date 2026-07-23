<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const route = useRoute()
const toast = useToast()
const { copy, copied } = useClipboard()
const rawPath = computed(() => `/raw${route.path}.md`)
async function copyPage(): Promise<void> {
    copy(await $fetch<string>(rawPath.value))
    toast.add({ title: 'Copied to clipboard', icon: 'i-lucide-check-circle' })
}
</script>

<template>
    <UButton
        label="Copy page"
        :icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
        color="neutral"
        variant="outline"
        @click="copyPage"
    />
</template>
