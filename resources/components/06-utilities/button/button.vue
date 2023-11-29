<template>
    <button
        class="u-btn"
        :class="{ [jsClass]: jsClass, 'u-btn--small': isSmall, 'u-btn--reverse': isReverse }"
        :data-color="colour"
    >
        {{ label }}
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
        isSmall: {
            type: Boolean,
            default: false
        },
        isReverse: {
            type: Boolean,
            default: false
        }
    }
}
</script>
