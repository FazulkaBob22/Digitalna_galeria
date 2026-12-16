
<script setup>
import { RouterLink } from 'vue-router'
import FavoriteButton from './FavoriteButton.vue'
import { assetUrl } from '../utils/assetUrl'
defineProps({
  artwork: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="artwork-card">
    <RouterLink
      class="artwork-image-link"
      :to="{ name: 'artwork', params: { slug: artwork.slug } }"
    >
      <img v-if="artwork.image" class="artwork-image" :src="assetUrl(artwork.image)" :alt="artwork.title" loading="lazy"/>

      <div v-else class="image-placeholder">
        Obrázok nie je dostupný
      </div>
    </RouterLink>
    <FavoriteButton :artwork-id="artwork.id"/>
    <div class="artwork-card-info">
      <p class="eyebrow">{{ artwork.category }}</p>

      <h3>
        <RouterLink
          :to="{ name: 'artwork', params: { slug: artwork.slug } }"
        >
          {{ artwork.title }}
        </RouterLink>
      </h3>

      <p class="muted">{{ artwork.year }}</p>
    </div>
  </article>
</template>
