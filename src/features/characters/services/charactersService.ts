import { fetchJson } from "@/app/services/apiClient";
import type { Character, CharactersListResponse } from "@/features/characters/types/character";

const BASE = "https://rickandmortyapi.com/api";

export type CharactersQuery = {
  page?: number;
  name?: string;
  status?: string;
  species?: string;
  gender?: string;
};

function toQueryString(q: CharactersQuery) {
  const params = new URLSearchParams();
  if (q.page) params.set("page", String(q.page));
  if (q.name) params.set("name", q.name);
  if (q.status) params.set("status", q.status);
  if (q.species) params.set("species", q.species);
  if (q.gender) params.set("gender", q.gender);
  const s = params.toString();
  return s ? `?${s}` : "";
}

export function getCharacters(q: CharactersQuery, signal?: AbortSignal) {
  return fetchJson<CharactersListResponse>(`${BASE}/character${toQueryString(q)}`, { signal });
}

export function getCharacterById(id: number, signal?: AbortSignal) {
  return fetchJson<Character>(`${BASE}/character/${id}`, { signal });
}
