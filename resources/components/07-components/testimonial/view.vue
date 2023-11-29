<template>
    <section class="c-testimonial-slider h-background--primary-50 h-text--neutral-100">
        <div class="c-testimonial-slider__top-bar h-background--neutral-75"></div>
        <div class="l-wrapper">
            <div
                class="c-slider js-slider"
                aria-labelledby="sliderHeader"
                data-dots="true"
                data-arrows="true"
                data-slides-to-show="1"
            >
                <h2 id="sliderHeader" class="u-visually-hidden">Accessible Slider title</h2>
                <div class="c-slider__viewport">
                    <ul class="c-slider__track" data-unstyled>
                        <li class="c-slider__slide" v-for="(item, index) in items" :key="index">
                            <blockquote class="c-testimonial">
                                <div class="c-testimonial__container">
                                    <div class="c-testimonial__avatar">
                                        <Media
                                            :size="'1/1'"
                                            :alt="item.citeName"
                                            :image="item.avatar"
                                        />
                                    </div>
                                    <p class="c-testimonial__message">{{ item.message }}</p>
                                    <cite
                                        class="c-testimonial__cite"
                                        v-if="item.citeName || item.citeRole"
                                    >
                                        <p class="c-testimonial__name" v-if="item.citeName">
                                            {{ item.citeName }}
                                        </p>
                                        <p class="c-testimonail__role" v-if="item.citeRole">
                                            {{ item.citeRole }}
                                        </p>
                                    </cite>
                                </div>
                            </blockquote>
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
        </div>
    </section>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'
import { SliderInit } from '../slider'

let triggered = false

export default {
    name: 'testimonial',
    components: {
        Media
    },
    props: {
        items: {
            type: Array,
            default() {
                return [
                    {
                        message:
                            'Lorem ipsum dolor sit am onsectetur adipiscing eliquam justo neque, dignissim varius ultrices no lementum eu ipsu orbi mollis vel risus quis posuee maximus urna purus ut tincidunt dui varius',
                        citeName: 'Employee name',
                        citeRole: 'Job title',
                        avatar: 'https://picsum.photos/seed/article/116/116'
                    },
                    {
                        message:
                            'Lorem ipsum dolor sit am onsectetur adipiscing eliquam justo neque, dignissim varius ultrices no lementum eu ipsu orbi mollis vel risus quis posuee maximus urna purus ut tincidunt dui varius',
                        citeName: 'Employee name',
                        citeRole: 'Job title',
                        avatar: 'https://picsum.photos/seed/article/116/116'
                    },
                    {
                        message:
                            'Lorem ipsum dolor sit am onsectetur adipiscing eliquam justo neque, dignissim varius ultrices no lementum eu ipsu orbi mollis vel risus quis posuee maximus urna purus ut tincidunt dui varius',
                        citeName: 'Employee name',
                        citeRole: 'Job title',
                        avatar: 'https://picsum.photos/seed/article/116/116'
                    }
                ]
            }
        }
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
    }
}
</script>
