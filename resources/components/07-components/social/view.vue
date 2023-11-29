<template>
    <ul class="c-social" data-unstyled>
        <li v-for="(item, index) in items" :key="index">
            <a :href="item.url">
                <span class="u-visually-hidden">{{ item.title }}</span>
                <svg>
                    <use :xlink:href="'images/svgicons.svg#' + item.icon"></use>
                </svg>
            </a>
        </li>
    </ul>
</template>

<script>
export default {
    name: 'social',
    props: {
        items: {
            type: Array,
            default() {
                return [
                    {
                        url: '#facebook',
                        icon: 'facebook',
                        title: 'facebook'
                    },
                    {
                        url: '#linkedin',
                        icon: 'linkedin',
                        title: 'linkedin'
                    },
                    {
                        url: '#pintrest',
                        icon: 'pintrest',
                        title: 'pintrest'
                    },
                    {
                        url: '#twitter',
                        icon: 'twitter',
                        title: 'twitter'
                    },
                    {
                        url: '#instagram',
                        icon: 'instagram',
                        title: 'instagram'
                    }
                ]
            }
        }
    }
}
</script>
