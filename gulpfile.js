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
            cookies: './resources/components/cookie.js',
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

const variableImportConfig = {
    inputFile: './variables.json',
    exportDetails: [
        {
            name: 'Primitive colours',
            path: './testvars/colours/_imported.scss',
            modeMap: {
                light: 'default'
            }
        },
        {
            name: 'Primitive numbers',
            path: './testvars/numbers/_imported.scss',
            modeMap: {
                'mode-1': 'spaces'
            },
            valueParse: (value) => {
                if (typeof value === 'number') {
                    return value + 'px'
                }

                return value
            },
            labelParse: (label) => {
                return `space-${label}`
            }
        },
        {
            name: 'Typography',
            path: './testvars/type/_imported.scss',
            modeMap: {
                style: 'type'
            }
        },
        {
            name: 'Semantic',
            path: './testvars/sementic/_imported.scss',
            valueParse: (value, group) => {
                if (group === 'desktop' || group === 'mobile') {
                    return `${+value / 10}rem`
                }

                return value
            }
        }
    ]
}

function importVars(done) {
    ImportVars(variableImportConfig.exportDetails, variableImportConfig.inputFile).then(done)
}

gulp.task('importVars', importVars)
