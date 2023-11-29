import CardArticle from '../view.vue'

export default {
    title: 'Build/Base Components/Card/Card Article',
    component: CardArticle
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CardArticle },
    template: `
    <div class="l-wrapper">
        <div class="l-thirds">
            <CardArticle v-bind="$props" />
        </div>
    </div>
    `
})

export const cardArticle = Template.bind({})
