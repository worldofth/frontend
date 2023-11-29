<template>
    <p>
        <Button v-for="(button, index) in buttons" :key="index" v-bind="button" />
    </p>
</template>

<script>
import Button from './button.vue'

export default {
    name: 'button wrap',
    components: {
        Button
    },
    props: {
        buttons: {
            type: Array,
            default() {
                return [
                    {
                        label: 'Button 1'
                    },
                    {
                        label: 'Button 2'
                    }
                ]
            }
        }
    }
}
</script>
