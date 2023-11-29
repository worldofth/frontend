import Form from '../views/form.vue'

export default {
    title: 'Build/Base Components/Form',
    component: Form
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Form },
    template: `
    <section>
        <div class="l-wrapper">
            <Form v-bind="$props" data-width="8column" />
        </div>
    </section>
    `
})

export const form = Template.bind({})
