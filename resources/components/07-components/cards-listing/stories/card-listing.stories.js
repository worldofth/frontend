import CardListing from '../view.vue'

export default {
    title: 'Build/Base Components/Card/Listing',
    component: CardListing
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CardListing },
    template: `
    <CardListing v-bind="$props" />
    `
})

export const basic = Template.bind({})

export const articles = Template.bind({})
articles.args = {
    cardType: 'CardArticle',
    items: [{}, {}, {}],
    width: 'full-bleed',
    layout: 'l-thirds',
    veiwAllBtn: true
}

export const articlesListing = Template.bind({})
articlesListing.args = {
    cardType: 'CardArticle',
    items: [{}, {}, {}, {}, {}, {}, {}, {}, {}],
    width: 'full-bleed',
    layout: 'l-thirds',
    showMoreBtn: true,
    mobileSideScroll: false,
    content: ''
}
