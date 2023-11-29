<template>
    <div class="l-wrapper">
        <div>
            <p>
                <a href="#">{{ message }}</a>
            </p>
            <p>
                <a href="#" class="u-btn-link">{{ message }}</a>
            </p>
        </div>
    </div>
</template>

<script>
export default {
    name: 'links',
    props: {
        message: {
            type: String,
            default: 'link'
        }
    }
}
</script>
