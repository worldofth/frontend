import ButtonWrap from '../wrap.vue'

export default {
    title: 'Build/Utilities/Button/Wrap',
    component: ButtonWrap
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ButtonWrap },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><ButtonWrap v-bind="$props" /></div>'
})

export const wrap = Template.bind({})
