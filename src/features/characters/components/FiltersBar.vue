<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div class="grid gap-3 md:grid-cols-4">
      <label class="md:col-span-2">
        <span class="mb-1 block text-xs font-medium text-slate-600">Search</span>
        <input
          v-model="q"
          type="search"
          placeholder="Search by name…"
          class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm
                 shadow-sm transition
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        />
      </label>

      <label>
        <span class="mb-1 block text-xs font-medium text-slate-600">Status</span>
        <select v-model="status" class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
          <option value="">All</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </label>

      <label>
        <span class="mb-1 block text-xs font-medium text-slate-600">Gender</span>
        <select v-model="gender" class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
          <option value="">All</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="genderless">Genderless</option>
          <option value="unknown">Unknown</option>
        </select>
      </label>

      <label class="md:col-span-2">
        <span class="mb-1 block text-xs font-medium text-slate-600">Species</span>
        <input
          v-model="species"
          type="text"
          placeholder="e.g. Human, Alien…"
          class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm
                 shadow-sm transition
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        />
      </label>

      <div class="md:col-span-2 flex items-end justify-between gap-3">
        <p class="text-xs text-slate-500">
          Tip: filters are shareable via URL.
        </p>

        <button
          class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm
                 transition hover:bg-indigo-500 hover:shadow active:scale-[0.98]
                 focus-visible:outline-none"
          @click="$emit('clear')"
        >
          Clear
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const q = defineModel<string>("q", { required: true });
const status = defineModel<string>("status", { required: true });
const species = defineModel<string>("species", { required: true });
const gender = defineModel<string>("gender", { required: true });

defineEmits<{ (e: "clear"): void }>();
</script>
