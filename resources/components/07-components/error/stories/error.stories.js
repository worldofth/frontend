import Error from '../view.vue'

export default {
    title: 'Build/Base Components/Error',
    component: Error
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Error },
    template: '<Error v-bind="$props" />'
})

export const error = Template.bind({})
