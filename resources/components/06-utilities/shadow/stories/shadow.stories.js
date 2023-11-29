import Shadow from '../view.vue'

export default {
    title: 'Build/Utilities/Shadow',
    component: Shadow
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Shadow },
    template: '<div class="l-wrapper"><Shadow v-bind="$props" /></div>'
})

export const shadow = Template.bind({})
