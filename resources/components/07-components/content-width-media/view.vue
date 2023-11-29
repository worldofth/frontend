<template>
    <section class="c-content-width-media">
        <div class="l-wrapper">
            <div class="c-content-width-media__container">
                <Media v-if="!isVideo" :image="image" :alt="imageAlt" />
                <Video v-if="isVideo" :youtubeID="youtubeId" :image="image" :alt="imageAlt" />
            </div>
        </div>
    </section>
</template>

<script>
import { Media, Video } from '../../06-utilities/vue-index'

export default {
    name: 'content-width-media',
    components: {
        Media,
        Video
    },
    props: {
        image: {
            type: String,
            default: 'https://picsum.photos/seed/contentwidthmedia/1440/580'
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
        }
    }
}
</script>
