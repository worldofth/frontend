import Signpost5050 from '../view.vue'

export default {
    title: 'Build/Base Components/Signpost/5050',
    component: Signpost5050
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Signpost5050 },
    template: '<Signpost5050 v-bind="$props" />'
})

export const imageLeft = Template.bind({})
