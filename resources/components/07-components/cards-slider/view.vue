<template>
    <section class="c-card-slider" :data-mobile-scroll="mobileSideScroll">
        <div class="l-wrapper">
            <div class="c-card-list__content" v-if="content && !veiwAllBtn" v-html="content"></div>
            <div class="c-card-list__content c-card-list__content--btn" v-if="veiwAllBtn">
                <div v-html="content"></div>
                <a href="#" class="u-btn-link">{{ viewAllLabel }}</a>
            </div>
            <div
                class="c-slider js-slider"
                aria-labelledby="sliderHeader"
                data-dots="true"
                data-arrows="true"
                data-autoplay="true"
                :data-mobile-disable="mobileSideScroll"
                :data-slides-to-show="slidesToShow"
            >
                <h2 id="sliderHeader" class="u-visually-hidden">Accessible Slider title</h2>
                <div class="c-slider__viewport">
                    <ul class="c-slider__track" data-unstyled>
                        <li class="c-slider__slide" v-for="(item, index) in items" :key="index">
                            <component :is="cardType" v-bind="item" />
                        </li>
                    </ul>
                    <div class="c-slider__controls">
                        <button class="c-slider__arrow" data-arrow="prev" hidden>
                            <span class="u-visually-hidden">previous slide</span>
                            <svg aria-hidden="true" focusable="false">
                                <use xlink:href="images/svgicons.svg#arrow-left"></use>
                            </svg>
                        </button>
                        <div class="c-slider__dots" hidden></div>
                        <button class="c-slider__arrow" data-arrow="next" hidden>
                            <span class="u-visually-hidden">next slide</span>
                            <svg aria-hidden="true" focusable="false">
                                <use xlink:href="images/svgicons.svg#arrow-right"></use>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div class="c-card-list__content c-card-list__content--btn" v-if="veiwAllBtn">
                <a href="#">{{ viewAllLabel }}</a>
            </div>
        </div>
    </section>
</template>

<script>
import CardMedia from '../card-media/view.vue'
import CardArticle from '../card-article/view.vue'
import { SliderInit } from '../slider'
import 'wicg-inert'

let triggered = false

export default {
    name: 'card-slider',
    components: {
        CardMedia,
        CardArticle
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                SliderInit()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    },
    props: {
        slidesToShow: {
            type: String,
            default: '1'
        },
        cardType: {
            type: String,
            default: 'CardMedia'
        },
        items: {
            type: Array,
            default() {
                return [{}, {}, {}]
            }
        },
        content: {
            type: String,
            default: `<h2>Heading 2</h2>`
        },
        mobileSideScroll: {
            type: Boolean,
            default: true
        },
        veiwAllBtn: {
            type: Boolean,
            default: true
        },
        viewAllLabel: {
            type: String,
            default: 'View all clients'
        }
    }
}
</script>
