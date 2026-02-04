import { defineStore } from "pinia";
import type { Character, CharactersListResponse } from "../types/character";
import { getCharacters, getCharacterById } from "../services/charactersService";

type CharactersState = {
  items: Character[];
  info: CharactersListResponse["info"] | null;
  loading: boolean;
  error: string | null;

  drawer: {
    open: boolean;
    loading: boolean;
    error: string | null;
    character: Character | null;
  };

  // query state
  q: string;
  status: string;
  species: string;
  gender: string;
  page: number;

  // for aborting list requests
  _abort?: AbortController;
};

export const useCharactersStore = defineStore("characters", {
  state: (): CharactersState => ({
    items: [],
    info: null,
    loading: false,
    error: null,

    drawer: { open: false, loading: false, error: null, character: null },

    q: "",
    status: "",
    species: "",
    gender: "",
    page: 1,
  }),

  getters: {
    hasPrev: (s) => Boolean(s.info?.prev),
    hasNext: (s) => Boolean(s.info?.next),
    totalPages: (s) => s.info?.pages ?? 1,
  },

  actions: {
    setFromQuery(payload: { q: string; status: string; species: string; gender: string; page: number }) {
      this.q = payload.q;
      this.status = payload.status;
      this.species = payload.species;
      this.gender = payload.gender;
      this.page = payload.page;
    },

    async fetchList() {
      // abort previous
      if (this._abort) this._abort.abort();
      const ac = new AbortController();
      this._abort = ac;

      this.loading = true;
      this.error = null;

      try {
        const data = await getCharacters(
          {
            page: this.page,
            name: this.q || undefined,
            status: this.status || undefined,
            species: this.species || undefined,
            gender: this.gender || undefined,
          },
          ac.signal
        );

        this.items = data.results;
        this.info = data.info;
      } catch (e: any) {
        // Abort no debe mostrar error
        if (e?.name === "AbortError") return;
        this.items = [];
        this.info = null;
        this.error = e?.message ?? "Error loading characters";
      } finally {
        // solo si no fue abortado
        if (!ac.signal.aborted) this.loading = false;
      }
    },

    async openDrawer(id: number) {
      this.drawer.open = true;
      this.drawer.loading = true;
      this.drawer.error = null;
      this.drawer.character = null;

      try {
        const c = await getCharacterById(id);
        this.drawer.character = c;
      } catch (e: any) {
        this.drawer.error = e?.message ?? "Error loading character";
      } finally {
        this.drawer.loading = false;
      }
    },

    closeDrawer() {
      this.drawer.open = false;
    },
  },
});
