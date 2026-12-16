<script setup>
defineProps({
    modelValue: {
        type: String,
        default: '',
    },
    placeholder: {
        type: String,
        default: 'Zadajte... (nazov, meno)',
    },
})
defineEmits(['update:modelValue'])

</script>
<template>
    <label class="search-field">
        <span class="sr-only">Vyhľadávanie</span>
        
        <input :value="modelValue" type="search" :placeholder="placeholder" @input="$emit('update:modelValue', $event.target.value)"/>
    </label>
</template>