import Container from '../view.vue'

export default {
    title: 'Build/Components/Container',
    component: Container
}

const Template = (args) => ({
    components: { Container },
    setup() {
        return { args }
    },
    template: '<Container v-bind="args" />'
})

export const container = Template.bind({})
