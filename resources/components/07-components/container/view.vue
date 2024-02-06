<template>
    <section class="c-container l-wrapper">
        <div class="c-container__container">
            <div class="c-container__inner">
                <h2>testing</h2>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'container',
    props: {
        label: {
            type: String,
            default: 'Container'
        }
    }
}
</script>
