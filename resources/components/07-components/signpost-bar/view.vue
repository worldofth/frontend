<template>
    <section class="c-signpost-bar js-hover" :class="{ 'c-signpost-bar--primary': isPrimary }">
        <div class="l-wrapper">
            <div class="c-signpost-bar__container" data-width="full-bleed">
                <h1>{{ heading }}</h1>
                <a :href="url" class="u-btn js-hover-btn">{{ buttonLabel }}</a>
            </div>
        </div>
    </section>
</template>

<script>
import { ProgressiveHover } from '../../02-tools'

let triggered = false

export default {
    name: 'signpost-bar',
    props: {
        heading: {
            type: String,
            default: "Let's create something together"
        },
        url: {
            type: String,
            default: '#'
        },
        buttonLabel: {
            type: String,
            default: 'Button label'
        },
        isPrimary: {
            type: Boolean,
            default: false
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
