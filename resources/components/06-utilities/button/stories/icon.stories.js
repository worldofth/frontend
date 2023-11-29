import ButtonIcon from '../icon.vue'

export default {
    title: 'Build/Utilities/Button/Icon',
    component: ButtonIcon,
    argTypes: {
        icon: {
            control: {
                type: 'select',
                options: ['download', 'plus', 'minus', 'loading']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ButtonIcon },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><ButtonIcon v-bind="$props" /></div>'
})

export const icon = Template.bind({})
