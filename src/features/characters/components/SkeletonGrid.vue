<template>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <div v-for="i in 9" :key="i" class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div class="h-44 animate-pulse bg-slate-100"></div>
      <div class="space-y-2 p-4">
        <div class="h-4 w-2/3 animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-1/2 animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-3/4 animate-pulse rounded bg-slate-100"></div>
      </div>
      <div class="flex items-center justify-between border-t border-slate-100 p-3">
        <div class="h-3 w-14 animate-pulse rounded bg-slate-100"></div>
        <div class="h-8 w-10 animate-pulse rounded-xl bg-slate-100"></div>
      </div>
    </div>
  </div>
</template>
