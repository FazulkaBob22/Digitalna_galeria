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
