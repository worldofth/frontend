<template>
    <div class="c-form__group c-form__group--submit">
        <Button :isBtnTag="true" :label="btnLabel" :colour="'secondary'" />
    </div>
</template>

<script>
import { Button } from '../../06-utilities/vue-index'

export default {
    name: 'submit-group',
    components: {
        Button
    },
    props: {
        btnLabel: {
            type: String,
            default: 'Submit form'
        }
    }
}
</script>
