
<script setup>
import { RouterLink } from 'vue-router'
import { assetUrl } from '../utils/assetUrl'  
defineProps({
  artist: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="artist-card">
    <RouterLink
      :to="{ name: 'artist', params: { slug: artist.slug } }"
      class="artist-card-link"
    >
      <img v-if="artist.image" class="artist-image" :src="assetUrl(artist.image)" :alt="artist.name" loading="lazy"/>

      <div v-else class="artist-placeholder">
        {{ artist.name?.charAt(0) || '?' }}
      </div>

      <h3>{{ artist.name }}</h3>
    </RouterLink>

    <p class="muted">{{ artist.nationality }}</p>

    <p class="muted">
      {{ artist.birthYear }}
      <span v-if="artist.deathYear"> – {{ artist.deathYear }}</span>
    </p>
  </article>
</template>
