<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'

definePageMeta({ layout: 'docs' })
const route = useRoute()
const { toc } = useAppConfig()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first())
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const { data: surround } = await useAsyncData(`${route.path}-surround`, () => queryCollectionItemSurroundings('docs', route.path, { fields: ['description'] }))
const title = page.value.seo?.title || page.value.title
useSeoMeta({ title, ogTitle: title, description: page.value.seo?.description || page.value.description })
const headline = computed(() => {
    const sectionKey = route.path.split('/').filter(Boolean)[1]
    const docsRoot = navigation?.value?.find(item => item.path === '/docs' || item.path === '/docs/.navigation')
    const section = docsRoot?.children?.find(item => item.path?.split('/').filter(Boolean)[1] === sectionKey)

    return section?.title || findPageHeadline(navigation?.value, page.value?.path)
})
const links = computed(() => toc?.bottom ? [{ icon: 'i-lucide-external-link', label: 'Edit this page', to: `${toc.bottom.edit}/${page.value?.stem}.${page.value?.extension}`, target: '_blank' }, ...(toc.bottom.links || [])] : [])
</script>

<template>
    <UPage v-if="page">
        <UPageHeader
            :title="page.title"
            :description="page.description"
            :headline="headline"
        >
            <template #links>
                <PageHeaderLinks />
            </template>
        </UPageHeader><UPageBody><ContentRenderer :value="page" /><USeparator v-if="surround?.length" /><UContentSurround :surround="surround" /></UPageBody><template
            v-if="page.body?.toc?.links?.length"
            #right
        >
            <UContentToc
                :title="toc?.title"
                :links="page.body.toc.links"
            >
                <template #bottom>
                    <UPageLinks
                        :title="toc.bottom.title"
                        :links="links"
                    />
                </template>
            </UContentToc>
        </template>
    </UPage>
</template>
