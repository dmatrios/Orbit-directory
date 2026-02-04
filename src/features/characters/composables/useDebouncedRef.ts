import { ref, watch, type Ref } from "vue";

export function useDebouncedRef<T>(source: Ref<T>, delayMs = 350) {
  const debounced = ref(source.value) as Ref<T>;
  let t: number | undefined;

  watch(
    source,
    (v) => {
      if (t) window.clearTimeout(t);
      t = window.setTimeout(() => {
        debounced.value = v;
      }, delayMs);
    },
    { flush: "post" }
  );

  return debounced;
}
