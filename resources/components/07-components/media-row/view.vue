<template>
    <section class="c-media-row" :data-mobile-scroll="mobileSideScroll">
        <div class="l-wrapper">
            <ul class="c-media-row__container l-thirds" :data-width="width" data-unstyled>
                <media-item v-for="(item, index) in items" :key="index" v-bind="item" />
            </ul>
        </div>
    </section>
</template>

<script>
import MediaItem from './media-item.vue'

export default {
    name: 'media-row',
    components: {
        MediaItem
    },
    props: {
        mobileSideScroll: {
            type: Boolean,
            default: true
        },
        width: {
            type: String,
            default: 'content'
        },
        items: {
            type: Array,
            default() {
                return [
                    {
                        hasTitle: true,
                        title: 'Item 1',
                        content:
                            'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
                    },
                    {
                        hasTitle: true,
                        title: 'Item 2',
                        content:
                            'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
                    },
                    {
                        hasTitle: true,
                        title: 'Item 3',
                        content:
                            'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
                    }
                ]
            }
        }
    }
}
</script>
