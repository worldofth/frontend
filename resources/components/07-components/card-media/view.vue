<template>
    <div class="c-card-media" :class="{ 'c-card-media--icon': isIcon }">
        <Media :image="image" :alt="title" :type="contain" :size="'4/3'" v-if="!isIcon" />
        <svg v-if="isIcon">
            <use :xlink:href="'images/svgicons.svg#' + image"></use>
        </svg>
    </div>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'card-media',
    components: {
        Media
    },
    props: {
        image: {
            type: String,
            default: 'https://picsum.photos/seed/article/552/311'
        },
        title: {
            type: String,
            default: 'title'
        },
        isIcon: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        contain: function () {
            return this.isIcon ? 'contain' : ''
        }
    }
}
</script>
