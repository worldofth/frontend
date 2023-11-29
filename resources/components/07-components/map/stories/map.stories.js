import Map from '../view.vue'

export default {
    title: 'Build/Base Components/Map',
    component: Map
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Map },
    template: '<Map v-bind="$props" />'
})

export const map = Template.bind({})
