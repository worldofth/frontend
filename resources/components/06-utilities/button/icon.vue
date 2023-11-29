<template>
    <button
        class="u-btn u-btn--icon"
        :class="{ [jsClass]: jsClass, 'u-btn--small': isSmall }"
        :data-color="colour"
        :aria-label="accessibleLabel"
    >
        <span>{{ label }}</span>
        <svg>
            <use :xlink:href="'images/svgicons.svg#' + icon"></use>
        </svg>
    </button>
</template>

<script>
export default {
    name: 'Button',
    props: {
        jsClass: {
            type: String,
            default: ''
        },
        colour: {
            type: String,
            default: ''
        },
        label: {
            type: String,
            default: 'Button Text'
        },
        accessibleLabel: {
            type: String
        },
        isSmall: {
            type: Boolean,
            default: false
        },
        icon: {
            type: String,
            default: 'download'
        },
        isLoading: {
            type: Boolean,
            default: false
        }
    }
}
</script>
