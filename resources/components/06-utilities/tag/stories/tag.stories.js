import Tag from '../view.vue'

export default {
    title: 'Build/Utilities/Tag',
    component: Tag,
    argTypes: {
        color: {
            control: {
                type: 'select',
                options: ['primary', 'secondary']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Tag },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><Tag v-bind="$props" /></div>'
})

export const primary = Template.bind({})

export const secondary = Template.bind({})
secondary.args = {
    color: 'secondary'
}
