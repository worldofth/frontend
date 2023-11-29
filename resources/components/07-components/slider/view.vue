<template>
    <section>
        <div class="l-wrapper">
            <div>
                <h2>first slider</h2>
            </div>

            <div
                class="c-slider js-slider"
                aria-labelledby="sliderHeader"
                data-dots="true"
                data-arrows="true"
                data-autoplay="false"
                data-slides-to-show="2"
                data-slides-to-scroll="1"
            >
                <a href="#endSlider" id="startSlider" class="c-slider__skip-btn"
                    >Start of slider, skip slider</a
                >
                <h2 id="sliderHeader" class="u-visually-hidden">Accessible Slider title</h2>
                <div class="c-slider__viewport">
                    <ul class="c-slider__track" data-unstyled>
                        <li
                            class="c-slider__slide h-background--primary-50"
                            v-for="index in 10"
                            :key="index"
                        >
                            <div>Slide {{ index }}</div>
                            <img
                                src="https://picsum.photos/seed/slide1/552/311"
                                alt=""
                                style="max-width: 100%"
                            />
                        </li>
                    </ul>

                    <div class="c-slider__controls" style="position: absolute">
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
                <a href="#startSlider" id="endSlider" class="c-slider__skip-btn"
                    >End of slider, skip slider</a
                >
            </div>
        </div>
    </section>
</template>

<script>
import { SliderInit } from './index'
import 'wicg-inert'

let triggered = false

export default {
    name: 'slider',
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
