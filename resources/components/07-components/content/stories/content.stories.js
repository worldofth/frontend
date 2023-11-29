import Content from '../view.vue'

export default {
    title: 'Build/Base Components/Content',
    component: Content
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Content },
    template: `<Content v-bind="$props" />`
})

const CombinedTemplate = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Content },
    template: `<div><Content v-bind="$props" /><Content v-bind="$props" /></div>`
})

export const content = Template.bind({})

export const contentCentred = Template.bind({})
contentCentred.args = {
    isCentered: true
}

export const contentSiblings = CombinedTemplate.bind({})
