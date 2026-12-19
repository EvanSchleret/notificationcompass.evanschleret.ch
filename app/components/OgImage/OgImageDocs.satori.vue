<script lang="ts" setup>
const props = withDefaults(defineProps<{ title?: string, description?: string, headline?: string }>(), {
    title: 'title',
    description: 'description'
})

const title = computed(() => (props.title || '').slice(0, 60))
const description = computed(() => (props.description || '').slice(0, 200))
</script>

<template>
    <div class="w-full h-full flex flex-col justify-center bg-[#0e1422]">
        <svg
            class="absolute right-0 top-0"
            width="360"
            height="330"
            viewBox="0 0 360 330"
            fill="none"
        >
            <path
                d="M20 211 190 121l170 90-170 90z"
                fill="#2454df"
            />
            <path
                d="M20 151 190 61l170 90-170 90z"
                fill="#739fff"
            />
            <path
                d="M20 91 190 1l170 90-170 90z"
                fill="#e7efff"
            />
        </svg>

        <div class="pl-20 w-210">
            <p
                v-if="headline"
                class="text-[24px] text-[#8baeff] mb-4 font-semibold"
            >
                {{ useAppConfig().docs.name }} / {{ headline }}
            </p>
            <h1
                v-if="title"
                class="m-0 text-[60px] font-semibold mb-4 text-white flex items-center"
            >
                <span>{{ title }}</span>
            </h1>
            <p
                v-if="description"
                class="text-[32px] text-[#E4E4E7] leading-tight w-175"
            >
                {{ description }}
            </p>
        </div>
    </div>
</template>
