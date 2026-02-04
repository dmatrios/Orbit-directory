<template>
  <Transition name="drawer-fade">
    <div v-if="open" class="fixed inset-0 z-50">
      <!-- overlay -->
      <button
        class="absolute inset-0 bg-slate-900/35 backdrop-blur-[1px]"
        aria-label="Close details"
        @click="$emit('close')"
      />

      <!-- panel -->
      <aside
        ref="panelRef"
        class="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl
               border-l border-slate-200
               drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Character details"
        tabindex="-1"
      >
        <div class="flex items-center justify-between border-b border-slate-200 p-4">
          <p class="text-sm font-semibold text-slate-900">Details</p>
          <button
            class="rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-800 transition
                   hover:bg-slate-200 active:scale-[0.98]"
            @click="$emit('close')"
          >
            Close
          </button>
        </div>

        <div class="p-4">
          <div v-if="loading" class="space-y-3">
            <div class="h-44 w-full animate-pulse rounded-2xl bg-slate-100"></div>
            <div class="h-4 w-2/3 animate-pulse rounded bg-slate-100"></div>
            <div class="h-3 w-1/2 animate-pulse rounded bg-slate-100"></div>
          </div>

          <div v-else-if="error" class="space-y-3">
            <p class="text-sm font-semibold text-slate-900">Could not load details</p>
            <p class="text-sm text-red-600">{{ error }}</p>
          </div>

          <div v-else-if="character" class="space-y-4">
            <img :src="character.image" :alt="character.name" class="h-48 w-full rounded-2xl object-cover" />
            <div>
              <h2 class="text-xl font-semibold tracking-tight">{{ character.name }}</h2>
              <p class="mt-1 text-sm text-slate-600">{{ character.species }} • {{ character.gender }}</p>
              <p class="mt-1 text-xs text-slate-500">Episodes: {{ character.episode.length }}</p>
            </div>

            <div class="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p class="text-sm"><span class="font-semibold">Status:</span> {{ character.status }}</p>
              <p class="text-sm"><span class="font-semibold">Origin:</span> {{ character.origin.name }}</p>
              <p class="text-sm"><span class="font-semibold">Location:</span> {{ character.location.name }}</p>
            </div>

            <div class="flex justify-end">
              <FavoriteButton :id="character.id" />
            </div>
          </div>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import type { Character } from "../types/character";
import FavoriteButton from "../../favorites/components/FavoriteButton.vue";

const props = defineProps<{
  open: boolean;
  loading: boolean;
  error: string | null;
  character: Character | null;
}>();

const emit = defineEmits<{ (e: "close"): void }>();

const panelRef = ref<HTMLElement | null>(null);

function onKey(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
}

watch(
  () => props.open,
  async (v) => {
    if (v) {
      window.addEventListener("keydown", onKey);
      await nextTick();
      panelRef.value?.focus(); // accesibilidad: foco al abrir
    } else {
      window.removeEventListener("keydown", onKey);
    }
  },
  { immediate: true }
);

onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<style scoped>
/* Animaciones del drawer (sin meter CSS en JS) */
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 180ms ease;
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

/* Slide del panel */
.drawer-panel {
  transform: translateX(0);
  animation: drawerIn 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.drawer-fade-leave-active .drawer-panel {
  animation: drawerOut 180ms ease-in forwards;
}

@keyframes drawerIn {
  from { transform: translateX(14px); opacity: 0.9; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes drawerOut {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(14px); opacity: 0.9; }
}
</style>
