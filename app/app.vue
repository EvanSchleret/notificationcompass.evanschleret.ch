<script setup lang="ts">
const { seo } = useAppConfig()
const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), { server: false })

useHead({ meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }], link: [{ rel: 'icon', href: '/favicon.ico' }], htmlAttrs: { lang: 'en' } })
useSeoMeta({ titleTemplate: `%s - ${seo?.siteName}`, ogSiteName: seo?.siteName, twitterCard: 'summary_large_image' })
provide('navigation', navigation)
</script>

<template>
    <UApp>
        <NuxtLoadingIndicator />
        <UBanner
            id="notificationcompass-v1"
            color="primary"
            icon="i-lucide-lightbulb"
            title="NotificationCompass v1.x is stable. See the roadmap for planned improvements."
            :actions="[{ label: 'View the roadmap', to: '/docs/open-source/roadmap', trailingIcon: 'i-lucide-arrow-right' }]"
            close
        />
        <AppHeader />
        <UMain><NuxtLayout><NuxtPage /></NuxtLayout></UMain>
        <AppFooter />
        <ClientOnly>
            <LazyUContentSearch
                :files="files"
                :navigation="navigation"
            />
        </ClientOnly>
    </UApp>
</template>
