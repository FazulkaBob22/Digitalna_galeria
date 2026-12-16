<script setup>
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '../stores/favorites'
const favoritesStore = useFavoritesStore()

</script>
<template>
    <header class="site-header">
        <nav class="nav container" aria-label="Hl nav">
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