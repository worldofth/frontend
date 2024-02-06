<template>
    <article class="c-card c-card-article u-shadow js-hover">
        <div class="c-card-article__container">
            <a :href="url" class="c-card__image js-hover-btn">
                <Media :image="image" :alt="title" :size="'4/3'" />
            </a>
            <div class="c-card__body">
                <div class="c-card-article__author">
                    <Media :image="author" :alt="title" :size="'1/1'" />
                </div>
                <h3>
                    <a class="js-hover-btn" :href="url">{{ title }}</a>
                </h3>
                <div class="c-card-article__meta">
                    <div class="c-card-article__meta-item" v-if="date">
                        <svg>
                            <use xlink:href="images/svgicons.svg#calendar"></use>
                        </svg>
                        <span>{{ date }}</span>
                    </div>
                    <div class="c-card-article__meta-item" v-if="readTime">
                        <svg>
                            <use xlink:href="images/svgicons.svg#clock"></use>
                        </svg>
                        <span>{{ readTime }}</span>
                    </div>
                </div>
                <Anchor
                    :url="url"
                    :isSmall="true"
                    :label="'View insight'"
                    :jsClass="'js-hover-btn'"
                    :isReverse="true"
                />
            </div>
        </div>
    </article>
</template>

<script>
import { ProgressiveHover } from '../../02-tools'
import { Media, Anchor } from '../../06-utilities/vue-index'

let triggered = false

export default {
    name: 'card-article',
    components: {
        Media,
        Anchor
    },
    props: {
        url: {
            type: String,
            default: '#article'
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/article/552/311'
        },
        date: {
            type: String,
            default: '23rd jun 2021'
        },
        title: {
            type: String,
            default: 'An extremely interesting insight heading to go here'
        },
        author: {
            type: String,
            default: 'https://picsum.photos/seed/author/58/58'
        },
        readTime: {
            type: String,
            default: '5 min read'
        }
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                ProgressiveHover()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
