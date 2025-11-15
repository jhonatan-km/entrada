import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/carrera",
    },
    {
      path: "/carrera",
      name: "carrera",
      component: () => import("@/pages/carrera/index.vue"), // tu página principal de carrera
    },
    {
      path: "/ventas-registradas",
      name: "ventas-registradas",
      component: () => import("@/pages/carrera/VentasRegistradas.vue"), // lista de ventas
    },
    {
      path: "/empleados",
      name: "empleados",
      component: () => import("@/pages/carrera/Empleados.vue"), // lista de ventas
    },
  ],
});

export default router;
