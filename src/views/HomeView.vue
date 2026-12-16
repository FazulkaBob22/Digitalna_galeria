<script setup>
import { RouterLink } from 'vue-router'
import { computed } from 'vue'
import ArtworkCard from '../components/ArtworkCard.vue'
import ArtistCard from '../components/ArtistCard.vue'
import data from '../data/data.json'

const artworks = data.artworks
const artists = data.artists

const featuredArtworks = computed(() => artworks.slice(0, 3))
const featuredArtists = computed(() => artists.slice(0, 3))
</script>

<template>
  <div class="home-view">
    <!-- Úvodná sekcia -->
    <section class="hero-section">
      <div class="hero-content">
        <p class="eyebrow">Vitajte v digitálnej galérii</p>

        <h1>Umenie z celého sveta u vás</h1>

        <p>
          Objavujte umelecké diela, spoznávajte 
          umelcov a nechajte sa inšpirovať.
        </p>

        <RouterLink to="/gallery" class="button">
          Preskúmať galériu
        </RouterLink>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Objavujte</p>
          <h2>Vybrané umelecké diela</h2>
        </div>

        <RouterLink to="/gallery">Zobraziť všetky diela →</RouterLink>
      </div>

      <div class="artwork-grid">
        <ArtworkCard
          v-for="artwork in featuredArtworks"
          :key="artwork.id"
          :artwork="artwork"
        />
      </div>
    </section>


    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Niektorí naši umelci</p>
          <h2>Vybraní umelci</h2>
        </div>

        <RouterLink to="/artists">Zobraziť všetkých umelcov →</RouterLink>
      </div>

      <div class="artist-grid">
        <ArtistCard
          v-for="artist in featuredArtists"
          :key="artist.id"
          :artist="artist"
        />
      </div>
    </section>

    <section class="quote-section">
      <h2>"Skutočný umelec sa nepredvádza - je"</h2>
      <p>
       - Josef Čapek
      </p>
    </section>
  </div>
</template>
