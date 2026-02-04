import { createRouter, createWebHistory } from "vue-router";

import CharactersPage from "@/pages/CharactersPage.vue";
import FavoritesPage from "@/pages/FavoritesPage.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "characters", component: CharactersPage },
    { path: "/favorites", name: "favorites", component: FavoritesPage },
  ],
});
