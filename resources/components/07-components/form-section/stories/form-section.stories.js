import FormSection from '../view.vue'

export default {
    title: 'Build/Base Components/Form Section',
    component: FormSection
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { FormSection },
    template: `<FormSection v-bind="$props" />`
})

export const enquiry = Template.bind({})
