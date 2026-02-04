import { ref, watchEffect } from "vue";
import type { Character } from "../../characters/types/character";
import { getCharacterById } from "../../characters/services/charactersService";

export function useFavoriteCharacters(ids: number[]) {
  const loading = ref(false);
  const error = ref<string | null>(null);
  const items = ref<Character[]>([]);

  watchEffect(async (onCleanup) => {
    error.value = null;
    items.value = [];

    if (!ids.length) return;

    loading.value = true;
    const ac = new AbortController();
    onCleanup(() => ac.abort());

    try {
      const results = await Promise.all(
        ids.map((id) => getCharacterById(id, ac.signal))
      );
      // respeta orden de ids
      items.value = results;
    } catch (e: any) {
      if (e?.name === "AbortError") return;
      error.value = e?.message ?? "Error loading favorites";
    } finally {
      if (!ac.signal.aborted) loading.value = false;
    }
  });

  return { loading, error, items };
}
