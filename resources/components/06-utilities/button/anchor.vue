<template>
    <a
        :href="url"
        class="u-btn"
        :class="{ [jsClass]: jsClass, 'u-btn--small': isSmall, 'u-btn--reverse': isReverse }"
        :data-color="colour"
        :target="target"
    >
        {{ label }}
    </a>
</template>

<script>
export default {
    name: 'Button',
    props: {
        url: {
            type: String,
            default: '#'
        },
        target: {
            type: String,
            default: ''
        },
        colour: {
            type: String,
            default: ''
        },
        jsClass: {
            type: String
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
