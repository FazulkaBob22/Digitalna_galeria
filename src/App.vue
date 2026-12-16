<script setup>
import { RouterView } from 'vue-router'
import TheNavigation from './components/TheNavigation.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="app-shell">
    <TheNavigation />
    <main class="container">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>

