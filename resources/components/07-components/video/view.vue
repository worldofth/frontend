<template>
    <section class="c-video h-background--primary-50 h-text--neutral-100 h-background--half-white">
        <div class="l-wrapper">
            <div class="c-video__title h-text--center">
                <h2>Video Heading</h2>
            </div>
            <Video />
        </div>
    </section>
</template>

<script>
import { Video } from '../../06-utilities/vue-index'

export default {
    name: 'video-section',
    components: {
        Video
    }
}
</script>
