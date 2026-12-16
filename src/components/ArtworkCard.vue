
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

<style scoped>
.artwork-card { 
  position: relative; min-width: 0; 
}
.artwork-image-link { 
  display: block; 
}
.artwork-image { 
  width: 100%; aspect-ratio: 4 / 5; 
  object-fit: cover; transition: transform .4s ease; 
}
.artwork-card:hover .artwork-image { 
  transform: scale(1.035); 
}
.artwork-card .favorite-button { 
  position: absolute; top: 13px; right: 13px; border: 0; 
}
.artwork-card-info { 
  padding: 16px 2px 0; 
}
.artwork-card-info .eyebrow { 
  margin-bottom: 7px; font-size: 9px; 
}
.artwork-card-info h3 { 
  margin-bottom: 5px; font-family: 'Playfair Display', serif; 
  font-size: 22px; font-weight: 500; 
  }
</style>