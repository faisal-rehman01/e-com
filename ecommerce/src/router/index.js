import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../pages/Dashboard.vue";
import Cart from "../pages/Cart.vue";
import ThankYou from "../pages/ThankYou.vue";

const routes = [
  { path: "/", component: Dashboard },
  { path: "/cart", component: Cart },
  { path: "/thankyou", component: ThankYou }
];

export default createRouter({
  history: createWebHistory(),
  routes
});