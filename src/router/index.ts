import { createRouter, createWebHistory } from "vue-router";
import DashboardPage from "../pages/dashboard/index.vue";
import UsersPage from "../pages/users/index.vue";
import CompaniesPage from "../pages/companies/index.vue";

const routes = [
  { path: "/", name: "dashboard", component: DashboardPage },
  { path: "/users", name: "users", component: UsersPage },
  { path: "/companies", name: "companies", component: CompaniesPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
