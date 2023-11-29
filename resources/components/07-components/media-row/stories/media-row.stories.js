import MediaRow from '../view.vue'

export default {
    title: 'Build/Base Components/Media Row',
    component: MediaRow
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { MediaRow },
    template: '<MediaRow v-bind="$props" />'
})

export const text = Template.bind({})

export const noMobileSideScroll = Template.bind({})
noMobileSideScroll.args = {
    mobileSideScroll: false
}

export const stats = Template.bind({})
stats.args = {
    items: [
        {
            stat: '200',
            statSuffix: 'k',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            stat: '10',
            statSuffix: 'k',
            statPrefix: '£',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            stat: '500',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        }
    ]
}

export const icon = Template.bind({})
icon.args = {
    width: 'full-bleed',
    mobileSideScroll: false,
    items: [
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque dignissim varius ultrices non elementum eu ipsum'
        },
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque dignissim varius ultrices non elementum eu ipsum'
        },
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque dignissim varius ultrices non elementum eu ipsum'
        },
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            icon: 'icon',
            title: 'Heading 4',
            hasTitle: true,
            content:
                'Lorem ipsum dolor sit amesectetur adipiscing eliuam justo neque dignissim varius ultrices non elementum eu ipsum'
        }
    ]
}

export const video = Template.bind({})
video.args = {
    width: 'full-bleed',
    items: [
        {
            videoImage: 'https://picsum.photos/seed/video1/255/190',
            videoID: '9jHwwJgSTR4',
            hasTitle: true,
            title: 'Item 1',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            videoImage: 'https://picsum.photos/seed/video2/255/190',
            videoID: '9jHwwJgSTR4',
            hasTitle: true,
            title: 'Item 2',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            videoImage: 'https://picsum.photos/seed/video3/255/190',
            videoID: '9jHwwJgSTR4',
            hasTitle: true,
            title: 'Item 3',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        }
    ]
}

export const image = Template.bind({})
image.args = {
    width: 'full-bleed',
    mobileSideScroll: false,
    items: [
        {
            image: 'https://picsum.photos/seed/image1/255/190',
            hasTitle: true,
            title: 'Item 1',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            image: 'https://picsum.photos/seed/image2/255/190',
            hasTitle: true,
            title: 'Item 2',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        },
        {
            image: 'https://picsum.photos/seed/image3/255/190',
            hasTitle: true,
            title: 'Item 3',
            content:
                'Vestibulum scelerisque consequat pulvinar viverra mus euismod a euismod penatibus ante.'
        }
    ]
}
