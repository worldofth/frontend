<template>
    <section class="c-form-section">
        <div class="l-wrapper">
            <div class="c-form-section__intro" data-width="6column">
                <h2>Make an enquiry</h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam justo neque,
                    dignissim varius ultrices non, elementum eu ipsum. Morbi mollis vel risus quis
                    posuere. Fusce maximus urna purus, ut tincidunt dui varius a.
                </p>
            </div>
            <form action="#" class="c-form js-form" data-width="6column">
                <div class="c-form__errors js-form-errors"></div>

                <FormGroup :label="'First Name'" :name="'fName'" :type="'text'" />
                <FormGroup :label="'Email'" :name="'email'" :type="'email'" />
                <FormGroup :label="'Select'" :name="'select'" :type="'select'" />
                <FormGroup :label="'comment'" :name="'comment'" :type="'textarea'" />
                <TermsGroup />
                <SubmitGroup />
            </form>
        </div>
    </section>
</template>

<script>
import { FormController } from '../form/js/controller'

import FormGroup from '../form/group.vue'
import TermsGroup from '../form/terms-group.vue'
import SubmitGroup from '../form/submit-group.vue'

let triggered = false

export default {
    name: 'enquire-form',
    components: {
        FormGroup,
        TermsGroup,
        SubmitGroup
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                triggered = true
                FormController('.js-form', false, false, this.$el)
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
