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
    :aria-pressed="isFavorite" :aria-label="isFavorite ? 'Odobrať z obľubených' : 'Pridať do obľubených'" @click="toggleFavorite"> {{ isFavorite ? '♥' : '♡︎' }}</button>
</template>

<style scoped>
.favorite-button {
  display: inline-grid; place-items: center; width: 36px; height: 36px;
  border: 1px solid var(--line); border-radius: 50%; background: rgba(247,245,240,.94);
  color: #5e554d; font-size: 22px;
}
.favorite-button.is-favorite { 
    color: #a6463d; 
    }
</style>