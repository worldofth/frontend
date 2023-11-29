<template>
    <section class="c-article-hero">
        <div class="l-wrapper">
            <div class="c-article-hero__image" data-width="10column">
                <Media :image="image" :size="'social'" :alt="title" />
            </div>
            <div class="c-article-hero__content" data-width="8column">
                <div class="c-article-hero__author">
                    <Media :image="author" :size="'1/1'" :alt="'author'" />
                </div>
                <h1 class="h-text--primary-50">{{ title }}</h1>
                <div class="c-article-hero__details">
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
                    <div class="c-article-hero__tags">
                        <Tag :label="'Author'" />
                        <Tag :label="'Category'" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { Media, Tag } from '../../06-utilities/vue-index'

export default {
    name: 'article-hero',
    components: {
        Media,
        Tag
    },
    props: {
        image: {
            type: String,
            default: 'https://picsum.photos/seed/article/920/482'
        },
        author: {
            type: String,
            default: 'https://picsum.photos/seed/author/116/116'
        },
        title: {
            type: String,
            default: 'An extremely interesting insight heading to go here'
        },
        date: {
            type: String,
            default: '23rd jun 2021'
        },
        readTime: {
            type: String,
            default: '5 min read'
        }
    }
}
</script>
