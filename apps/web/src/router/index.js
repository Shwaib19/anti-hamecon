import { createRouter, createWebHistory } from "vue-router";
import RegistrationView from "../views/RegistrationView.vue";
import ScenarioView from "../views/ScenarioView.vue";
import ResultsView from "../views/ResultsView.vue";
import ReviewView from "../views/ReviewView.vue";
import AboutView from "../views/AboutView.vue";
import AdminLoginView from "../views/AdminLoginView.vue";
import AdminDashboardView from "../views/AdminDashboardView.vue";

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 };
  },
  routes: [
    { path: "/", name: "registration", component: RegistrationView },
    { path: "/quiz/:step", name: "scenario", component: ScenarioView, props: true },
    { path: "/resultats", name: "results", component: ResultsView },
    { path: "/revoir", name: "review", component: ReviewView },
    { path: "/about", name: "about", component: AboutView },
    { path: "/admin", name: "admin-login", component: AdminLoginView },
    { path: "/admin/dashboard", name: "admin-dashboard", component: AdminDashboardView }
  ]
});
