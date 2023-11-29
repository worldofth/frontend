<template>
    <footer class="c-footer">
        <div class="c-footer__top h-background--primary-50 h-text--neutral-100 l-wrapper">
            <div class="c-footer__container l-thirds">
                <div class="c-footer__details">
                    <a href="#home" class="c-footer__logo">
                        <span class="u-visually-hidden">Base, go to homepage</span>
                        <svg>
                            <use xlink:href="images/svgicons.svg#logo"></use>
                        </svg>
                    </a>
                    <p>
                        Base 2021&copy;<br />Donec ante augue, interdum vel porta sit amet, iaculis
                        a elit. Interdum lesuada fames ac ante ipsum primis in faucibus.
                    </p>
                    <Social />
                </div>
                <div class="c-footer__links">
                    <h3 class="c-footer__title">Explore</h3>
                    <ul data-unstyled class="c-footer__links-list" data-mobile>
                        <li v-for="(link, index) in links" :key="index">
                            <a :href="'#' + link.replace(' ', '-').toLowerCase()">
                                <span>{{ link }}</span>
                                <svg>
                                    <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                </svg>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="c-footer__cta">
                    <div class="c-footer-cta">
                        <h3>Get in touch</h3>
                        <p>
                            Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque
                            dignissim varius ultrices non elementum eu
                        </p>
                        <p><a href="#" class="u-btn" data-color="secondary">Contact us</a></p>
                    </div>
                </div>
            </div>
        </div>

        <nav class="c-footer__bar h-background--primary-50 h-text--neutral-100 l-wrapper">
            <ul data-unstyled class="c-footer__bar-links">
                <li v-for="(link, index) in barLinks" :key="index">
                    <a :href="'#' + link.replace(' ', '-').toLowerCase()">{{ link }}</a>
                </li>
                <li class="c-footer__escape">Website by <a href="#">The Escape Agency</a></li>
            </ul>
        </nav>
    </footer>
</template>

<script>
import Social from '../social/view.vue'

export default {
    name: 'footer-component',
    components: {
        Social
    },
    props: {
        links: {
            type: Array,
            default: function () {
                return ['Link', 'Link', 'Link', 'Link', 'Link', 'Link']
            }
        },
        barLinks: {
            type: Array,
            default: function () {
                return [
                    'Terms & Conditions',
                    'Privacy policy',
                    'Cookie policy',
                    'Modern slavery',
                    'Corporate social responsibility'
                ]
            }
        }
    }
}
</script>
