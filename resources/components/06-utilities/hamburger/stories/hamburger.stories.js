import Hamburger from '../view.vue'

export default {
    title: 'Build/Utilities/Hamburger',
    component: Hamburger
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Hamburger },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><Hamburger v-bind="$props" /></div>'
})

export const hamburger = Template.bind({})
