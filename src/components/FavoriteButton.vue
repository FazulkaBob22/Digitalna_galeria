<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'

const props = defineProps({
    artworkId:{
        type: [String, Number],
        required: true,
    },
})
const favoritesStore = useFavoritesStore()
const isFavorite = computed(() => favoritesStore.isFavorite(props.artworkId))

function toggleFavorite(){
    favoritesStore.toggleFavorite(props.artworkId)
}

</script>
<template>
    <button class="favorite-button" type="button" :class="{ 'is-favorite': isFavorite}" 
    :aria-pressed="isFavorite" :aria-label="isFavorite ? 'Odobrať' : 'Pridať'" @click="toggleFavorite"> {{ isFavorite ? '♥' : '♡︎' }}</button>
</template>