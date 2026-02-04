<template>
  <div class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
    <button
      type="button"
      class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition
             hover:bg-slate-200 active:scale-[0.98] disabled:opacity-60 disabled:hover:bg-slate-100"
      :disabled="!hasPrev"
      @click="$emit('prev')"
    >
      Prev
    </button>

    <p class="text-sm text-slate-600">
      Page <span class="font-semibold text-slate-900">{{ page }}</span> / {{ totalPages }}
    </p>

    <button
      type="button"
      class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition
             hover:bg-indigo-500 hover:shadow active:scale-[0.98] disabled:opacity-60 disabled:hover:bg-indigo-600"
      :disabled="!hasNext"
      @click="$emit('next')"
    >
      Next
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  page: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}>();

defineEmits<{
  (e: "prev"): void;
  (e: "next"): void;
}>();
</script>
