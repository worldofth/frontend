<template>
    <aside class="c-cookie-bar js-cookie">
        <div class="l-wrapper">
            <div class="c-cookie-bar__container l-two-thirds">
                <div class="c-cookie-bar__content u-limit-content--large">
                    <h3>Cookie policy</h3>
                    <p>
                        We use <a href="#">cookies</a> to give you the best online experience.
                        Please let us know if you agree to all of these cookies.
                    </p>
                </div>
                <div class="c-cookie-bar__btn-list">
                    <button class="u-btn-link js-cookie-settings-open">Manage setting</button>
                    <button class="u-btn c-cookie-bar__btn js-cookie-accept" data-color="secondary">
                        Accept Cookies
                    </button>
                </div>
            </div>
        </div>

        <div class="c-cookie-settings js-cookie-settings">
            <form action="#" method="post" class="c-cookie-settings__list l-wrapper">
                <button
                    class="c-cookie-settings__close js-cookie-settings-close u-hamburger"
                    data-active
                    aria-label="close"
                >
                    <div><span></span></div>
                </button>

                <div class="c-cookie-settings__content l-three-quarters">
                    <div>
                        <h3>Cookie Policy</h3>
                        <p>
                            some intro content, Magnis tincidunt iaculis hac commodo id et penatibus
                            hac adipiscing lectus vestibulum vestibulum donec pretium fusce
                            condimentum sociosqu ultricies facilisi ut parturient a volutpat dolor.
                        </p>
                    </div>
                </div>

                <div class="c-cookie-settings__item-container">
                    <div class="c-cookie-settings__item">
                        <label class="c-cookie-settings__switch">
                            <input
                                checked
                                disabled
                                id="measurement"
                                name="measurement"
                                type="checkbox"
                            />
                            <span></span>
                        </label>
                        <div class="c-cookie-settings__description">
                            <label class="c-cookie-settings__title">Essential</label>
                            <p>
                                These cookies are needed for the basic functionality of the site to
                                function properly
                            </p>
                        </div>
                    </div>

                    <div class="c-cookie-settings__item">
                        <label class="c-cookie-settings__switch">
                            <input checked id="Marketing" name="Marketing" type="checkbox" />
                            <span></span>
                        </label>
                        <div class="c-cookie-settings__description">
                            <label for="Marketing" class="c-cookie-settings__title"
                                >Marketing</label
                            >
                            <p>youtube</p>
                        </div>
                    </div>
                </div>

                <div class="c-cookie-settings__footer">
                    <button class="u-btn-link c-cookie-bar__btn js-cookie-decline">
                        Decline Cookies
                    </button>
                    <button class="u-btn c-cookie-bar__btn js-cookie-accept" data-color="secondary">
                        Accept Cookies
                    </button>
                </div>
            </form>
        </div>
    </aside>
</template>

<script>
import { CookieBar } from './cookie-bar'
import { setCookie } from '../../02-tools'

let triggered = false

export default {
    name: 'cookie-banner',
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                setCookie('cookie-settings', null, { exdays: -1 })
                CookieBar()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
