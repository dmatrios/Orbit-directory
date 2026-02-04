<template>
  <article
    class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition
           hover:-translate-y-0.5 hover:shadow
           focus-within:ring-2 focus-within:ring-indigo-500/30"
  >
    <button
      class="block w-full text-left"
      @click="$emit('open', character.id)"
      :aria-label="`Open details for ${character.name}`"
    >
      <div class="relative">
        <img :src="character.image" :alt="character.name" class="h-44 w-full object-cover" loading="lazy" />
        <div class="absolute left-3 top-3">
          <span
            class="rounded-full px-2 py-1 text-xs font-semibold"
            :class="statusPill"
          >
            {{ character.status }}
          </span>
        </div>
      </div>

      <div class="p-4">
        <h3 class="text-base font-semibold tracking-tight text-slate-900 line-clamp-1">
          {{ character.name }}
        </h3>
        <p class="mt-1 text-sm text-slate-600 line-clamp-1">
          {{ character.species }} • {{ character.gender }}
        </p>
        <p class="mt-3 text-xs text-slate-500">
          Last known: <span class="text-slate-700">{{ character.location.name }}</span>
        </p>
      </div>
    </button>

    <div class="flex items-center justify-between border-t border-slate-100 p-3">
      <p class="text-xs text-slate-500">ID: {{ character.id }}</p>
      <FavoriteButton :id="character.id" />
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Character } from "../types/character";
import FavoriteButton from "../../favorites/components/FavoriteButton.vue";

const props = defineProps<{ character: Character }>();
defineEmits<{ (e: "open", id: number): void }>();

const statusPill = computed(() => {
  const s = props.character.status.toLowerCase();
  if (s === "alive") return "bg-emerald-100 text-emerald-900";
  if (s === "dead") return "bg-rose-100 text-rose-900";
  return "bg-slate-100 text-slate-800";
});
</script>
