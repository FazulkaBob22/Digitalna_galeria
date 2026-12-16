<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <p class="eyebrow">404 / STRÁNKA SA NENAŠLA</p>
    <h1>Táto stránka je mimo galérie.</h1>
    <RouterLink class="button button-dark" :to="{ name: 'home' }">Späť na domov</RouterLink>
  </section>
</template>
