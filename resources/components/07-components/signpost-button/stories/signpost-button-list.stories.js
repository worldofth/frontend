import SignpostButtonList from '../signpost-button-listing.vue'

export default {
    title: 'Build/Base Components/Signpost/Button/list',
    component: SignpostButtonList
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { SignpostButtonList },
    template: `<SignpostButtonList v-bind="$props" />`
})

export const halves = Template.bind({})

export const thirds = Template.bind({})
thirds.args = {
    layout: 'l-thirds',
    items: [{}, {}, {}]
}
