import FormGroup from '../views/form-group.vue'

export default {
    title: 'Build/Base Components/Form/Groups',
    component: FormGroup,
    argTypes: {
        type: {
            control: {
                type: 'select',
                options: [
                    'text',
                    'number',
                    'tel',
                    'search',
                    'email',
                    'textarea',
                    'select',
                    'checkbox',
                    'radio',
                    'switch'
                ]
            }
        },
        inputAttributes: {
            control: {
                type: null
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { FormGroup },
    template: `
        <div class="l-wrapper">
            <div class="c-form" style="padding: 50px;">
                <FormGroup v-bind="$props" />
            </div>
        </div>`
})

export const textInput = Template.bind({})
