import Video from '../view.vue'

export default {
    title: 'Build/Base Components/Video',
    component: Video
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Video },
    template: '<Video v-bind="$props" />'
})

export const video = Template.bind({})
