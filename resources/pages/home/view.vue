<template>
    <div>
        <SkipToContentBtn />
        <Header />
        <Hero />
        <ContentImage5050 />
        <Footer />
    </div>
</template>

<script>
import { SkipToContentBtn } from '../../components/06-utilities/vue-index'
import { Header, Hero, Footer, ContentImage5050 } from '../../components/07-components/vue-index'

export default {
    name: 'home',
    components: {
        SkipToContentBtn,
        Header,
        Hero,
        Footer,
        ContentImage5050
    }
}
</script>
