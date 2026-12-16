<script setup>
import { computed, ref } from 'vue'
import ArtistCard from '../components/ArtistCard.vue'
import SearchBar from '../components/SearchBar.vue'
import FilterChips from '../components/FilterChips.vue'
import data from '../data/data.json'

const ALL = 'Všetky'
const artists = data.artists
const searchQuery = ref('')
const selectedPeriod = ref(ALL)
const periods = [ALL, ...new Set(artists.map((artist) => artist.period).filter(Boolean))]

const filteredArtists = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('sk')
  return artists.filter((artist) => {
    const matchesPeriod = selectedPeriod.value === ALL || artist.period === selectedPeriod.value
    const matchesQuery = `${artist.name} ${artist.period || ''}`
      .toLocaleLowerCase('sk')
      .includes(query)
    return matchesPeriod && matchesQuery
  })
})
</script>

<template>
  <section class="page-heading">
    <p class="eyebrow">Celosvetový umelci</p>
    <p class="page-intro">Spoznajte tvorcov a ich pohľad</p>
  </section>
  <div class="gallery-toolbar">
    <SearchBar v-model="searchQuery" placeholder="Hľadať umelca..." />
    <FilterChips v-model="selectedPeriod" :options="periods" label="Filtrovať podľa obdobia" />
  </div>
  <div v-if="filteredArtists.length" class="artist-grid">
    <ArtistCard v-for="artist in filteredArtists" :key="artist.id" :artist="artist" />
  </div>
  <p v-else class="empty-state">Momentálne nedostupné.</p>
</template>