<template>
    <section class="c-content-5050">
        <div class="l-wrapper">
            <div class="c-content-5050__container l-halves">
                <div
                    class="c-content-5050__content"
                    v-for="(contentEl, index) in content"
                    :key="index"
                    v-html="contentEl"
                ></div>
            </div>
        </div>
    </section>
</template>

<script>
import { Media } from '../../06-utilities/vue-index'

export default {
    name: 'content-image-5050',
    components: {
        Media
    },
    props: {
        content: {
            type: Array,
            default() {
                return [
                    `
                    <h2>Header 2</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing aenean euismod bibendu laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale pulvinar sic tempcis</p>
                    `,
                    `
                    <h2>Header 2</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing aenean euismod bibendu laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale pulvinar sic tempcis</p>
                    `,
                    `
                    <h2>Header 2</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing aenean euismod bibendu laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale pulvinar sic tempcis</p>
                    `,
                    `
                    <h2>Header 2</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing aenean euismod bibendu laoreroin gravida dolor sit amet lacus accumsan et viverra commod roin sodale pulvinar sic tempcis</p>
                    `
                ]
            }
        }
    }
}
</script>
