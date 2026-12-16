<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <p class="eyebrow">404 / STRÁNKA SA NENAŠLA</p>
    <h1>Táto stránka je mimo galérie</h1>
    <RouterLink class="button button-dark" :to="{ name: 'home' }">Späť na domov</RouterLink>
  </section>
</template>

<style scoped>
.not-found { 
  padding: 100px 0; text-align: center; 
}
.not-found h1 { 
  font-size: clamp(36px, 5vw, 56px); 
}
.button-dark { 
  margin-top: 18px; background: var(--ink); 
  color: white; transition: background .2s ease; 
}
.button-dark:hover { 
  background: var(--accent); 
  }
</style>