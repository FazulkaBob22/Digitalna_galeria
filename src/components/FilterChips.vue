<script setup>
defineProps({
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
  label: { type: String, default: 'Filter' },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="filter-list" role="group" :aria-label="label">
    <button
      v-for="option in options" :key="option" type="button" class="filter-chip":class="{ 'is-active': modelValue === option }"
      :aria-pressed="modelValue === option" @click="$emit('update:modelValue', option)">{{ option }} </button>
  </div>
</template>