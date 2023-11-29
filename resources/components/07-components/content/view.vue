<template>
    <section class="c-content">
        <div class="l-wrapper">
            <div :class="{ 'u-limit-content--large': !isCentered }" v-bind="containerAttribs">
                <h2>Hardworking or talent? Hardworking is a talent itself.</h2>
                <p class="h-text--lead">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendu
                    laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale
                    pulvinar sic tempcem ipsum dolor sit amet, consectetur.
                </p>
                <h3>Design is thinking made visual</h3>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendu
                    laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale
                    pulvinar sic tempcem ipsum dolor sit amet, consectetur adipiscingean euismod
                    bibendu laoreroin gravida dolor sit amet lacus accumsan et vive.
                </p>
                <h4>Design is thinking made visual</h4>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendu
                    laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale
                    pulvinar sic tempcem ipsum dolor sit amet, consectetur adipiscingean euismod
                    bibendu laoreroin gravida dolor sit amet lacus accumsan et vive.
                </p>
                <h5>Design is thinking made visual</h5>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendu
                    laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale
                    pulvinar sic tempcem ipsum dolor sit amet, consectetur adipiscingean euismod
                    bibendu laoreroin gravida dolor sit amet lacus accumsan et vive.
                </p>
                <p>
                    <a href="#" class="u-btn" data-color="secondary">Button label</a>
                    <a href="#" class="u-btn-link">Button label</a>
                </p>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'content',
    props: {
        isCentered: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        containerAttribs: function () {
            if (this.isCentered) {
                return {
                    'data-width': '8column'
                }
            }
        }
    }
}
</script>
