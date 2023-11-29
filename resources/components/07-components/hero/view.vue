<template>
    <section class="c-hero" :class="{ 'c-hero--home': isHomeHero }">
        <div class="c-hero__container l-wrapper">
            <div class="c-hero__background h-background--primary-50">
                <img :src="image" :alt="imageAlt" />
            </div>
            <div class="c-hero__content h-text--neutral-100">
                <h1>{{ title }}</h1>
                <Button
                    v-if="buttonLabel"
                    :colour="'white'"
                    :url="buttonUrl"
                    :label="buttonLabel"
                />
            </div>
        </div>
    </section>
</template>

<script>
import { Button } from '../../06-utilities/vue-index'

export default {
    name: 'hero',
    components: {
        Button
    },
    props: {
        title: {
            type: String,
            default: 'We are DX'
        },
        buttonLabel: {
            type: String,
            default: 'Discover DX'
        },
        buttonUrl: {
            type: String,
            default: '#'
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/hero/1660/712'
        },
        imageAlt: {
            type: String,
            default: 'tmp-header'
        },
        isHomeHero: {
            type: Boolean,
            default: false
        }
    }
}
</script>
