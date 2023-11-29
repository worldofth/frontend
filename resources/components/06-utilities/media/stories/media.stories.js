import Media from '../view.vue'

export default {
    title: 'Build/Utilities/Media',
    component: Media,
    argTypes: {
        size: {
            control: {
                type: 'select',
                options: ['16/9', '4/3', '1/1', 'social']
            }
        },
        type: {
            control: {
                type: 'select',
                options: ['', 'contain']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Media },
    template: '<div class="l-wrapper"><Media v-bind="$props" /></div>'
})

export const sixteenByNine = Template.bind({})

export const square = Template.bind({})
square.args = {
    isSquare: true
}

export const fourByThree = Template.bind({})
fourByThree.args = {
    size: '4/3',
    image: 'https://picsum.photos/seed/43/1024/768'
}

export const oneByOne = Template.bind({})
oneByOne.args = {
    size: '1/1',
    image: 'https://picsum.photos/seed/11/1080/1080'
}

export const social = Template.bind({})
social.args = {
    size: 'social',
    image: 'https://picsum.photos/seed/social/1200/628'
}
