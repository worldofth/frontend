<template>
    <section class="c-content-image-5050">
        <div class="l-wrapper">
            <div class="c-content-image-5050__container" :class="layoutClass">
                <template v-if="isImageLeft">
                    <div><Media :image="image" :alt="imageAlt" :size="'4/3'" /></div>
                    <div class="c-content-image-5050__content" v-html="content"></div>
                </template>

                <template v-else>
                    <div class="c-content-image-5050__content" v-html="content"></div>
                    <div><Media :image="image" :alt="imageAlt" :size="'4/3'" /></div>
                </template>
            </div>
        </div>
    </section>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'content-image-5050',
    components: {
        Media
    },
    props: {
        content: {
            type: String,
            default: `
                <h3>Header 2</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing aenean euismod bibendu laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale pulvinar sic tempcis</p>
                <a href="#" class="u-btn" data-color="secondary">Button label</a>
                `
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/content5050/665/500'
        },
        imageAlt: {
            type: String,
            default: 'arrow-man'
        },
        isImageLeft: {
            type: Boolean,
            default: false
        },
        isFullBleed: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        layoutClass: function () {
            if (!this.isFullBleed) {
                return 'l-halves'
            }

            if (this.isImageLeft) {
                return 'l-halves-left-bleed'
            }

            return 'l-halves-right-bleed'
        }
    }
}
</script>
