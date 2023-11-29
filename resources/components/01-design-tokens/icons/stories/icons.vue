<template>
    <div class="sg-icons">
        <div class="sg-icons__item" v-for="(icon, index) in compIcons" :key="index">
            <svg :style="{ fill: icon.fill, color: icon.color }">
                <use :xlink:href="'images/svgicons.svg#' + icon.name"></use>
            </svg>
            <span>{{ icon.name }}</span>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Icons',
    data() {
        return {
            iconsList: [
                'arrow-left',
                'arrow-right',
                'calendar',
                'camera',
                'check',
                'chevron-down',
                'clock',
                'close',
                'download',
                'facebook',
                'icon',
                'instagram',
                'linkedin',
                'location',
                'logo',
                'minus',
                'pintrest',
                'play',
                'plus',
                'search',
                'twitter',
                'user'
            ]
        }
    },
    computed: {
        compIcons: function () {
            return this.iconsList.map((el) => {
                if (typeof el === 'string') {
                    return {
                        name: el
                    }
                }
                return el
            })
        }
    }
}
</script>

<style lang="scss">
.sg-icons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(0, 150px));
    justify-content: center;
    gap: 30px;

    &__item {
        border: 1px solid #ccc;

        svg {
            height: 150px;
            width: 100%;
        }

        span {
            display: block;
            padding: 0 5px;
            border-top: 1px solid #ccc;
        }
    }
}
</style>
