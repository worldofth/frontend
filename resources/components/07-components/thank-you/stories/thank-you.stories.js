import ThankYou from '../view.vue'

export default {
    title: 'Build/Base Components/Thank You',
    component: ThankYou
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ThankYou },
    template: '<ThankYou v-bind="$props" />'
})

export const thankYou = Template.bind({})
