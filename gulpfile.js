import gulp from 'gulp'
import { copyAssets, svgStore, watchSvgs, watchAssets } from './gulp/assets.js'
import { Vite } from './gulp/vite.js'
import { existsSync } from 'fs'
import { ImportVars } from './gulp/import-vars.js'

let config = {
    isProduction: true,
    src: {
        basePath: './resources/',

        //storybook
        staticAssets: 'assets/',

        // assets
        fonts: 'assets/fonts/*.*',
        svgicons: 'assets/svgicons/*.svg',
        images: 'assets/images/**/*.*',

        // js
        js: {
            main: './resources/components/index.js',
            styles: './resources/components/main.scss'
        }
    },
    dest: {
        basePath: './dist',

        //assets
        components: '/dist',
        fonts: '/fonts',
        images: '/images'
    }
}

if (existsSync('./build-options.js')) {
    const buildOptions = require('./build-options.js')
    config = Object.assign(config, buildOptions)
}

const build = gulp.parallel(Vite(config), gulp.series(svgStore(config), copyAssets(config)))
const watch = gulp.parallel(Vite(config, true), watchAssets(config))

gulp.task('watch', watch)
gulp.task('build', build)
gulp.task('default', () => {})

// ===== Storybook =====

import { spawn } from 'child_process'

function startStorybook() {
    spawn('npm', ['run', 'storybook'], {
        stdio: 'inherit'
    })
}

gulp.task('serv', gulp.parallel(watchSvgs(config), startStorybook))
gulp.task('preStorybookBuild', svgStore(config))

// ===== Figma variables import =====

const fontWeightMap = {
    bold: 700,
    regular: 400
}

const variableImportConfig = {
    inputFile: './variables.json',
    exportDetails: [
        {
            name: 'Primitive colours',
            path: './resources/components/01-design-tokens/figma-variables/colours/_imported.scss',
            modeMap: {
                light: 'default'
            }
        },
        {
            name: 'Primitive numbers',
            path: './resources/components/01-design-tokens/figma-variables/numbers/_imported.scss',
            modeMap: {
                'mode-1': 'spaces'
            },
            valueParse: (value) => {
                if (typeof value === 'number') {
                    return value + 'px'
                }

                return value
            },
            filterLabel: (label) => {
                return ['Number'].includes(label)
            },
            labelParse: (label) => {
                return `space-${label}`
            }
        },
        {
            name: 'Typography',
            path: './resources/components/01-design-tokens/figma-variables/type/_imported.scss',
            modeMap: {
                style: 'type'
            },
            valueParse: (value, key) => {
                switch (key) {
                    case 'fontSize':
                        value = Math.round(value) / 10 + 'rem'
                        break
                    case 'lineHeight':
                        value = Math.round(value) / 100
                        break
                    case 'fontWeight':
                        if (fontWeightMap[value.toLowerCase()]) {
                            value = fontWeightMap[value.toLowerCase()]
                        }
                        break
                }

                return value
            },
            filterLabel: (label) => {
                return ['lineHeightUnit', 'letterSpacing', 'letterSpacingUnit', 'textCase', 'textDecoration'].includes(
                    label
                )
            }
        },
        {
            name: 'Semantic',
            path: './resources/components/01-design-tokens/figma-variables/sementic/_imported.scss',
            valueParse: (value, group) => {
                if (group === 'desktop' || group === 'mobile') {
                    return `${+value / 10}rem`
                }

                return value
            },
            filterLabel: (label) => {
                return ['desktop', 'mobile'].includes(label)
            },
            groupBy: {
                radius: ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
                colors: [
                    'primary',
                    'on_primary',
                    'primary_conatiner',
                    'on_primary_container',
                    'secondary',
                    'on_secondary',
                    'secondary_container',
                    'on_secondary_container',
                    'tertiary',
                    'on_tertiary',
                    'tertiary_container',
                    'on_tertiary_container',
                    'error',
                    'on_error',
                    'error_container',
                    'on_error_container',
                    'surface_dim',
                    'surface',
                    'surface_bright',
                    'surface_container_lowest',
                    'surface_container_low',
                    'surface_container',
                    'surface_container_high',
                    'surface_container_highest',
                    'on_surface',
                    'on_surface_variant',
                    'outline',
                    'outline_variant',
                    'inverse_surface',
                    'inverse_on_surface',
                    'inverse_primary',
                    'scrim',
                    'shadow',
                    'on_dark',
                    'on_light',
                    'primary_transparent_15',
                    'primary_transparent_30',
                    'shadow-primary_base',
                    'shadow-primary_dark'
                ]
            }
        }
    ]
}

function importVars(done) {
    ImportVars(variableImportConfig.exportDetails, variableImportConfig.inputFile).then(done)
}

gulp.task('importVars', importVars)
