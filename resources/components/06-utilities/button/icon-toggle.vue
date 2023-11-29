<template>
    <button
        class="u-btn u-btn--icon"
        :class="{ [jsClass]: jsClass, 'u-btn--small': isSmall }"
        :data-color="colour"
        :aria-label="accessibleLabel"
        :data-state="state"
    >
        <span>{{ label }}</span>
        <svg data-icon="in-active">
            <use xlink:href="images/svgicons.svg#plus"></use>
        </svg>
        <svg data-icon="loading">
            <use xlink:href="images/svgicons.svg#loading"></use>
        </svg>
        <svg data-icon="active">
            <use xlink:href="images/svgicons.svg#minus"></use>
        </svg>
    </button>
</template>

<script>
export default {
    name: 'Button-icon-toggle',
    props: {
        jsClass: {
            type: String,
            default: ''
        },
        colour: {
            type: String,
            default: ''
        },
        label: {
            type: String,
            default: 'Button Text'
        },
        accessibleLabel: {
            type: String
        },
        isSmall: {
            type: Boolean,
            default: false
        },
        isLoading: {
            type: Boolean,
            default: false
        },
        isActive: {
            tyep: Boolean,
            default: false
        }
    },
    computed: {
        state: function () {
            if (this.isLoading) {
                return 'loading'
            }

            return this.isActive ? 'active' : ''
        }
    }
}
</script>
