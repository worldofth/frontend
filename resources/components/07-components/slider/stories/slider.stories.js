import Slider from '../view.vue'

export default {
    title: 'Build/Base Components/Slider',
    component: Slider
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Slider },
    template: '<Slider v-bind="$props" />'
})

export const slider = Template.bind({})
