import ContentWidthMedia from '../view.vue'

export default {
    title: 'Build/Base Components/Content Width Media',
    component: ContentWidthMedia
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ContentWidthMedia },
    template: '<ContentWidthMedia v-bind="$props" />'
})

export const contentWidthMedia = Template.bind({})
