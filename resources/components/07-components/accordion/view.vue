<template>
    <section class="c-accordion-list">
        <div class="l-wrapper">
            <div class="c-accordion-list__intro" data-width="10column">
                <h2>FAQ's</h2>
                <a href="#" class="u-btn-link">View all FAQs</a>
            </div>

            <div
                class="c-accordion__list js-accordion-list"
                :data-independant-items="independantItems"
                data-width="10column"
            >
                <section
                    class="c-accordion js-accordion"
                    v-for="(accordion, index) in items"
                    :key="index"
                >
                    <button class="c-accordion__title js-accordion-btn" aria-expanded="false">
                        <div class="c-accordion__title-wrap">
                            <span>{{ accordion.title }}</span>
                            <div class="c-accordion__icon" aria-hidden="true" focusable="false">
                                <svg data-icon="in-active">
                                    <use xlink:href="images/svgicons.svg#plus"></use>
                                </svg>
                                <svg data-icon="active">
                                    <use xlink:href="images/svgicons.svg#minus"></use>
                                </svg>
                            </div>
                        </div>
                    </button>
                    <div class="c-accordion__container js-accordion-container">
                        <div class="c-accordion__content">
                            <p>content</p>
                        </div>
                    </div>
                </section>
            </div>
            <div class="c-accordion-list__mobile-btn" data-width="10column">
                <a href="#" class="u-btn-link">View all FAQs</a>
            </div>
        </div>
    </section>
</template>

<script>
import { AccordionsInit } from './index'

let triggered = false

export default {
    name: 'accordion',
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                AccordionsInit()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    },
    props: {
        title: {
            type: String,
            required: false
        },
        content: {
            type: String,
            required: false
        },
        items: {
            type: Array
        },
        independantItems: {
            type: Boolean
        }
    }
}
</script>
