<template>
    <li class="c-media-row__item">
        <p class="c-media-row__stat h-text--primary-50" v-if="stat">
            <small v-if="statPrefix">{{ statPrefix }}</small
            >{{ stat }}<small v-if="statSuffix">{{ statSuffix }}</small>
        </p>
        <div class="c-media-row__icon" v-if="icon">
            <svg>
                <use :xlink:href="'images/svgicons.svg#' + icon"></use>
            </svg>
        </div>
        <media class="c-media-row__image" v-if="image" :size="'4/3'" :image="image" :alt="title" />
        <Video v-if="videoID" :image="videoImage" :alt="title" :youtubeID="videoID" />
        <h4 v-if="hasTitle">{{ title }}</h4>
        <p v-if="content">{{ content }}</p>
    </li>
</template>

<script>
import { Media, Video } from '../../06-utilities/vue-index'

export default {
    name: 'media-item',
    components: {
        Media,
        Video
    },
    props: {
        stat: {
            type: String
        },
        statPrefix: {
            type: String
        },
        statSuffix: {
            type: String
        },
        icon: {
            type: String
        },
        image: {
            type: String
        },
        videoID: {
            type: String
        },
        videoImage: {
            type: String
        },
        hasTitle: {
            type: Boolean,
            default: false
        },
        title: {
            type: String,
            default: 'title'
        },
        content: {
            type: String
        }
    }
}
</script>
