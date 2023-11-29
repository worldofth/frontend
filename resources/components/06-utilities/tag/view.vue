<template>
    <a :href="url" class="u-tag" :data-color="color">{{ label }}</a>
</template>

<script>
export default {
    name: 'tag',
    props: {
        url: {
            type: String,
            default: '#'
        },
        label: {
            type: String,
            default: 'Category'
        },
        color: {
            type: String,
            default: ''
        }
    }
}
</script>
