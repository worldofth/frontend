import CookieBanner from '../view.vue'

export default {
    title: 'Build/Base Components/Cookie Banner',
    component: CookieBanner
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CookieBanner },
    template: '<CookieBanner v-bind="$props" />'
})

export const cookieBanner = Template.bind({})
