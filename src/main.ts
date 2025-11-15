import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.ts"; // 👈 asegúrate que apunte bien
import "./style.css"; // tu CSS o Tailwind

const app = createApp(App);
app.use(router); // 👈 registra el router
app.mount("#app");
