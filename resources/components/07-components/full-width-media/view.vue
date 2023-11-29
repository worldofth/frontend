<template>
    <section class="c-full-width-media" :class="{ 'c-full-width-media--cover': isCover }">
        <div class="l-wrapper">
            <div class="c-full-width-media__container" :data-width="isCover ? 'cover' : ''">
                <Media v-if="!isVideo" :image="image" :alt="imageAlt" />
                <Video v-if="isVideo" :youtubeID="youtubeId" :image="image" :alt="imageAlt" />
            </div>
        </div>
    </section>
</template>

<script>
import { Media, Video } from '../../06-utilities/vue-index'

export default {
    name: 'full-width-media',
    components: {
        Media,
        Video
    },
    props: {
        image: {
            type: String,
            default: 'https://picsum.photos/seed/fullwidthmedia/1440/580'
        },
        imageAlt: {
            type: String,
            default: 'tmp-large-image'
        },
        isVideo: {
            type: Boolean,
            default: false
        },
        youtubeId: {
            type: String,
            default: '9jHwwJgSTR4'
        },
        isCover: {
            type: Boolean,
            default: true
        }
    }
}
</script>
