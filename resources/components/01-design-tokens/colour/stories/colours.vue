<template>
    <div class="sg-colour">
        <div class="sg-colour__cat" v-for="(colourCat, name) in colours" :key="name">
            <p>
                <strong>{{ name }}</strong>
            </p>
            <div class="sg-colour__list">
                <div class="sg-colour__item" v-for="(colour, subName) in colourCat" :key="subName">
                    <div
                        v-if="subName.includes('grad') || colour.includes('grad')"
                        :style="{ backgroundImage: colour }"
                    ></div>
                    <div
                        v-if="!subName.includes('grad') && !colour.includes('grad')"
                        :style="{ backgroundColor: colour }"
                    ></div>
                    <span>{{ name + '-' + subName }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
const colours = {
    primary: {
        0: '#4c00b8',
        50: '#6200ee',
        100: '#f7eeff'
    },
    secondary: {
        0: '#009faf',
        50: '#7ae1d8',
        100: '#def8f5'
    },
    neutral: {
        0: '#000',
        25: '#8c8c8c',
        50: '#dbdbdb',
        75: '#f7f7f7',
        100: '#fff'
    },
    status: {
        error: '#d32f2f'
    },
    grad: {
        secondary: 'linear-gradient(to top, rgba(0, 159, 175, 1), rgba(0, 159, 175, 0))'
    }
}

export default {
    name: 'colours',
    data() {
        return {
            colours
        }
    }
}
</script>

<style lang="scss">
.sg-colour {
    &__cat {
        & + & {
            margin-top: 15px;
        }
    }

    p + * {
        margin-top: 5px;
    }

    &__list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(0, 150px));
        gap: 30px;
    }

    &__item {
        border: 1px solid #ccc;

        div {
            height: 75px;
        }

        span {
            display: block;
            padding: 0 5px;
            border-top: 1px solid #ccc;
        }
    }
}
</style>
