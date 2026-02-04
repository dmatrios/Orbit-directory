<template>
  <section class="space-y-4">
    <header class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">Characters</h1>
        <p class="text-sm text-slate-600">
          Shareable filters • Drawer details • Favorites
        </p>
      </div>

      <p class="text-sm text-slate-600">
        Favorites: <span class="font-semibold text-slate-900">{{ fav.count }}</span>
      </p>
    </header>

    <FiltersBar v-model:q="q" v-model:status="status" v-model:species="species" v-model:gender="gender" @clear="clearAll" />

    <SkeletonGrid v-if="store.loading" />

    <EmptyState
      v-else-if="store.error"
      title="Something went wrong"
      :description="store.error"
      action-label="Try again"
      @action="store.fetchList()"
    />

    <EmptyState
      v-else-if="store.items.length === 0"
      title="No results"
      description="Try adjusting your filters or search query."
      action-label="Clear filters"
      @action="clearAll"
    />

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <CharacterCard
        v-for="c in store.items"
        :key="c.id"
        :character="c"
        @open="openDetail"
      />
    </div>

    <PaginationBar
      v-if="!store.loading && !store.error"
      :page="store.page"
      :total-pages="store.totalPages"
      :has-prev="store.hasPrev"
      :has-next="store.hasNext"
      @prev="goPrev"
      @next="goNext"
    />

    <DrawerDetail
      :open="store.drawer.open"
      :loading="store.drawer.loading"
      :error="store.drawer.error"
      :character="store.drawer.character"
      @close="closeDetail"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { useCharactersStore } from "../features/characters/stores/useCharactersStore";
import { useFavoritesStore } from "../features/favorites/stores/useFavoritesStore";
import { useQuerySync } from "../features/characters/composables/useQuerySync";
import { useDebouncedRef } from "../features/characters/composables/useDebouncedRef";

import FiltersBar from "../features/characters/components/FiltersBar.vue";
import CharacterCard from "../features/characters/components/CharacterCard.vue";
import DrawerDetail from "../features/characters/components/DrawerDetail.vue";
import SkeletonGrid from "../features/characters/components/SkeletonGrid.vue";
import EmptyState from "../features/characters/components/EmptyState.vue";
import PaginationBar from "../features/characters/components/PaginationBar.vue";

const store = useCharactersStore();
const fav = useFavoritesStore();
fav.hydrate();

const { state: urlState, setQuery } = useQuerySync();

// local UI state (source of truth para inputs)
const q = ref(urlState.value.q);
const status = ref(urlState.value.status);
const species = ref(urlState.value.species);
const gender = ref(urlState.value.gender);

// debounce solo para búsqueda por nombre (q)
const qDebounced = useDebouncedRef(q, 350);

// aplica a URL cuando cambian inputs
watch([qDebounced, status, species, gender], () => {
  setQuery({
    q: qDebounced.value,
    status: status.value,
    species: species.value,
    gender: gender.value,
    page: 1,
  });
});

// cuando cambia URL (por back/forward o compartir link), sincroniza y fetch
watch(
  () => urlState.value,
  (s) => {
    // sync inputs si vinieron de URL (back/forward)
    q.value = s.q;
    status.value = s.status;
    species.value = s.species;
    gender.value = s.gender;

    store.setFromQuery({
      q: s.q,
      status: s.status,
      species: s.species,
      gender: s.gender,
      page: s.page,
    });

    store.fetchList();

    // drawer via URL ?id=
    if (s.selectedId) store.openDrawer(s.selectedId);
    else store.closeDrawer();
  },
  { immediate: true }
);

function clearAll() {
  q.value = "";
  status.value = "";
  species.value = "";
  gender.value = "";
  setQuery({ q: "", status: "", species: "", gender: "", page: 1, selectedId: null });
}

function goPrev() {
  const nextPage = Math.max(1, store.page - 1);
  store.setFromQuery({
    q: store.q,
    status: store.status,
    species: store.species,
    gender: store.gender,
    page: nextPage,
  });
  store.fetchList();
  setQuery({ page: nextPage });
}

function goNext() {
  const nextPage = store.page + 1;
  store.setFromQuery({
    q: store.q,
    status: store.status,
    species: store.species,
    gender: store.gender,
    page: nextPage,
  });
  store.fetchList();
  setQuery({ page: nextPage });
}

function openDetail(id: number) {
  setQuery({ selectedId: id });
}

function closeDetail() {
  setQuery({ selectedId: null });
}
</script>
