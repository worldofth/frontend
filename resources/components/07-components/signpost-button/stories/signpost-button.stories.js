import SignpostButton from '../signpost-button.vue'

export default {
    title: 'Build/Base Components/Signpost/Button',
    component: SignpostButton
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { SignpostButton },
    template: `
    <div class="l-wrapper"><div class="l-halves" data-width="full-bleed">
        <SignpostButton v-bind="$props" />
    </div></div>`
})

export const button = Template.bind({})
