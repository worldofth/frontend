import FullWidthMedia from '../view.vue'

export default {
    title: 'Build/Base Components/Full Width Media',
    component: FullWidthMedia
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { FullWidthMedia },
    template: '<FullWidthMedia v-bind="$props" />'
})

export const fullWidthMedia = Template.bind({})

export const fullWidthMediaVideo = Template.bind({})
fullWidthMediaVideo.args = {
    isVideo: true
}
