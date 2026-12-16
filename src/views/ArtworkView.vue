<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import data from '../data/data.json'
import FavoriteButton from '../components/FavoriteButton.vue'
import { assetUrl } from '../utils/assetUrl'
const artworks = data.artworks

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
})

const artwork = computed(() => artworks.find((item) => item.slug === props.slug))
</script>

<template>
  <section v-if="artwork" class="detail-page">
    <RouterLink class="back-link" :to="{ name: 'gallery' }">← Späť do galérie</RouterLink>
    <div class="detail-layout">
      <div class="detail-image-wrap">
        <img v-if="artwork.image" :src="assetUrl(artwork.image)" :alt="artwork.title" />
        <div v-else class="image-placeholder detail-placeholder">
          <span>{{ artwork.title }}</span>
        </div>
      </div>
      <div class="detail-copy">
        <p class="eyebrow">{{ artwork.category }}</p>
        <h1>{{ artwork.title }}</h1>
        <p class="detail-artist">{{ artwork.artistName }}</p>
        <FavoriteButton :artwork-id="artwork.id" />
        <p class="detail-description">{{ artwork.description || 'Popis diela bude doplnený.' }}</p>
        <dl class="artwork-meta">
          <div><dt>Rok vzniku</dt><dd>{{ artwork.year || 'Neuvedený' }}</dd></div>
          <div><dt>Materiál</dt><dd>{{ artwork.material || 'Neuvedený' }}</dd></div>
        </dl>
      </div>
    </div>
  </section>
  <section v-else class="empty-state">
    <h1>Dielo sa nenašlo</h1>
    <RouterLink class="text-link" :to="{ name: 'gallery' }">Vrátiť sa do galérie</RouterLink>
  </section>
</template>

<style scoped>
.detail-layout { 
  display: grid; grid-template-columns: 1fr .85fr; align-items: start; gap: 64px; 
}
.detail-image-wrap { 
  background: #e8e2d8; 
}
.detail-image-wrap img, .detail-placeholder { 
  width: 100%; max-height: 680px; aspect-ratio: 4 / 5; object-fit: cover; 
}
.detail-copy { 
  padding-top: 28px; 
}
.detail-copy h1 { 
  margin-bottom: 8px; font-size: clamp(38px, 5vw, 58px); 
}
.detail-artist { 
  color: var(--muted); 
}
.artwork-meta { 
  margin: 0; border-top: 1px solid var(--line); 
}
.artwork-meta div {
  display: flex; justify-content: space-between; gap: 20px; padding: 14px 0;
  border-bottom: 1px solid var(--line); font-size: 12px;
}
.artwork-meta dt { 
  color: var(--muted); 
}
.artwork-meta dd { 
  margin: 0; text-align: right; 
  }
</style>
