<template>
    <a :href="url" class="c-signpost-button u-shadow">
        <div class="c-signpost-button__image">
            <Media :image="image" :size="'4/3'" :alt="title" />
        </div>
        <div class="c-signpost-button__content">
            <p class="c-signpost-button__title">{{ title }}</p>
            <div class="u-btn" data-color="white">{{ label }}</div>
        </div>
    </a>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'signpost-btn',
    components: {
        Media
    },
    props: {
        image: {
            type: String,
            default: 'https://picsum.photos/seed/signpost/665/500'
        },
        title: {
            type: String,
            default: 'Heading'
        },
        url: {
            type: String,
            default: '#'
        },
        label: {
            type: String,
            default: 'Button label'
        }
    }
}
</script>
