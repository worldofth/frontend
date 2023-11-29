<template>
    <header class="c-header js-header">
        <div class="c-header__top-container l-wrapper">
            <div class="c-header__top">
                <a href="/" class="c-header__logo">
                    <span class="u-visually-hidden">Base, go to homepage</span>
                    <svg>
                        <use xlink:href="images/svgicons.svg#logo"></use>
                    </svg>
                </a>
                <button class="c-nav__btn u-hamburger js-nav-btn">
                    <div><span></span></div>
                </button>
            </div>
        </div>
        <nav class="c-nav js-nav">
            <div class="l-wrapper">
                <ul class="c-nav__list" data-unstyled>
                    <li>
                        <a href="#">
                            <span>Home</span>
                            <svg>
                                <use xlink:href="images/svgicons.svg#arrow-right"></use>
                            </svg>
                        </a>
                    </li>
                    <li class="c-nav__subnav js-sub-nav" data-active>
                        <button class="js-sub-nav-btn">
                            <span>Services</span>
                            <svg>
                                <use xlink:href="images/svgicons.svg#chevron-down"></use>
                            </svg>
                        </button>
                        <ul class="js-sub-nav-list" data-unstyled>
                            <li>
                                <a href="#" data-active>
                                    <span>List item 1</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>List item 2</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>List item 3</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>List item 4</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>List item 5</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>List item 6</span>
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <a href="#">
                            <span>About</span>
                            <svg>
                                <use xlink:href="images/svgicons.svg#arrow-right"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span>News</span>
                            <svg>
                                <use xlink:href="images/svgicons.svg#arrow-right"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span>Insights</span>
                            <svg>
                                <use xlink:href="images/svgicons.svg#arrow-right"></use>
                            </svg>
                        </a>
                    </li>
                    <li class="c-nav__action">
                        <a href="#" class="u-btn u-btn--small" data-color="white">Get in touch</a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>
</template>

<script>
import { Header } from './index'

let triggered = false

export default {
    name: 'Head',
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                Header()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
