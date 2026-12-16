import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const artworkIds = ref([])

  const count = computed(() => artworkIds.value.length)

  const isFavorite = (artworkId) => artworkIds.value.includes(artworkId)

  function toggleFavorite(artworkId) {
    if (artworkId === undefined || artworkId === null) return

    if (artworkIds.value.includes(artworkId)) {
      artworkIds.value = artworkIds.value.filter((id) => id !== artworkId)
    } else {
      artworkIds.value.push(artworkId)
    }
  }

  return { artworkIds, count, isFavorite, toggleFavorite }
})