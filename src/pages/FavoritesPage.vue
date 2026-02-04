<template>
  <section class="space-y-4">
    <header class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">Favorites</h1>
        <p class="text-sm text-slate-600">
          Saved locally on this device. Click a card to open details.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <p class="text-sm text-slate-600">
          Total: <span class="font-semibold text-slate-900">{{ fav.count }}</span>
        </p>

        <button
          v-if="fav.count > 0"
          type="button"
          class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition
                 hover:bg-slate-200 active:scale-[0.98]"
          @click="fav.clear()"
        >
          Clear all
        </button>
      </div>
    </header>

    <EmptyState
      v-if="fav.count === 0"
      title="No favorites yet"
      description="Go to Characters and star the ones you like."
      action-label="Browse characters"
      @action="goHome"
    />

    <SkeletonGrid v-else-if="loading" />

    <EmptyState
      v-else-if="error"
      title="Could not load favorites"
      :description="error"
      action-label="Try again"
      @action="retry"
    />

    <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <CharacterCard
        v-for="c in items"
        :key="c.id"
        :character="c"
        @open="openDetail"
      />
    </div>

    <DrawerDetail
      :open="characters.drawer.open"
      :loading="characters.drawer.loading"
      :error="characters.drawer.error"
      :character="characters.drawer.character"
      @close="closeDetail"
    />
  </section>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { useRouter } from "vue-router";

import { useFavoritesStore } from "../features/favorites/stores/useFavoritesStore";
import { useFavoriteCharacters } from "../features/favorites/composables/useFavoriteCharacters";

import { useQuerySync } from "../features/characters/composables/useQuerySync";
import { useCharactersStore } from "../features/characters/stores/useCharactersStore";

import CharacterCard from "../features/characters/components/CharacterCard.vue";
import DrawerDetail from "../features/characters/components/DrawerDetail.vue";
import SkeletonGrid from "../features/characters/components/SkeletonGrid.vue";
import EmptyState from "../features/characters/components/EmptyState.vue";

const router = useRouter();

const fav = useFavoritesStore();
fav.hydrate();

const { loading, error, items } = useFavoriteCharacters(fav.ids);

const characters = useCharactersStore();
const { state: urlState, setQuery } = useQuerySync();

function goHome() {
  router.push("/");
}

function retry() {
  fav.hydrate();
}

function openDetail(id: number) {
  characters.openDrawer(id);
  setQuery({ selectedId: id });
}

function closeDetail() {
  characters.closeDrawer();
  setQuery({ selectedId: null });
}


watch(
  () => urlState.value.selectedId,
  (id) => {
    if (id) characters.openDrawer(id);
    else characters.closeDrawer();
  },
  { immediate: true }
);
</script>
