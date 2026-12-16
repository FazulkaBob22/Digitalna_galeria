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
    <section class="hero-section">
      <div class="hero-content">
        <p class="eyebrow">Vitajte v digitálnej galérii</p>

        <h1>Umenie z celého sveta je pred Vašími očami</h1>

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
<style scoped>
.home-view { 
  padding-bottom: 20px; 
}
.section-block { 
  padding: 34px 0 76px; 
}
.section-heading {
  display: flex; align-items: end; justify-content: space-between;
  gap: 24px; margin-bottom: 28px;
}
.section-heading h2 { margin-bottom: 0; font-size: clamp(34px, 4vw, 48px); }
.hero-section { 
  padding: 90px 0 60px; text-align: center; 
}
.hero-content { 
  max-width: 720px; margin: 0 auto; 
}
.hero-content h1 {
  margin-bottom: 20px;
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.1;
}
.hero-content p:not(.eyebrow) {
  margin-bottom: 30px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.8;
}
.hero-content .button {
  background: var(--ink);
  color: white;
  transition: background .2s ease;
}
.hero-content .button:hover { 
  background: var(--accent); 
}

.quote-section {
  padding: 70px 0;
  border-top: 1px solid var(--line);
  text-align: center;
}
.quote-section h2 {
  margin-bottom: 12px;
  font-size: clamp(26px, 3.5vw, 38px);
  font-style: italic;
}
.quote-section p { 
  margin-bottom: 0; color: var(--muted); font-size: 14px; 
  }
</style>