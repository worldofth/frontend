<template>
    <section class="c-map">
        <div class="c-map__map">
            <div class="js-map" data-lat="51.235124" data-lng="-1.118506" data-zoom="17"></div>
        </div>
        <div class="c-map__content h-background--primary-0 h-text--neutral-100 h-text--center">
            <div class="c-map__icon">
                <svg>
                    <use xlink:href="images/svgicons.svg#location"></use>
                </svg>
            </div>
            <p class="c-map__name">Base home</p>
            <p>
                The Old Farmhouse, <br />
                Hatchwarren Ln, <br />
                Hatch Warren, <br />
                Basingstoke,<br />
                RG22 4RA
            </p>
            <p><a href="#" class="u-btn" data-color="secondary">Get directions</a></p>
        </div>
    </section>
</template>

<script>
import { gmap } from './index'

let triggered = false

export default {
    name: 'gmap',
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                gmap()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
