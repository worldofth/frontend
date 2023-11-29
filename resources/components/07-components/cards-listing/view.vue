<template>
    <section class="c-card-list" :data-mobile-scroll="mobileSideScroll">
        <div class="l-wrapper">
            <div class="c-card-list__content" v-if="content && !veiwAllBtn" v-html="content"></div>
            <div class="c-card-list__content c-card-list__content--btn" v-if="veiwAllBtn">
                <div v-html="content"></div>
                <a href="#" class="u-btn-link">{{ viewAllLabel }}</a>
            </div>
            <ul class="c-card-list__list" :class="layout" :data-width="width" data-unstyled>
                <li v-for="(item, index) in items" :key="index">
                    <component :is="cardType" v-bind="item" />
                </li>
            </ul>
            <div class="c-card-list__content c-card-list__content--btn" v-if="veiwAllBtn">
                <a href="#" class="u-btn-link">{{ viewAllLabel }}</a>
            </div>
            <div class="c-card-list__show-more" :data-width="width" v-if="showMoreBtn">
                <ButtonToggle />
            </div>
        </div>
    </section>
</template>

<script>
import { ButtonToggle } from '../../06-utilities/vue-index'
import CardArticle from '../card-article/view.vue'
import CardBasic from '../card-basic/view.vue'

export default {
    name: 'card-listing',
    components: {
        CardArticle,
        CardBasic,
        ButtonToggle
    },
    props: {
        cardType: {
            type: String,
            default: 'CardBasic'
        },
        items: {
            type: Array,
            default() {
                return [{}, {}, {}, {}]
            }
        },
        content: {
            type: String,
            default: `<h2>Heading 2</h2>`
        },
        layout: {
            type: String,
            default: 'l-quarters'
        },
        width: {
            type: String,
            default: 'content'
        },
        mobileSideScroll: {
            type: Boolean,
            default: true
        },
        veiwAllBtn: {
            type: Boolean,
            default: false
        },
        viewAllLabel: {
            type: String,
            default: 'View all news'
        },
        showMoreBtn: {
            type: Boolean,
            default: false
        }
    }
}
</script>
