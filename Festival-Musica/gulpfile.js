import { src, dest, watch, series} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import sourcemaps from 'gulp-sourcemaps';
import GulpCleanCss from 'gulp-clean-css';
import terser from 'gulp-terser';


const sass = gulpSass(dartSass);

export function js(done){
    src('src/js/app.js')
    .pipe(terser())
    .pipe(dest('build/js'))
    done();
}

export function css(done) {
    src('src/scss/app.scss')
        .pipe(sourcemaps.init())
        .pipe(sass().on('error', sass.logError))
        .pipe(GulpCleanCss({compatibility: 'ie8'}))
        .pipe(sourcemaps.write('.'))
        .pipe(dest('build/css'))

    done();
}

export function dev() {
    watch('src/scss/**/*.scss', css)
    watch('src/js/**/*.js', js)
}

export default series(js, css, dev);