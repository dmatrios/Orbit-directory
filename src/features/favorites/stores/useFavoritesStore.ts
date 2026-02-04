import { defineStore } from "pinia";

const KEY = "orbit_favorites_v1";

function readIds(): number[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => Number.isFinite(x)) : [];
  } catch {
    return [];
  }
}

function writeIds(ids: number[]) {
  localStorage.setItem(KEY, JSON.stringify(ids));
}

export const useFavoritesStore = defineStore("favorites", {
  state: () => ({
    ids: [] as number[],
    hydrated: false,
  }),
  getters: {
    has: (s) => (id: number) => s.ids.includes(id),
    count: (s) => s.ids.length,
  },
  actions: {
    hydrate() {
      if (this.hydrated) return;
      this.ids = readIds();
      this.hydrated = true;
    },
    toggle(id: number) {
      this.hydrate();
      if (this.ids.includes(id)) this.ids = this.ids.filter((x) => x !== id);
      else this.ids = [id, ...this.ids];
      writeIds(this.ids);
    },
    remove(id: number) {
      this.hydrate();
      this.ids = this.ids.filter((x) => x !== id);
      writeIds(this.ids);
    },
    clear() {
      this.hydrate();
      this.ids = [];
      writeIds(this.ids);
    },
  },
});
    