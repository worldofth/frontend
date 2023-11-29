import ModalTest from '../view.vue'

export default {
    title: 'Build/Base Components/Modal',
    component: ModalTest
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ModalTest },
    template: '<div><ModalTest v-bind="$props" /></div>'
})

export const modal = Template.bind({})
