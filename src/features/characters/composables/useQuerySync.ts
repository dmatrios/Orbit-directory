import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

type QueryState = {
  q: string;
  status: string;
  species: string;
  gender: string;
  page: number;
  selectedId: number | null;
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 1;
};

export function useQuerySync() {
  const route = useRoute();
  const router = useRouter();

  const state = computed<QueryState>(() => ({
    q: str(route.query.q),
    status: str(route.query.status),
    species: str(route.query.species),
    gender: str(route.query.gender),
    page: num(route.query.page),
    selectedId: route.query.id ? Number(route.query.id) : null,
  }));

function cleanStr(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  const t = v.trim();
  return t.length ? t : undefined;
}

function cleanNum(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function cleanId(v: unknown): number | undefined {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function setQuery(patch: Partial<QueryState>) {
  const qVal = cleanStr(patch.q ?? state.value.q);
  const statusVal = cleanStr(patch.status ?? state.value.status);
  const speciesVal = cleanStr(patch.species ?? state.value.species);
  const genderVal = cleanStr(patch.gender ?? state.value.gender);

  const pageVal = cleanNum(patch.page ?? state.value.page);
  const idVal = patch.selectedId === null ? undefined : cleanId(patch.selectedId ?? state.value.selectedId);

  router.replace({
    query: {
      ...(qVal ? { q: qVal } : {}),
      ...(statusVal ? { status: statusVal } : {}),
      ...(speciesVal ? { species: speciesVal } : {}),
      ...(genderVal ? { gender: genderVal } : {}),
      page: String(pageVal),
      ...(idVal ? { id: String(idVal) } : {}),
    },
  });
}


  // Si cambian filtros (no page), resetea a page 1
watch(
  [() => state.value.q, () => state.value.status, () => state.value.species, () => state.value.gender],
  () => setQuery({ page: 1 }),
  { flush: "post" }
);

  return { state, setQuery };
}
