<template>
    <section class="c-thank-you h-background--primary-50">
        <div class="c-thank-you__image">
            <Media image="https://picsum.photos/seed/thankyou/1440/728" alt="thank-you" />
        </div>
        <div class="l-wrapper">
            <div class="c-thank-you__container">
                <h1>Thank you</h1>
                <h3 class="h-text--primary-50">We have recieved your enquiry</h3>
                <p>
                    Lorem ipsum dolor sit amet nsectetur adipiscing elit aliquam justo neque
                    dignissim varius ultrices non.
                </p>
                <p><a href="#" class="u-btn" data-color="secondary">Go home</a></p>
            </div>
        </div>
    </section>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'thank-you',
    components: {
        Media
    }
}
</script>
