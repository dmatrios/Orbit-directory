<template>
  <div class="min-h-screen bg-white text-slate-900">
    <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <div class="flex items-center gap-3">
          <div class="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <span class="text-sm font-semibold">OD</span>
          </div>
          <div class="leading-tight">
            <p class="text-sm font-semibold">Orbit Directory</p>
            <p class="text-xs text-slate-500">Rick &amp; Morty explorer</p>
          </div>
        </div>

        <nav class="flex items-center gap-1" aria-label="Main navigation">
          <RouterLink
            to="/"
            class="rounded-xl px-3 py-2 text-sm font-semibold transition
                   focus-visible:outline-none"
            :class="isActive('/') ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500' : 'text-slate-700 hover:bg-slate-100'"
          >
            Characters
          </RouterLink>

          <RouterLink
            to="/favorites"
            class="rounded-xl px-3 py-2 text-sm font-semibold transition
                   focus-visible:outline-none"
            :class="isActive('/favorites') ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500' : 'text-slate-700 hover:bg-slate-100'"
          >
            Favorites
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl px-4 py-5 lg:py-7">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
function isActive(path: string) {
  return route.path === path;
}
</script>
