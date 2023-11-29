<template>
    <div class="l-wrapper">
        <div class="l-halves">
            <ul class="u-tick-list" :class="{ 'u-tick-list--primary': isPrimary }">
                <li v-for="(item, index) in items" :key="index">
                    {{ item }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
export default {
    name: 'tick-list',
    props: {
        items: {
            type: Array,
            default: function () {
                return ['item 1', 'item 2', 'item 3', 'item 4', 'item 5']
            }
        },
        isPrimary: {
            type: Boolean,
            default: false
        }
    }
}
</script>
