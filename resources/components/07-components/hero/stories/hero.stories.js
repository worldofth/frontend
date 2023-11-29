import Hero from '../view.vue'

export default {
    title: 'Build/Base Components/Hero',
    component: Hero
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Hero },
    template: '<Hero v-bind="$props" />'
})

export const hero = Template.bind({})
hero.args = {
    buttonLabel: ''
}

export const homeHero = Template.bind({})
homeHero.args = {
    isHomeHero: true
}
