module.exports = {
    stories: [
        '../resources/docs/**/*.stories.@(js|jsx|ts|tsx|mdx)',
        '../resources/components/**/*.stories.@(js|jsx|ts|tsx|mdx)',
        '../resources/pages/**/*.stories.@(js|jsx|ts|tsx|mdx)'
    ],
    addons: [
        "@storybook/addon-links",
        "@storybook/addon-essentials",
        "@storybook/addon-interactions",
        '@storybook/addon-a11y'
    ],
    staticDirs: ['../resources/assets/'],
    framework: {
        name: "@storybook/vue3-vite",
        options: {},
    },
    docs: {
        autodocs: "tag",
    },
    core: {
        builder: '@storybook/builder-vite',
        disableTelemetry: true
    },
    features: {
        storyStoreV7: true,
        buildStoriesJson: true
    }
}
