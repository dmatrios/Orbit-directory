import { createApp } from "vue";
import App from "./App.vue";
import { router } from "@/app/router";
import { pinia } from "@/app/store";
import "@/app/styles/tailwind.css";


createApp(App)
  .use(pinia)
  .use(router)
  .mount("#app");
