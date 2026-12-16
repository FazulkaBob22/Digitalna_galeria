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

<style scoped>
.search-field {
  display: flex; align-items: center; gap: 10px; width: min(330px, 100%);
  padding: 11px 14px; border: 1px solid var(--line); color: var(--muted);
}
.search-field input {
  width: 100%; border: 0; outline: 0; background: transparent; 
  color: var(--ink); font-size: 12px;
}
</style>