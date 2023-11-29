import Content5050 from '../view.vue'

export default {
    title: 'Build/Base Components/Content 5050',
    component: Content5050
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Content5050 },
    template: '<Content5050 v-bind="$props" />'
})

export const content5050 = Template.bind({})
