import LimitContent from '../view.vue'

export default {
    title: 'Build/Utilities/Limit Content',
    component: LimitContent
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { LimitContent },
    template: '<LimitContent v-bind="$props" />'
})

export const limitContent = Template.bind({})
