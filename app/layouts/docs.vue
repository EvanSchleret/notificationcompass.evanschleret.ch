<template>
    <UContainer class="reader">
        <UPage :ui="{ root: 'reader-grid', left: 'min-w-0', center: 'min-w-0' }">
            <template #left>
                <UPageAside class="reader-sidebar">
                    <DocsNavigation />
                </UPageAside>
            </template>

            <slot />
        </UPage>
    </UContainer>
</template>
