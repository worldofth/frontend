import ArticleHero from '../view.vue'

export default {
    title: 'Build/Base Components/Article Hero',
    component: ArticleHero
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ArticleHero },
    template: `<ArticleHero v-bind="$props" />`
})

export const articleHero = Template.bind({})
