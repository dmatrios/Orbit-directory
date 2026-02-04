<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
    <p class="text-sm font-semibold text-slate-900">{{ title }}</p>
    <p class="mt-1 text-sm text-slate-600">{{ description }}</p>

    <button
      v-if="actionLabel"
      class="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm
             transition hover:bg-indigo-500 hover:shadow active:scale-[0.98]
             focus-visible:outline-none"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; description: string; actionLabel?: string }>();
defineEmits<{ (e: "action"): void }>();
</script>
