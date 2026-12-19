<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'

definePageMeta({
    layout: 'docs'
})

const route = useRoute()
const { toc } = useAppConfig()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first())
if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
    return queryCollectionItemSurroundings('docs', route.path, {
        fields: ['description']
    })
})

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description
})

const headline = computed(() => {
    const segments = route.path.split('/').filter(Boolean)
    const sectionKey = segments[0] === 'docs' ? segments[1] : segments[0]
    const docsRoot = navigation?.value?.find(item => item.path === '/docs' || item.path === '/docs/.navigation')
    const section = docsRoot?.children?.find(item => item.path?.split('/').filter(Boolean)[1] === sectionKey)

    return section?.title || findPageHeadline(navigation?.value, page.value?.path)
})

defineOgImage('DocsSatori', {
    headline: headline.value
})

const links = computed(() => {
    const links = []
    if (toc?.bottom?.edit) {
        links.push({
            icon: 'i-lucide-external-link',
            label: 'Edit this page',
            to: `${toc.bottom.edit}/${page?.value?.stem}.${page?.value?.extension}`,
            target: '_blank'
        })
    }

    return [...links, ...(toc?.bottom?.links || [])].filter(Boolean)
})
</script>

<template>
    <UPage
        v-if="page"
        :ui="{ center: 'min-w-0', root: 'article-grid' }"
    >
        <UPageHeader
            :title="page.title"
            :description="page.description"
            :headline="headline"
            :ui="{
                root: 'pt-6 lg:pt-9 pb-7',
                headline: 'flex-wrap justify-between gap-3 mb-4',
                title: 'text-4xl xl:text-5xl tracking-[-0.045em] leading-[1.1] wrap-anywhere',
                description: 'text-base sm:text-lg text-toned leading-relaxed',
                links: 'shrink-0',
                wrapper: 'lg:items-start'
            }"
        >
            <template #headline>
                <span>{{ headline }}</span>
                <PageHeaderLinks />
            </template>
            <template
                v-if="page.links?.length"
                #links
            >
                <UButton
                    v-for="(link, index) in page.links"
                    :key="index"
                    v-bind="link"
                />
            </template>
        </UPageHeader>

        <UPageBody>
            <ContentRenderer
                class="reader-prose"
                :value="page"
            />

            <USeparator v-if="surround?.length" />

            <UContentSurround :surround="surround" />
        </UPageBody>

        <template
            v-if="page?.body?.toc?.links?.length"
            #right
        >
            <UContentToc
                :ui="{ root: 'lg:px-0 lg:mx-0', container: 'lg:pt-11', linkText: 'whitespace-normal wrap-anywhere' }"
                :title="toc?.title"
                :links="page.body?.toc?.links"
            >
                <template
                    v-if="toc?.bottom"
                    #bottom
                >
                    <div
                        class="hidden lg:block space-y-6"
                        :class="{ '!mt-6': page.body?.toc?.links?.length }"
                    >
                        <USeparator
                            v-if="page.body?.toc?.links?.length"
                            type="dashed"
                        />

                        <UPageLinks
                            :ui="{ linkLabel: 'whitespace-normal' }"
                            :title="toc.bottom.title"
                            :links="links"
                        />
                    </div>
                </template>
            </UContentToc>
        </template>
    </UPage>
</template>
