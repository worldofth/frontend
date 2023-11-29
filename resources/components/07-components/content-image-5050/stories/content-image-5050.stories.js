import ContentImage5050 from '../view.vue'

export default {
    title: 'Build/Base Components/Content Image 5050',
    component: ContentImage5050
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ContentImage5050 },
    template: '<ContentImage5050 v-bind="$props" />'
})

export const imageRight = Template.bind({})

export const imageRightFullBleed = Template.bind({})
imageRightFullBleed.args = {
    isFullBleed: true
}

export const imageLeft = Template.bind({})
imageLeft.args = {
    isImageLeft: true
}

export const imageLeftFullBleed = Template.bind({})
imageLeftFullBleed.args = {
    isImageLeft: true,
    isFullBleed: true
}
