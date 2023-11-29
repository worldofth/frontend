<template>
    <article class="c-card u-shadow js-hover">
        <a :href="url" class="c-card__image js-hover-btn">
            <Media :image="image" :alt="title" :size="'4/3'" />
        </a>
        <div class="c-card__body">
            <h4>
                <a class="js-hover-btn" :href="url">{{ title }}</a>
            </h4>
            <p>{{ summary }}</p>
            <Anchor
                :url="url"
                :isSmall="true"
                :label="'Button label'"
                :jsClass="'js-hover-btn'"
                :isReverse="true"
            />
        </div>
    </article>
</template>

<script>
import { ProgressiveHover } from '../../02-tools'
import { Media, Anchor } from '../../06-utilities/vue-index'

let triggered = false

export default {
    name: 'card-article',
    components: {
        Media,
        Anchor
    },
    props: {
        url: {
            type: String,
            default: '#article'
        },
        image: {
            type: String,
            default: 'https://picsum.photos/seed/article/552/311'
        },
        title: {
            type: String,
            default: 'Article 1'
        },
        summary: {
            type: String,
            default:
                'Per adipiscing nec felis ut enim a vel a suspendisse id parturient ante a parturient ac at vestibulum.'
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
