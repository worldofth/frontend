import CardBasic from '../view.vue'

export default {
    title: 'Build/Base Components/Card/Card Basic',
    component: CardBasic
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { CardBasic },
    template: `
    <div class="l-wrapper">
        <div class="l-thirds">
            <CardBasic v-bind="$props" />
        </div>
    </div>
    `
})

export const cardBasic = Template.bind({})
