import Header from '../view.vue'

export default {
    title: 'Build/Base Components/Header',
    component: Header
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Header },
    template: '<Header v-bind="$props" />'
})

export const header = Template.bind({})
