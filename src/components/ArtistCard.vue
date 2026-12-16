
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

<style scoped>
.artist-card { 
  text-align: center; 
}
.artist-image, .artist-placeholder { 
  width: 112px; height: 112px; 
  margin: 0 auto 16px; border-radius: 50%; 
  object-fit: cover; 
}
.artist-placeholder {
  display: grid; place-items: center; background: #ded4c7; color: #746354;
  font-family: 'Playfair Display', serif; font-size: 42px;
}
.artist-card h3 { 
  margin-bottom: 5px; font-family: 'Playfair Display', serif; 
  font-size: 21px; font-weight: 500; 
  }
.artist-card-link { 
  display: block; 
  }
.artist-card-link h3 { 
  transition: color .2s ease; 
}
.artist-card-link:hover h3 { 
  color: var(--accent); 
  }
</style>