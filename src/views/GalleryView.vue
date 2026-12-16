<script setup>
import { computed, ref } from 'vue'
import ArtworkCard from '../components/ArtworkCard.vue'
import SearchBar from '../components/SearchBar.vue'
import FilterChips from '../components/FilterChips.vue'
import data from '../data/data.json'

const ALL = 'Všetky'
const artworks = data.artworks
const searchQuery = ref('')
const selectedCategory = ref(ALL)
const selectedDecade = ref(ALL)

const decadeOf = (year) => `${Math.floor(year / 10) * 10}s`

const categories = [ALL, ...new Set(artworks.map((artwork) => artwork.category))]
const decades = [
  ALL,
  ...new Set(
    artworks
      .map((artwork) => artwork.year)
      .filter(Boolean)
      .sort((a, b) => a - b)
      .map(decadeOf),
  ),
]

const filteredArtworks = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('sk')
  return artworks.filter((artwork) => {
    const matchesCategory = selectedCategory.value === ALL || artwork.category === selectedCategory.value
    const matchesDecade = selectedDecade.value === ALL || decadeOf(artwork.year) === selectedDecade.value
    const text = `${artwork.title} ${artwork.artistName}`.toLocaleLowerCase('sk')
    return matchesCategory && matchesDecade && text.includes(query)
  })
})
</script>

<template>
  <section class="page-heading">
    <p class="eyebrow">OBJAVUJTE A INŠPIRUJTE SA</p>
    <h1>Galéria</h1>
    <p class="page-intro">Zbierka umeleckých diel naprieč médiami a obdobiami.</p>
  </section>

  <div class="gallery-toolbar">
  <SearchBar v-model="searchQuery" placeholder="Hľadať dielo alebo autora..." />
  <FilterChips v-model="selectedCategory" :options="categories" label="Filtrovať podľa typu" />
  <FilterChips v-model="selectedDecade" :options="decades" label="Filtrovať podľa desaťročia" />
</div>

  <div v-if="filteredArtworks.length" class="artwork-grid">
    <ArtworkCard
      v-for="artwork in filteredArtworks"
      :key="artwork.id"
      :artwork="artwork"
    />
  </div>
  <p v-else class="empty-state">
    Momentálne nedostupné.
  </p>

</template>
