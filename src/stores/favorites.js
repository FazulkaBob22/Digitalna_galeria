import { defineStore } from "pinia"

export const useFavoritesStore = defineStore('favorites', {
    state: () => ({
        artworkIds: [],
    }),
    getters: {
        count: (state) => state.artworkIds.length,
        isFavorite: (state) => (artworkId) => state.artworkIds.includes(artworkId),
    },
    actions: {
        toggleFavorite(artworkId) {
            if (artworkId === undefined || artworkId === null) return

            if (this.artworkIds.includes(artworkId)){
                this.artworkIds = this.artworkIds.filter((id) => id !== artworkId)
            } else {
                this.artworkIds.push(artworkId)
            }
        },
    },
})