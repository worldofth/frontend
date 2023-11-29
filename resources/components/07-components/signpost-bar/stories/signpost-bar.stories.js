import SignpostBar from '../view.vue'

export default {
    title: 'Build/Base Components/Signpost/Bar',
    component: SignpostBar
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { SignpostBar },
    template: '<SignpostBar v-bind="$props" />'
})

export const secondary = Template.bind({})

export const primary = Template.bind({})
primary.args = {
    isPrimary: true
}
