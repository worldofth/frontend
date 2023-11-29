import AccordionList from '../view.vue'

const defaultState = {
    title: 'Lorem ipsum dolor sit amet',
    content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim.',
    items: [
        {
            title: 'Accordion 1',
            content: `
            <ul>
                <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                <li>consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod.</li>
            </ul>
        `
        },
        {
            title: 'Accordion 2',
            content: `
                <ul>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                    <li>consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod.</li>
                </ul>
            `
        },
        {
            title: 'Accordion 3',
            content: `
                <ul>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                    <li>consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod.</li>
                </ul>
            `
        },
        {
            title: 'Accordion 4',
            content: `
                <ul>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                    <li>consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod.</li>
                </ul>
            `
        }
    ]
}

export default {
    title: 'Build/Base Components/Accordion',
    component: AccordionList,
    argTypes: {
        title: {
            name: 'Title',
            type: 'string'
        },
        content: {
            name: 'Content',
            type: 'string'
        },
        items: {
            control: {
                type: null
            }
        },
        independantItems: {
            control: {
                type: null
            }
        }
    },
    args: defaultState
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { AccordionList },
    template: '<AccordionList v-bind="$props" />'
})

export const List = Template.bind({})
List.args = {
    independantItems: false
}

export const List2 = Template.bind({})
List2.args = {
    independantItems: true
}
