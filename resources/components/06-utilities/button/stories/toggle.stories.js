import ButtonToggle from '../icon-toggle.vue'

export default {
    title: 'Build/Utilities/Button/Toggle',
    component: ButtonToggle
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ButtonToggle },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><ButtonToggle v-bind="$props" /></div>'
})

export const toggle = Template.bind({})
