<template>
  <button
    class="inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold transition
           focus-visible:outline-none active:scale-[0.98]"
    :class="active ? 'bg-amber-100 text-amber-900 hover:bg-amber-200' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'"
    :aria-pressed="active"
    :aria-label="active ? 'Remove from favorites' : 'Add to favorites'"
    @click.stop="toggle"
  >
    <span class="text-base">{{ active ? "★" : "☆" }}</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useFavoritesStore } from "../stores/useFavoritesStore";

const props = defineProps<{ id: number }>();
const fav = useFavoritesStore();
fav.hydrate();

const active = computed(() => fav.has(props.id));
function toggle() {
  fav.toggle(props.id);
}
</script>
