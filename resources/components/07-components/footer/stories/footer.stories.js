import Footer from '../view.vue'

export default {
    title: 'Build/Base Components/Footer',
    component: Footer
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Footer },
    template: '<Footer v-bind="$props" />'
})

export const footer = Template.bind({})
