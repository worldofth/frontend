<template>
    <figure
        class="u-media"
        :class="{ 'u-media--square': isSquare }"
        :data-size="size"
        :data-type="type"
    >
        <div class="u-media__wrap">
            <img :src="image" :alt="alt" />
        </div>
    </figure>
</template>

<script>
export default {
    name: 'media',
    props: {
        size: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: ''
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/169/1920/1080'
        },
        alt: {
            type: String,
            default: 'tmp-header'
        },
        isSquare: {
            type: Boolean,
            default: false
        }
    }
}
</script>
