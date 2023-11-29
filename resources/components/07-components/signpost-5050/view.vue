<template>
    <section class="c-signpost-5050">
        <div class="l-wrapper">
            <div
                class="c-signpost-5050__container l-halves h-background--secondary-50"
                data-width="full-bleed"
            >
                <template v-if="isImageLeft">
                    <div class="c-signpost-5050__image">
                        <Media :image="image" :alt="'title'" :size="'4/3'" />
                    </div>
                    <div class="c-signpost-5050__content" v-html="content"></div>
                </template>
                <template v-if="!isImageLeft">
                    <div class="c-signpost-5050__content" v-html="content"></div>
                    <div class="c-signpost-5050__image">
                        <Media :image="image" :alt="'title'" :size="'4/3'" />
                    </div>
                </template>
            </div>
        </div>
    </section>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'signpost-5050',
    components: {
        Media
    },
    props: {
        isImageLeft: {
            type: Boolean,
            default: true
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/signpost5050/680/500'
        },
        content: {
            type: String,
            default: `<h2>Heading</h2>
                    <p>
                        Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque dignissim
                        varius ultrices non elementum eu ipsumdignissim varius
                    </p>
                    <p><a href="#" class="u-btn">Button label</a></p>`
        }
    }
}
</script>
