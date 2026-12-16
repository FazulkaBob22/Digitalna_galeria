<script setup>
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '../stores/favorites'
const favoritesStore = useFavoritesStore()

</script>
<template>
    <header class="site-header">
        <nav class="nav container" aria-label="Hlavná navigácia">
            <RouterLink class="brand" :to="{name: 'home'}">
                <span class="brand-mark">D</span>
                <span>Digitálna galéria</span>
            </RouterLink>

            <div class="nav-links">
                <RouterLink :to="{name: 'home'}">Domov</RouterLink>
                <RouterLink :to="{name: 'gallery'}">Galéria</RouterLink>
                <RouterLink :to="{name: 'artists'}">Umelci</RouterLink>
                <RouterLink :to="{name: 'favorites'}">Obľúbené<span class="nav-count"> {{ favoritesStore.count }}</span></RouterLink>
            </div>
        </nav>
    </header>
</template>

<style scoped>
.site-header { 
    border-bottom: 1px solid var(--line); 
    background: rgba(247,245,240,.94); 
}
.nav { 
    min-height: 82px; display: flex; 
    align-items: center; justify-content: space-between; gap: 28px; }

.brand { 
    display: inline-flex; align-items: center; gap: 10px; 
    font-size: 13px; font-weight: 700; letter-spacing: .18em; 
}
.brand-mark {
  display: grid; place-items: center; width: 34px; height: 34px; background: var(--ink);
  color: white; border-radius: 50%; font-family: 'Playfair Display', serif; font-size: 19px; letter-spacing: 0;
}
.nav-links { 
    display: flex; align-items: center; 
    gap: 30px; color: #656159; font-size: 13px; 
}
.nav-links a { 
    transition: color .2s ease; 
}
.nav-links a:hover, .nav-links a.router-link-active { color: var(--accent); }
.nav-count {
  display: inline-grid; place-items: center; min-width: 19px; height: 19px; margin-left: 3px;
  border-radius: 50%; background: #e9e3d9; color: var(--ink); font-size: 10px;
}
</style>