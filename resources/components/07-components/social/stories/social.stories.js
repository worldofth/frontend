import Social from '../view.vue'

export default {
    title: 'Build/Base Components/Social',
    component: Social
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Social },
    template: '<Social v-bind="$props" />'
})

export const social = Template.bind({})
