import Home from './view.vue'

export default {
    title: 'Pages/Home',
    component: Home
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Home },
    template: '<Home v-bind="$props" />'
})

export const home = Template.bind({})
