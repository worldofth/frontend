<template>
    <section class="c-signpost-button-listing">
        <div class="l-wrapper">
            <div
                class="c-signpost-button-listing__container"
                :class="layout"
                data-width="full-bleed"
            >
                <SignpostButton v-for="(item, index) in items" :key="index" v-bind="item" />
            </div>
        </div>
    </section>
</template>

<script>
import SignpostButton from './signpost-button.vue'

export default {
    name: 'signpost-button-list',
    components: {
        SignpostButton
    },
    props: {
        items: {
            type: Array,
            default() {
                return [{}, {}]
            }
        },
        layout: {
            type: String,
            default: 'l-halves'
        }
    }
}
</script>
