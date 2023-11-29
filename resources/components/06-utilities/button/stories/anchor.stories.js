import Button from '../anchor.vue'

export default {
    title: 'Build/Utilities/Button/Anchor',
    component: Button,
    argTypes: {
        colour: {
            control: {
                type: 'select',
                options: ['primary', 'secondary', 'black', 'white']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Button },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><Button v-bind="$props" /></div>'
})

export const primary = Template.bind({})

export const secondary = Template.bind({})
secondary.args = {
    colour: 'secondary'
}

export const black = Template.bind({})
black.args = {
    colour: 'black'
}

export const white = Template.bind({})
white.args = {
    colour: 'white'
}

export const small = Template.bind({})
small.args = {
    isSmall: true
}
