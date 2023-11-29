import CardMedia from '../view.vue'

export default {
    title: 'Build/Base Components/Card/Card Media',
    component: CardMedia
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CardMedia },
    template: `
    <div class="l-wrapper">
        <div class="l-quarters">
            <CardMedia v-bind="$props" />
        </div>
    </div>
    `
})

export const image = Template.bind({})

export const logo = Template.bind({})
logo.args = {
    isIcon: true,
    image: 'logo'
}
