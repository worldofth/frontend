import TickList from '../view.vue'

export default {
    title: 'Build/Utilities/Tick List',
    component: TickList
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { TickList },
    template: '<TickList v-bind="$props" />'
})

export const secondary = Template.bind({})

export const primary = Template.bind({})
primary.args = {
    isPrimary: true
}
