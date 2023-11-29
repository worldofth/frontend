import CardsSlider from '../view.vue'

export default {
    title: 'Build/Base Components/Card/Slider',
    component: CardsSlider
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CardsSlider },
    template: `
    <CardsSlider v-bind="$props" />
    `
})

export const image = Template.bind({})

export const logo = Template.bind({})
logo.args = {
    slidesToShow: '6',
    items: [
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        },
        {
            isIcon: true,
            image: 'logo'
        }
    ]
}

export const article = Template.bind({})
article.args = {
    cardType: 'CardArticle',
    slidesToShow: '3',
    items: [{}, {}, {}, {}, {}, {}]
}
