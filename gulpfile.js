import gulp from 'gulp'
import { copyAssets, svgStore, watchSvgs, watchAssets } from './gulp/assets.js'
import { Vite } from './gulp/vite.js'
import { existsSync } from 'fs'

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

const build = gulp.parallel(
    Vite(config),
    gulp.series(svgStore(config), copyAssets(config))
)
const watch = gulp.parallel(Vite(config, true), watchAssets(config))

gulp.task('watch', watch)
gulp.task('build', build)
gulp.task('default', () => { })

import { spawn } from 'child_process'

function startStorybook() {
    spawn('npm', ['run', 'storybook'], {
        stdio: 'inherit'
    })
}

gulp.task('serv', gulp.parallel(watchSvgs(config), startStorybook))
gulp.task('preStorybookBuild', svgStore(config))
