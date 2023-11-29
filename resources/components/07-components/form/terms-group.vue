<template>
    <div class="c-form__group c-form__group--terms" v-bind="errorGroupAttribute">
        <div class="c-form__input">
            <div class="c-form__vertical-list">
                <div class="c-checkbox">
                    <input
                        type="checkbox"
                        :id="name + '_yes'"
                        :name="name"
                        value="1"
                        v-bind="errorInputAttributes"
                    />
                    <label :for="name + '_yes'">
                        <svg>
                            <use xlink:href="images/svgicons.svg#check"></use>
                        </svg>
                    </label>
                    <p><a href="#">Terms & Conditions</a></p>
                </div>
                <div class="c-checkbox">
                    <input
                        type="checkbox"
                        :id="name + '_no'"
                        :name="name"
                        value="0"
                        v-bind="errorInputAttributes"
                    />
                    <label :for="name + '_no'">
                        <svg>
                            <use xlink:href="images/svgicons.svg#check"></use>
                        </svg>
                    </label>
                    <p><a href="#">GDPR acceptance</a></p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'terms-group',
    props: {
        name: {
            type: String,
            default: 'terms'
        },
        label: {
            type: String,
            default: 'Terms & Conditions'
        },
        help: {
            type: String,
            default: '(The legal stuff)'
        },
        hasError: {
            type: Boolean,
            default: false
        },
        errorMessage: {
            type: String,
            default: 'Please enter your name'
        }
    },
    computed: {
        errorGroupAttribute: function () {
            if (!this.hasError) {
                return {}
            }

            return {
                'data-error': true
            }
        },
        errorInputAttributes: function () {
            if (!this.hasError) {
                return {}
            }

            return {
                'aria-label': `Error: ${this.name}`
            }
        }
    }
}
</script>
