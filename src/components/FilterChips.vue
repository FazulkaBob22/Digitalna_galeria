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
      v-for="option in options" :key="option" type="button" class="filter-chip" :class="{ 'is-active': modelValue === option }"
      :aria-pressed="modelValue === option" @click="$emit('update:modelValue', option)">{{ option }} </button>
  </div>
</template>

<style scoped>
.filter-list { 
  display: flex; flex-wrap: wrap; gap: 8px; 
}
.filter-chip {
  padding: 9px 14px; border: 1px solid var(--line); border-radius: 30px;
  background: transparent; color: var(--muted); font-size: 11px;
}
.filter-chip.is-active, .filter-chip:hover { 
  border-color: var(--ink); background: var(--ink); color: white; 
  }
</style>