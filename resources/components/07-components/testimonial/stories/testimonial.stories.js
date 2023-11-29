import Testimonial from '../view.vue'

export default {
    title: 'Build/Base Components/Testimonial',
    component: Testimonial
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Testimonial },
    template: `<Testimonial v-bind="$props" />`
})

export const testimonial = Template.bind({})
