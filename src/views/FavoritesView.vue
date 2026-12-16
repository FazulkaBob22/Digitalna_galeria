<script setup>
import { computed } from 'vue'
import ArtworkCard from '../components/ArtworkCard.vue'
import data from '../data/data.json'
import { useFavoritesStore } from '../stores/favorites'
const artworks = data.artworks


const favoritesStore = useFavoritesStore()
const favoriteArtworks = computed(() =>
  artworks.filter((artwork) => favoritesStore.isFavorite(artwork.id)),
)
</script>

<template>
  <section class="page-heading">
    <p class="eyebrow">VAŠA OSOBNÁ ZBIERKA</p>
    <h1>Obľúbené</h1>
    <p class="page-intro">Diela, ku ktorým sa chcete kedykoľvek vrátiť.</p>
  </section>
  <div v-if="favoriteArtworks.length" class="artwork-grid">
    <ArtworkCard
      v-for="artwork in favoriteArtworks"
      :key="artwork.id"
      :artwork="artwork"
    />
  </div>
  <p v-else class="empty-state">
    Zatiaľ nemáte žiadne obľúbené diela. V galérii ich môžete označiť srdiečkom.
  </p>
</template>
