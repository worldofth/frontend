<template>
    <figure class="u-media">
        <div class="u-media__wrap">
            <div class="u-video js-video">
                <div class="u-video__player">
                    <div :data-youtube-id="youtubeID"></div>
                </div>
                <button class="u-video__overlay js-video-btn">
                    <div class="u-video__image">
                        <Media :image="image" :alt="alt" />
                    </div>
                    <div class="u-video__icon">
                        <div class="u-video__btn" aria-label="Play Video">
                            <svg aria-hidden="true" focusable="false">
                                <use xlink:href="images/svgicons.svg#play"></use>
                            </svg>
                        </div>
                    </div>
                </button>
            </div>
        </div>
    </figure>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'
import { SetupVideos } from './index'

export default {
    name: 'video-utility',
    components: {
        Media
    },
    mounted() {
        SetupVideos()
    },
    props: {
        youtubeID: {
            type: String,
            default: '9jHwwJgSTR4'
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/video/1920/1080'
        },
        alt: {
            type: String,
            default: 'tmp-large-image'
        }
    }
}
</script>
