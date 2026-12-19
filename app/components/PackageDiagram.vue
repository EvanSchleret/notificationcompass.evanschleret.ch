<template>
    <svg
        viewBox="0 0 580 430"
        fill="none"
        aria-hidden="true"
        class="form-diagram"
    >
        <defs>
            <linearGradient
                id="dial"
                x2="0.8"
                y2="1"
            >
                <stop stop-color="#73baff" />
                <stop
                    offset="1"
                    stop-color="#143bd4"
                />
            </linearGradient>
        </defs>
        <g transform="translate(290 215)">
            <circle
                r="204"
                stroke="#609cff"
                stroke-dasharray="3 7"
            />
            <circle
                r="170"
                stroke="#609cff"
                stroke-opacity=".5"
            />
            <circle
                cy="10"
                r="130"
                fill="#1534a3"
            />
            <circle
                r="130"
                fill="url(#dial)"
                stroke="#9bcaff"
                stroke-width="4"
            />
            <circle
                r="113"
                stroke="white"
                stroke-width="9"
                stroke-dasharray="2 9.094"
            />
            <path
                d="M-72 72 -28-28 72-72 28 28Z"
                fill="#bbdfff"
            />
            <path
                d="M-28-28 72-72 28 28Z"
                fill="white"
            />
            <circle
                r="17"
                fill="#2354dc"
                stroke="white"
                stroke-width="6"
            />
        </g>
        <g
            v-for="(item, index) in ['mail', 'bell', 'message-circle']"
            :key="item"
            :transform="['translate(109 132)', 'translate(467 110)', 'translate(430 353)'][index]"
        >
            <rect
                x="-42"
                y="-42"
                width="84"
                height="84"
                rx="24"
                fill="white"
                stroke="#bdd8ff"
                stroke-width="2"
            />
            <foreignObject
                x="-22"
                y="-22"
                width="44"
                height="44"
            >
                <UIcon
                    :name="'i-lucide-' + item"
                    class="size-11 text-blue-600"
                />
            </foreignObject>
        </g>
    </svg>
</template>
