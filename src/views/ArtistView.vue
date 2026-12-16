<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ArtworkCard from '../components/ArtworkCard.vue'
import data from '../data/data.json'
import { assetUrl } from '../utils/assetUrl'
const artists = data.artists
const artworks = data.artworks

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
})

const artist = computed(() => artists.find((item) => item.slug === props.slug))
const artistArtworks = computed(() =>
  artist.value
    ? artworks.filter((artwork) => artwork.artistId === artist.value.id)
    : [],
)
</script>

<template>
  <section v-if="artist" class="detail-page">
    <RouterLink class="back-link" :to="{ name: 'artists' }">← Späť na umelcov</RouterLink>
    <div class="artist-detail">
      <img v-if="artist.image" :src="assetUrl(artist.image)" :alt="artist.name" />
      <div v-else class="artist-detail-placeholder">
        {{ artist.name.slice(0, 1) }}
      </div>
      <div>
        <p class="eyebrow">{{ artist.period || 'UMELEC' }}</p>
        <h1>{{ artist.name }}</h1>
        <p class="detail-description">{{ artist.biography || 'Životopis bude doplnený.' }}</p>
      </div>
    </div> 
    <h2 class="subheading">Diela autora</h2>
    <div v-if="artistArtworks.length" class="artwork-grid">
      <ArtworkCard
        v-for="artwork in artistArtworks"
        :key="artwork.id"
        :artwork="artwork"
      />
    </div>
    <p v-else class="empty-state">Diela tohto autora budú doplnené</p>
  </section>
  <section v-else class="empty-state">
    <h1>Umelec sa nenašiel</h1>
    <RouterLink class="text-link" :to="{ name: 'artists' }">Vrátiť sa na zoznam umelcov</RouterLink>
  </section>
</template>

<style scoped>
.artist-detail { 
  display: grid; grid-template-columns: 180px 1fr; 
  align-items: center; gap: 34px; margin-bottom: 55px; 
}
.artist-detail > img, .artist-detail-placeholder { 
  width: 180px; height: 180px; border-radius: 50%; object-fit: cover; 
}
.artist-detail-placeholder {
  display: grid; place-items: center; background: #ded4c7; color: #746354;
  font-family: 'Playfair Display', serif; font-size: 70px;
}
.artist-detail h1 { 
  margin-bottom: 8px; font-size: clamp(38px, 5vw, 58px); 
}
.subheading { 
  margin: 0 0 24px; font-size: 30px; 
  }
</style>